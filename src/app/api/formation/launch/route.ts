import { NextResponse } from "next/server";

import type { FormationState } from "@/lib/formation";
import { resolveSicCodeFromBody } from "@/lib/sic-codes";
import { parseLocale } from "@/lib/locale";
import {
  quoteNewFormationOrder,
  holdingActivityPrice,
  HOLDING_ACTIVITY_SLUG,
  HOLDING_SINGLE_CLASS_MARKER,
  HOLDING_SHARE_CLASSES_MARKER,
} from "@/lib/pricing";
import { withPricingVersionMarker } from "@/lib/formation-people";
import {
  isStarterWeekPromoActive,
  STARTER_WEEK_PACKAGE_SLUG,
  STARTER_WEEK_PROMO_ID,
} from "@/lib/starter-week-promo";
import {
  IRAQ_STARTUP_COUPON_CODE,
  IRAQ_STARTUP_PACKAGE_SLUG,
  IRAQ_STARTUP_PRICE_USD,
  IRAQ_STARTUP_PROMO_ID,
  isIraqStartupPackageSlug,
} from "@/lib/iraq-startup-promo";
import { escapeHtml } from "@/lib/html-helpers";
import { formationLaunchSchema } from "@/lib/validation/formation";

import { auth } from "@/server/auth";
import { prisma } from "@/server/db/prisma";
import { APP_RATE, clientIpKey, rateLimit } from "@/server/security/rate-limit";
import { createInvoiceForOrder } from "@/server/services/admin";
import { quoteCoupon, redeemCoupon } from "@/server/services/coupons";
import { validatePackageCustomFieldValues } from "@/server/services/custom-fields";
import { createFormationOrderDraft } from "@/server/services/formation";
import { stripIncludedAddonIds } from "@/server/services/package-included-addons";
import { validatePackageOptionSelections } from "@/server/services/option-groups";

export async function POST(request: Request) {
  try {
    const limited = rateLimit(
      await clientIpKey("formation-launch"),
      APP_RATE.formationLaunch,
    );
    if (!limited.ok) {
      return NextResponse.json(
        { error: "محاولات كثيرة — حاول بعد قليل" },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
      );
    }

    const rawBody = await request.json();
    const parsed = formationLaunchSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
    }
    const body = parsed.data as FormationState & { locale?: string; promo?: string };
    const locale = parseLocale(body.locale);
    const isEn = locale === "en";

    if (!body.payment_method) {
      return NextResponse.json(
        {
          error: isEn
            ? "Select a payment method before continuing"
            : "اختر طريقة دفع قبل المتابعة",
        },
        { status: 400 },
      );
    }

    const hasPackage = Boolean(body.pid?.trim());
    const hasActivity = Boolean(body.activity_id?.trim());
    if (!hasPackage && !hasActivity) {
      return NextResponse.json(
        {
          error: isEn
            ? "Select a formation or activity package first"
            : "اختر باقة تأسيس أو باقة نشاط أولاً",
        },
        { status: 400 },
      );
    }
    if (hasPackage && hasActivity) {
      return NextResponse.json(
        {
          error: isEn
            ? "Choose either a formation package or an activity package"
            : "اختر إما باقة تأسيس أو باقة نشاط",
        },
        { status: 400 },
      );
    }

    if (!body.company_name?.trim()) {
      return NextResponse.json(
        {
          error: isEn
            ? "Enter a company name first"
            : "أدخل اسم الشركة أولاً",
        },
        { status: 400 },
      );
    }

    if (!body.name_confirmed) {
      return NextResponse.json(
        {
          error: isEn
            ? "Confirm company name availability first"
            : "أكد توفر اسم الشركة أولاً",
        },
        { status: 400 },
      );
    }

    const sicCode = resolveSicCodeFromBody(body);
    if (!sicCode) {
      return NextResponse.json(
        {
          error: isEn
            ? "Select at least one SIC code (up to 4)"
            : "اختر رمز SIC واحداً على الأقل (حتى 4)",
        },
        { status: 400 },
      );
    }

    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        {
          error: isEn
            ? "Please sign in before placing the order"
            : "سجّل الدخول قبل إتمام الطلب",
          loginRequired: true,
        },
        { status: 401 },
      );
    }

    let packagePrice: number | null = null;
    let activityPrice: number | null = null;
    let activitySlug: string | null = null;
    let activityLabel = "";
    let packageId: string | null = null;
    let activityId: string | null = null;
    let holdingMarker = "";
    // Server-validated only: the client sends ?promo=, the package slug and the promo
    // window are checked here. The marker below is what the quote engine trusts later.
    let starterWeekOffer = false;
    let iraqStartupOffer = false;

    if (hasPackage) {
      const pkg = await prisma.package.findUnique({ where: { id: body.pid } });
      // D-2026-12-11-07: retired packages (isActive=false) cannot start a new order.
      if (!pkg || !pkg.isActive) {
        return NextResponse.json(
          { error: isEn ? "Package not found" : "الباقة غير موجودة" },
          { status: 400 },
        );
      }
      packageId = pkg.id;
      packagePrice = pkg.price;
      starterWeekOffer =
        body.promo === STARTER_WEEK_PROMO_ID &&
        pkg.slug === STARTER_WEEK_PACKAGE_SLUG &&
        isStarterWeekPromoActive();
      iraqStartupOffer = isIraqStartupPackageSlug(pkg.slug);
      if (iraqStartupOffer) {
        packagePrice = IRAQ_STARTUP_PRICE_USD;
      }
    } else {
      const activity = await prisma.activity.findUnique({
        where: { id: body.activity_id },
      });
      if (!activity || !activity.isActive) {
        return NextResponse.json(
          {
            error: isEn
              ? "Activity package not found"
              : "باقة النشاط غير موجودة",
          },
          { status: 400 },
        );
      }
      activityId = activity.id;
      activitySlug = activity.slug;
      activityPrice = holdingActivityPrice(
        activity.slug,
        activity.price,
        body.holding_single_share_class === true,
      );
      if (activity.slug === HOLDING_ACTIVITY_SLUG) {
        holdingMarker =
          body.holding_single_share_class === true
            ? HOLDING_SINGLE_CLASS_MARKER
            : HOLDING_SHARE_CLASSES_MARKER;
      }
      activityLabel =
        locale === "en"
          ? activity.packageNameEn || activity.packageNameAr
          : activity.packageNameAr;
      // If activity is linked to a standard package, keep the FK for catalog reporting
      if (activity.packageId) {
        packageId = activity.packageId;
      }
    }

    // ORDER-2PKG-001: a formation package's included services can't be charged again as add-ons.
    const addonIds = hasPackage
      ? await stripIncludedAddonIds(packageId, body.addon_ids)
      : body.addon_ids || [];
    const addonServices = addonIds.length
      ? await prisma.service.findMany({ where: { id: { in: addonIds } } })
      : [];
    const addonPrices = addonServices.map((s) => s.price);

    const optionsResult = await validatePackageOptionSelections(
      packageId,
      body.selected_options || [],
    );
    if (!optionsResult.ok) {
      return NextResponse.json({ error: optionsResult.error }, { status: 400 });
    }
    const optionsTotal = optionsResult.total;

    if (iraqStartupOffer) {
      if (addonPrices.length > 0 || optionsTotal > 0) {
        return NextResponse.json(
          {
            error: isEn
              ? "Iraq Startup is package-only at $350 — remove extra add-ons or paid options"
              : "باقة Iraq Startup بسعر $350 فقط — احذف الإضافات أو الخيارات المدفوعة",
          },
          { status: 400 },
        );
      }
      if (Math.round(packagePrice) !== IRAQ_STARTUP_PRICE_USD) {
        return NextResponse.json(
          {
            error: isEn
              ? "Iraq Startup price mismatch"
              : "سعر باقة Iraq Startup غير مطابق",
          },
          { status: 400 },
        );
      }
    }

    const customFieldsResult = await validatePackageCustomFieldValues(
      packageId,
      body.custom_field_values || {},
    );
    if (!customFieldsResult.ok) {
      return NextResponse.json(
        { error: customFieldsResult.error },
        { status: 400 },
      );
    }

    const baseQuoted = quoteNewFormationOrder({
      packagePrice,
      activityPrice,
      activitySlug,
      addonPrices,
      optionsTotal,
      includeCompaniesHouseFee: !iraqStartupOffer,
      includeIdentityVerificationFee: !iraqStartupOffer,
      partners: body.partners,
      starterWeekOffer,
    });
    if (!baseQuoted.ok) {
      return NextResponse.json({ error: baseQuoted.error }, { status: 400 });
    }
    const partners = baseQuoted.partners;
    const baseQuote = baseQuoted.quote;

    let discount = 0;
    let couponCode: string | undefined;
    let couponId: string | undefined;

    if (iraqStartupOffer) {
      const code = (body.coupon_code || "").trim().toUpperCase();
      if (code !== IRAQ_STARTUP_COUPON_CODE) {
        return NextResponse.json(
          {
            error: isEn
              ? `Iraq Startup requires coupon ${IRAQ_STARTUP_COUPON_CODE}`
              : `باقة Iraq Startup تتطلب كود ${IRAQ_STARTUP_COUPON_CODE}`,
          },
          { status: 400 },
        );
      }
    }

    if (body.coupon_code?.trim()) {
      const formCountryCodes = (body.partners || [])
        .flatMap((p: { nationality_code?: string; residence_country?: string; nationality?: string }) => [
          p.nationality_code,
          p.residence_country,
          p.nationality,
        ])
        .filter(Boolean) as string[];
      const clientCountryHint =
        (typeof (body as { client_country?: string }).client_country === "string"
          ? (body as { client_country?: string }).client_country
          : null) ||
        formCountryCodes.find((c) => String(c).toUpperCase() === "IQ") ||
        null;
      const quoted = await quoteCoupon(body.coupon_code, baseQuote.subtotal, {
        headers: request.headers,
        packageSlug: iraqStartupOffer ? IRAQ_STARTUP_PACKAGE_SLUG : undefined,
        clientCountry: clientCountryHint,
        formCountryCodes,
        locale: isEn ? "en" : "ar",
      });
      if (!quoted.ok) {
        return NextResponse.json(
          {
            error: isEn
              ? quoted.error
              : quoted.error,
          },
          { status: 400 },
        );
      }
      discount = quoted.quote.discount;
      couponCode = quoted.quote.code;
      couponId = quoted.quote.couponId;
    }

    const quoted = quoteNewFormationOrder({
      packagePrice,
      activityPrice,
      activitySlug,
      addonPrices,
      optionsTotal,
      discount,
      includeCompaniesHouseFee: !iraqStartupOffer,
      includeIdentityVerificationFee: !iraqStartupOffer,
      partners,
      starterWeekOffer,
    });
    if (!quoted.ok) {
      return NextResponse.json({ error: quoted.error }, { status: 400 });
    }
    const quote = quoted.quote;

    const user = await prisma.user.findUnique({ where: { id: userId } });
    const order = await createFormationOrderDraft({
      userId,
      packageId,
      activityId,
      companyName: body.company_name.trim(),
      sicCode,
      clientName: user?.name || body.company_name,
      clientEmail: user?.email || "",
      clientPhone: user?.phone || undefined,
      clientCountry: user?.country || undefined,
      directors: partners,
      shareholders: partners,
      addonServiceIds: addonIds,
      selectedOptions: optionsResult.selections,
      customFieldValues: customFieldsResult.values,
      preferredPaymentMethod: body.payment_method,
      notes: withPricingVersionMarker(
        [
          activityLabel ? `Activity package: ${activityLabel}` : "",
          holdingMarker,
          body.business_activity
            ? `Activity: ${body.business_activity.slice(0, 300)}`
            : "",
          body.registered_office?.address
            ? `Office: ${body.registered_office.address}`
            : "",
          `Payment method: ${body.payment_method}`,
          iraqStartupOffer ? `Iraq Startup all-in USD $${IRAQ_STARTUP_PRICE_USD}` : `CH fee: £${Math.round(quote.companiesHouseFee)}`,
          `IDV people: ${quote.identityVerificationPersonCount}`,
          quote.identityVerificationExpressCount > 0
            ? `IDV Express: ${quote.identityVerificationExpressCount}`
            : "",
          couponCode ? `Coupon: ${couponCode} (−${iraqStartupOffer ? "$" : "£"}${Math.round(discount)})` : "",
        ]
          .filter(Boolean)
          .join(" | "),
        { starterWeekOffer },
      ),
      totalAmount: quote.total,
      basePrice: quote.packageOrActivity,
      companiesHouseFee: quote.companiesHouseFee,
      utmSource: typeof (rawBody as Record<string, unknown>).utm_source === "string" ? String((rawBody as Record<string, unknown>).utm_source).slice(0, 64) : null,
      utmMedium: typeof (rawBody as Record<string, unknown>).utm_medium === "string" ? String((rawBody as Record<string, unknown>).utm_medium).slice(0, 64) : null,
      utmCampaign: typeof (rawBody as Record<string, unknown>).utm_campaign === "string" ? String((rawBody as Record<string, unknown>).utm_campaign).slice(0, 120) : null,
      utmContent: typeof (rawBody as Record<string, unknown>).utm_content === "string" ? String((rawBody as Record<string, unknown>).utm_content).slice(0, 120) : null,
    });

    let invoiceId: string | undefined;
    try {
      const invoice = await createInvoiceForOrder(order.id, userId, {
        discount,
        couponCode,
      });
      invoiceId = invoice.id;
      if (couponId) {
        await redeemCoupon(couponId);
      }
    } catch (error) {
      console.error("auto invoice", error);
      // Do not redeem coupon if invoice failed — admin can still issue invoice later
    }

    const payHint = body.payment_method
      ? `?pay=${encodeURIComponent(body.payment_method)}`
      : "";

    const { notifyAdmin } = await import("@/server/services/email");
    const adminClientName = escapeHtml(user?.name || body.company_name || "");
    const adminClientEmail = escapeHtml(user?.email || "—");
    const adminCompanyName = escapeHtml(body.company_name || "");
    void notifyAdmin(
      `🛒 أوردر جديد #${order.orderNumber}`,
      `<p style="line-height:1.8;color:#9CA3AF;">العميل: ${adminClientName} (${adminClientEmail})</p>
       <p style="line-height:1.8;color:#9CA3AF;">الشركة: ${adminCompanyName}</p>
       <p style="line-height:1.8;color:#9CA3AF;">الإجمالي: <strong style="color:#E8D49A;">${iraqStartupOffer ? "$" : "£"}${Math.round(quote.total)}${iraqStartupOffer ? " USD" : ""}</strong></p>`,
    );

    return NextResponse.json({
      success: true,
      redirect: invoiceId
        ? `/dashboard/invoices/${invoiceId}${payHint}`
        : `/dashboard/orders/${order.id}`,
      fallback: false,
      orderId: order.id,
      orderNumber: order.orderNumber,
      invoiceId,
      discount,
      total: quote.total,
      notice: isEn
        ? invoiceId
          ? "Order created. Complete payment on the invoice page."
          : "Order created. Invoice will be issued shortly — open your order."
        : invoiceId
          ? "تم إنشاء الطلب. أكمل الدفع من صفحة الفاتورة."
          : "تم إنشاء الطلب. ستُصدر الفاتورة قريباً — افتح طلبك.",
    });
  } catch (error) {
    console.error("formation launch", error);
    return NextResponse.json(
      { error: "تعذّر إعداد الطلب" },
      { status: 500 },
    );
  }
}

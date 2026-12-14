import { getAddonMeta, getPlanFeatures } from "@/lib/formation";
import { idvExpressShort, idvStandardShort } from "@/lib/commercial-config";
import {
  BIOMETRIC_IDV_SERVICE_SLUG,
  EXPRESS_IDV_SERVICE_SLUG,
} from "@/lib/identity-verification-products";
import { includedAddonSlugsForPackage } from "@/lib/package-included-addons";
import type { SiteLocale } from "@/lib/locale";
import { rewriteBundledFeeNote } from "@/lib/activity-bundled-fees";
import {
  COMPANIES_HOUSE_FEE_GBP,
  FORMATION_CURRENCY,
  FORMATION_CURRENCY_PREFIX,
  activityChargesCompaniesHouseSeparately,
} from "@/lib/pricing"
import { IRAQ_STARTUP_PACKAGE_SLUG, isIraqStartupPackageSlug } from "@/lib/iraq-startup-promo";
import { prisma } from "@/server/db/prisma";
import { getCatalog, getPackages } from "@/server/services/catalog";
import { nextOrderNumber } from "@/server/services/order-numbers";
import { isPayPalGatewayActive } from "@/server/services/paypal";
import { isStripeGatewayActive } from "@/server/services/stripe";

export async function getActivePaymentMethods(locale: SiteLocale = "ar") {
  const isEn = locale === "en";
  const methods: Array<{ id: string; name: string; icon: string }> = [];

  try {
    if (await isStripeGatewayActive()) {
      methods.push({
        id: "stripe",
        name: isEn ? "Card (Stripe)" : "بطاقة (Stripe)",
        icon: "wallet",
      });
    }
    if (await isPayPalGatewayActive()) {
      methods.push({
        id: "paypal",
        name: "PayPal",
        icon: "wallet",
      });
    }
  } catch (error) {
    console.error("getActivePaymentMethods", error);
  }

  return methods;
}

export async function getFormationSchema(
  locale: SiteLocale = "ar",
  opts?: { includePackageSlug?: string | null },
) {
  const isEn = locale === "en";
  const planFeatures = getPlanFeatures(locale);
  const addonMeta = getAddonMeta(locale);

  type OptionGroupCard = {
    id: string;
    name: string;
    type: "SINGLE" | "MULTI" | "QUANTITY";
    isRequired: boolean;
    options: Array<{
      id: string;
      name: string;
      priceDelta: number;
      isDefault: boolean;
    }>;
  };

  type CustomFieldCard = {
    id: string;
    label: string;
    // Package custom fields don't support FILE (the wizard has no upload
    // UI for them) — the admin editor only offers TEXT/TEXTAREA/SELECT —
    // but the type is shared with ServiceCustomField, so it's still in range.
    type: "TEXT" | "TEXTAREA" | "SELECT" | "FILE";
    isRequired: boolean;
    options: string[];
  };

  const fieldsByPackage = new Map<string, CustomFieldCard[]>();
  try {
    const customFields = await prisma.packageCustomField.findMany({
      orderBy: { sortOrder: "asc" },
    });
    for (const field of customFields) {
      const card: CustomFieldCard = {
        id: field.id,
        label: isEn ? field.labelEn : field.labelAr,
        type: field.type,
        isRequired: field.isRequired,
        options: Array.isArray(field.options)
          ? (field.options as unknown[]).map(String)
          : [],
      };
      const list = fieldsByPackage.get(field.packageId) || [];
      list.push(card);
      fieldsByPackage.set(field.packageId, list);
    }
  } catch (error) {
    console.error("getFormationSchema customFields", error);
  }

  const groupsByPackage = new Map<string, OptionGroupCard[]>();
  try {
    const packageOptionGroups = await prisma.packageOptionGroup.findMany({
      include: {
        group: {
          include: { options: { orderBy: { sortOrder: "asc" } } },
        },
      },
    });
    for (const link of packageOptionGroups) {
      const card: OptionGroupCard = {
        id: link.group.id,
        name: isEn ? link.group.nameEn : link.group.nameAr,
        type: link.group.type,
        isRequired: link.group.isRequired,
        options: link.group.options.map((o) => ({
          id: o.id,
          name: isEn ? o.nameEn : o.nameAr,
          priceDelta: o.priceDelta,
          isDefault: o.isDefault,
        })),
      };
      const list = groupsByPackage.get(link.packageId) || [];
      list.push(card);
      groupsByPackage.set(link.packageId, list);
    }
  } catch (error) {
    console.error("getFormationSchema optionGroups", error);
  }

  let packageCards: Array<{
    id: string;
    slug: string;
    name: string;
    subtitle: string;
    price: number;
    priceLabel: string;
    features: string[];
    featured: boolean;
    note: string;
    optionGroups: OptionGroupCard[];
    customFields: CustomFieldCard[];
    includedAddonSlugs: string[];
  }> = [];

  try {
    let packages = await getPackages(locale);
    const includeSlug = (opts?.includePackageSlug || "").trim().toLowerCase();
    if (includeSlug && isIraqStartupPackageSlug(includeSlug)) {
      const iraq = await prisma.package.findFirst({
        where: { slug: IRAQ_STARTUP_PACKAGE_SLUG, isActive: true },
        include: { items: { include: { service: true } } },
      });
      if (iraq && !packages.some((p) => p.slug === iraq.slug)) {
        packages = [
          ...packages,
          {
            id: iraq.id,
            slug: iraq.slug,
            name: locale === "en" ? iraq.nameEn : iraq.nameAr,
            description: locale === "en" ? iraq.descriptionEn : iraq.descriptionAr,
            price: iraq.price,
            currency: iraq.currency || "USD",
            priceLabel: `$${Math.round(iraq.price)}`,
            isFeatured: false,
            color: iraq.color,
            jurisdiction: iraq.jurisdiction,
            services: iraq.items.map((i) => ({
              id: i.service.id,
              slug: i.service.slug,
              name: locale === "en" ? i.service.nameEn : i.service.nameAr,
              price: i.service.price,
            })),
          },
        ];
      }
    }
    packageCards = packages.map((pkg, index) => ({
      id: pkg.id,
      slug: pkg.slug,
      name: pkg.name,
      subtitle: pkg.description.slice(0, 120),
      price: pkg.price,
      priceLabel: pkg.priceLabel,
      features:
        planFeatures[pkg.slug] ||
        pkg.services.map((s) => s.name).slice(0, 6),
      // ORDER-2PKG-001: keep the "Most requested" badge on Complete (uk-business).
      featured:
        !isIraqStartupPackageSlug(pkg.slug) &&
        (pkg.isFeatured || index === 2 || pkg.slug === "uk-business"),
      note: isIraqStartupPackageSlug(pkg.slug)
        ? isEn
          ? "All-in USD $350 — Companies House fee and one director IDV included"
          : "شامل $350 — رسوم Companies House وتحقق هوية مدير واحد مشمولين"
        : isEn
          ? `+ ${FORMATION_CURRENCY_PREFIX}${COMPANIES_HOUSE_FEE_GBP} Companies House government fee`
          : `+ ${FORMATION_CURRENCY_PREFIX}${COMPANIES_HOUSE_FEE_GBP} رسوم Companies House`,
      optionGroups: groupsByPackage.get(pkg.id) || [],
      customFields: fieldsByPackage.get(pkg.id) || [],
      includedAddonSlugs: includedAddonSlugsForPackage(
        pkg.slug,
        pkg.services.map((s) => s.slug),
      ),
    }));
  } catch (error) {
    console.error("getFormationSchema packages", error);
  }

  let activityCards: Array<{
    id: string;
    slug: string;
    name: string;
    navLabel: string;
    shortLabel: string;
    price: number;
    priceLabel: string;
    note: string;
    packageId: string | null;
    navGroup: string;
    featured: boolean;
    optionGroups: OptionGroupCard[];
    customFields: CustomFieldCard[];
  }> = [];

  try {
    const activityDelegate = (
      prisma as unknown as {
        activity?: { findMany: (args: unknown) => Promise<Array<Record<string, unknown>>> };
      }
    ).activity;

    if (activityDelegate?.findMany) {
      const activities = await activityDelegate.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { packageNameAr: "asc" }],
        select: {
          id: true,
          slug: true,
          shortLabelAr: true,
          shortLabelEn: true,
          navLabelAr: true,
          navLabelEn: true,
          packageNameAr: true,
          packageNameEn: true,
          price: true,
          priceLabel: true,
          priceNoteAr: true,
          priceNoteEn: true,
          packageId: true,
          navGroup: true,
          isFeatured: true,
        },
      });

      activityCards = activities.map((a) => {
        const row = a as {
          id: string;
          slug: string;
          shortLabelAr: string;
          shortLabelEn: string | null;
          navLabelAr: string;
          navLabelEn: string | null;
          packageNameAr: string;
          packageNameEn: string | null;
          price: number;
          priceLabel: string | null;
          priceNoteAr: string | null;
          priceNoteEn: string | null;
          packageId: string | null;
          navGroup: string | null;
          isFeatured: boolean;
        };
        return {
          id: row.id,
          slug: row.slug,
          name: isEn
            ? row.packageNameEn || row.packageNameAr
            : row.packageNameAr,
          navLabel: isEn
            ? row.navLabelEn || row.navLabelAr
            : row.navLabelAr,
          shortLabel: isEn
            ? row.shortLabelEn || row.shortLabelAr
            : row.shortLabelAr,
          price: row.price,
          priceLabel:
            row.priceLabel ||
            `${FORMATION_CURRENCY_PREFIX}${Math.round(row.price)}`,
          // Render-time wording only (no DB write): activity price already bundles the CH fee + ID check.
          note: rewriteBundledFeeNote(
            isEn
              ? row.priceNoteEn ||
                  `Includes the ${FORMATION_CURRENCY_PREFIX}${COMPANIES_HOUSE_FEE_GBP} Companies House government fee`
              : row.priceNoteAr ||
                  `شامل رسوم Companies House الحكومية ${FORMATION_CURRENCY_PREFIX}${COMPANIES_HOUSE_FEE_GBP}`,
            isEn ? "en" : "ar",
            row.priceLabel ||
              `${FORMATION_CURRENCY_PREFIX}${Math.round(row.price)}`,
            row.slug,
          ),
          packageId: row.packageId,
          navGroup: row.navGroup || (isEn ? "Other" : "أخرى"),
          featured: row.isFeatured,
          optionGroups: row.packageId
            ? groupsByPackage.get(row.packageId) || []
            : [],
          customFields: row.packageId
            ? fieldsByPackage.get(row.packageId) || []
            : [],
        };
      });

      if (activityCards.length === 0) {
        console.error(
          "[getFormationSchema] Activity table returned 0 active rows — " +
            "the order wizard's activity-package step will render empty. " +
            "Run `npx tsx prisma/seed-activities.ts` to backfill from the static catalog.",
        );
      }
    }
  } catch (error) {
    console.error("getFormationSchema activities", error);
  }

  let addonList: Array<{
    id: string;
    slug: string;
    name: string;
    description: string;
    price: number;
    priceLabel: string;
    cycle: string;
    icon: string;
  }> = [];

  try {
    const catalog = await getCatalog(locale);
    const addonServices = catalog.products.filter((p) =>
      ["ADDRESSES", "TAX_PAYROLL", "COMPLIANCE", "ADDITIONAL"].includes(
        p.category,
      ),
    );

    addonList = addonServices.map((addon) => {
      // D-2026-12-12-C1: ID-check prices come from the central config, never a
      // DB description cut at 80 characters (which showed "£6" for Express).
      const idvSubtitle =
        addon.slug === BIOMETRIC_IDV_SERVICE_SLUG
          ? idvStandardShort(isEn ? "en" : "ar")
          : addon.slug === EXPRESS_IDV_SERVICE_SLUG
            ? idvExpressShort(isEn ? "en" : "ar")
            : null;
      const meta = addonMeta[addon.slug] || {
        icon: "addon",
        subtitle: idvSubtitle ?? addon.description.slice(0, 80),
        cycle: isEn ? "one-time / annual" : "مرة / سنوي",
      };
      return {
        id: addon.id,
        slug: addon.slug,
        name: addon.name,
        description: meta.subtitle || addon.description,
        price: addon.price ?? 0,
        priceLabel: addon.priceLabel,
        cycle: meta.cycle,
        icon: meta.icon,
      };
    });
  } catch (error) {
    console.error("getFormationSchema addons", error);
  }

  const paymentMethods = await getActivePaymentMethods(locale);

  return {
    packages: packageCards,
    activities: activityCards,
    addons: addonList,
    paymentMethods,
    fees: {
      companiesHouse: COMPANIES_HOUSE_FEE_GBP,
    },
    currency: {
      code: FORMATION_CURRENCY,
      prefix: FORMATION_CURRENCY_PREFIX,
    },
  };
}

export type SelectedFormationOption = {
  optionId: string;
  priceDelta: number;
  quantity: number;
};

export async function createFormationOrderDraft(input: {
  userId: string;
  packageId?: string | null;
  activityId?: string | null;
  companyName: string;
  sicCode?: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  clientCountry?: string;
  directors?: unknown;
  shareholders?: unknown;
  addonServiceIds?: string[];
  selectedOptions?: SelectedFormationOption[];
  customFieldValues?: Record<string, string>;
  notes?: string;
  totalAmount: number;
  basePrice: number;
  /** When set and the activity is on the CH-separate allowlist, persist a CH line item. */
  companiesHouseFee?: number;
  preferredPaymentMethod?: string;
  agentOrganizationId?: string | null;
  source?: "DIRECT" | "PARTNER_DASHBOARD" | "PARTNER_API";
  agentCostAmount?: number | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  prospectCampaignId?: string | null;
}) {
  if (!input.packageId && !input.activityId) {
    throw new Error("Package or activity is required");
  }

  const pkg = input.packageId
    ? await prisma.package.findUnique({ where: { id: input.packageId } })
    : null;
  if (input.packageId && !pkg) throw new Error("Package not found");

  const activity = input.activityId
    ? await prisma.activity.findUnique({ where: { id: input.activityId } })
    : null;
  if (input.activityId && !activity) throw new Error("Activity not found");

  const orderNumber = await nextOrderNumber("ETF");
  let prospectCampaignId = input.prospectCampaignId || null;
  if (!prospectCampaignId && input.utmCampaign) {
    const camp = await prisma.prospectCampaign.findUnique({
      where: { utmCampaign: input.utmCampaign },
      select: { id: true },
    });
    prospectCampaignId = camp?.id || null;
  }



  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId: input.userId,
      packageId: input.packageId || null,
      activityId: input.activityId || null,
      status: "PENDING",
      totalAmount: input.totalAmount,
      currency:
        pkg && isIraqStartupPackageSlug(pkg.slug) && (pkg.currency || "").toUpperCase() === "USD"
          ? "USD"
          : FORMATION_CURRENCY,
      companyName: input.companyName,
      sicCode: input.sicCode || null,
      directors: (input.directors as object) || [],
      shareholders: (input.shareholders as object) || [],
      clientName: input.clientName,
      clientEmail: input.clientEmail,
      clientPhone: input.clientPhone || null,
      clientCountry: input.clientCountry || null,
      notes: input.notes || null,
      preferredPaymentMethod: input.preferredPaymentMethod || null,
      kycStatus: "NOT_STARTED",
      agentOrganizationId: input.agentOrganizationId || null,
      source: input.source || "DIRECT",
      agentCostAmount: input.agentCostAmount ?? null,
      utmSource: input.utmSource?.slice(0, 64) || null,
      utmMedium: input.utmMedium?.slice(0, 64) || null,
      utmCampaign: input.utmCampaign?.slice(0, 120) || null,
      utmContent: input.utmContent?.slice(0, 120) || null,
      prospectCampaignId,
      statusHistory: {
        create: {
          status: "PENDING",
          note: "Order created from formation wizard",
        },
      },
      items: {
        create: await buildOrderItems({
          package: pkg,
          activity,
          basePrice: input.basePrice,
          companiesHouseFee: input.companiesHouseFee || 0,
          addonServiceIds: input.addonServiceIds || [],
          selectedOptions: input.selectedOptions || [],
          customFieldValues: input.customFieldValues || {},
        }),
      },
    },
  });

  await prisma.formationDraft.deleteMany({ where: { userId: input.userId } });

  await prisma.notification.create({
    data: {
      userId: input.userId,
      type: "ORDER_RECEIVED",
      titleAr: "تم استلام طلبك",
      titleEn: "Your order was received",
      messageAr: `تم استلام طلب ${order.orderNumber} لشركة ${input.companyName}. ستصلك الفاتورة قريباً.`,
      messageEn: `Order ${order.orderNumber} for ${input.companyName} was received. An invoice will follow shortly.`,
      link: `/dashboard/orders/${order.id}`,
    },
  });

  return order;
}

/** Find-or-create the synthetic Service that represents a package/activity's
 * own base price as a real OrderItem line. Uses a single atomic upsert —
 * two concurrent checkouts for the same package must not both try to
 * `create` the same unique slug (see nextOrderNumber()/order-numbers.ts for
 * the same race pattern fixed elsewhere). */
async function getOrCreateBaseService(input: {
  slug: string;
  nameAr: string;
  nameEn: string;
  price: number;
}) {
  return prisma.service.upsert({
    where: { slug: input.slug },
    create: {
      slug: input.slug,
      nameAr: input.nameAr,
      nameEn: input.nameEn,
      descriptionAr: input.nameAr,
      descriptionEn: input.nameEn,
      category: "FORMATION",
      price: input.price,
      currency: FORMATION_CURRENCY,
      billingCycle: "ONE_TIME",
      isActive: false, // internal line-item service, not a sellable catalog entry
      sortOrder: 999,
    },
    update: { price: input.price, currency: FORMATION_CURRENCY },
  });
}

async function buildOrderItems(input: {
  package: { id: string; slug: string; nameAr: string; nameEn: string } | null;
  activity: {
    id: string;
    slug: string;
    packageNameAr: string;
    packageNameEn: string | null;
  } | null;
  basePrice: number;
  companiesHouseFee?: number;
  addonServiceIds: string[];
  selectedOptions: SelectedFormationOption[];
  customFieldValues: Record<string, string>;
}) {
  const packageLines = input.package
    ? (
        await prisma.package.findUnique({
          where: { id: input.package.id },
          include: {
            items: {
              include: { service: { select: { id: true, price: true } } },
            },
          },
        })
      )?.items.map((item) => ({
        serviceId: item.serviceId,
        price: 0,
      })) || []
    : [];

  const addons =
    input.addonServiceIds.length > 0
      ? await prisma.service.findMany({
          where: { id: { in: input.addonServiceIds } },
          select: { id: true, price: true },
        })
      : [];

  const baseService = input.package
    ? await getOrCreateBaseService({
        slug: `pkg-base-${input.package.slug}`,
        nameAr: input.package.nameAr,
        nameEn: input.package.nameEn,
        price: input.basePrice,
      })
    : input.activity
      ? await getOrCreateBaseService({
          slug: `activity-base-${input.activity.slug}`,
          nameAr: input.activity.packageNameAr,
          nameEn: input.activity.packageNameEn || input.activity.packageNameAr,
          price: input.basePrice,
        })
      : null;

  const baseLine = baseService
    ? [
        {
          serviceId: baseService.id,
          price: input.basePrice,
          customFieldValues:
            Object.keys(input.customFieldValues).length > 0
              ? input.customFieldValues
              : undefined,
          selectedOptions:
            input.selectedOptions.length > 0
              ? {
                  create: input.selectedOptions.map((o) => ({
                    optionId: o.optionId,
                    priceDelta: o.priceDelta * o.quantity,
                  })),
                }
              : undefined,
        },
      ]
    : [];

  const chFee = Number(input.companiesHouseFee) || 0;
  const chLine =
    chFee > 0 &&
    input.activity &&
    activityChargesCompaniesHouseSeparately(input.activity.slug)
      ? [
          {
            serviceId: (
              await getOrCreateBaseService({
                slug: "gov-fee-companies-house",
                nameAr: "رسوم Companies House الحكومية",
                nameEn: "Companies House government fee",
                price: COMPANIES_HOUSE_FEE_GBP,
              })
            ).id,
            price: chFee,
          },
        ]
      : [];

  return [
    ...baseLine,
    ...chLine,
    ...packageLines,
    ...addons.map((s) => ({ serviceId: s.id, price: s.price })),
  ];
}

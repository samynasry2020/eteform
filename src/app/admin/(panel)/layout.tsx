import type { Metadata } from "next";
import { auth, signOut } from "@/server/auth";
import { getAdminBypassSession } from "@/server/auth/admin-auth-bypass";
import { requireAdminSession } from "@/server/auth/guards";
import { canAccessNavHref } from "@/server/auth/permissions";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { prisma } from "@/server/db/prisma";
import { isCrmUiEnabled } from "@/server/services/crm-ui/access";
import { isMetaWhatsAppCampaignsEnabled } from "@/server/services/meta-whatsapp/access";
import "@/styles/admin-shell.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
};

/**
 * Admin sidebar nav.
 * Keep Companies House + HMRC hubs (product requirement).
 * SEO & GEO Growth Intelligence lives under Marketing (/admin/seo).
 */
const nav = [
  {
    section: "الرئيسية",
    items: [
      { href: "/admin", label: "لوحة التحكم" },
      { href: "/admin/today", label: "يومي" },
    ],
  },
  {
    section: "العملاء",
    items: [
      { href: "/admin/leads", label: "CRM الموحد" },
      { href: "/admin/clients", label: "دليل العملاء" },
      { href: "/admin/companies", label: "الشركات" },
      { href: "/admin/tickets", label: "تذاكر الدعم" },
      { href: "/admin/whatsapp", label: "واتساب" },
      { href: "/admin/notifications", label: "الإشعارات" },
    ],
  },
  {
    section: "الطلبات والعمليات",
    items: [
      { href: "/admin/orders", label: "الطلبات" },
      { href: "/admin/consultations", label: "الاستشارات" },
      { href: "/admin/contracts", label: "عقود التنفيذ" },
      { href: "/admin/document-sign", label: "توقيع المستندات" },
      { href: "/admin/tenancies", label: "عقود الإيجار" },
      { href: "/admin/documents", label: "المستندات" },
      { href: "/admin/cancellations", label: "طلبات الإلغاء" },
    ],
  },
  {
    /* High in the list so it stays visible above the fold. */
    section: "تقديمات Companies House",
    items: [
      { href: "/admin/ch-filing", label: "صندوق التقديمات" },
      { href: "/admin/ch-filing/new", label: "تقديم فورم جديد" },
      { href: "/admin/ch-filing/lookup", label: "استعلام شركة" },
      { href: "/admin/ch-filing/certification", label: "اعتماد TEST / Ioan" },
      {
        href: "/admin/companies-house/api-filing",
        label: "API Filing — EM01 / REA",
      },
      { href: "/admin/ch-filing/settings", label: "إعدادات التقديم" },
    ],
  },
  {
    section: "ضريبة الشركات (HMRC)",
    items: [
      { href: "/admin/hmrc-ct", label: "صندوق CT600" },
      { href: "/admin/hmrc-ct/new", label: "إقرار خامل جديد" },
      { href: "/admin/hmrc-ct/settings", label: "إعدادات HMRC CT" },
    ],
  },
  {
    section: "تسجيل VAT (HMRC)",
    items: [
      { href: "/admin/hmrc-vat", label: "طلبات تسجيل VAT" },
      { href: "/admin/hmrc-vat/new", label: "طلب تسجيل جديد" },
      { href: "/admin/hmrc-vat/checker", label: "تحقق من رقم VAT" },
      { href: "/admin/hmrc-vat/mtd", label: "إقرارات VAT MTD" },
      { href: "/admin/hmrc-vat/settings", label: "إعدادات VAT" },
    ],
  },
  {
    section: "الامتثال",
    items: [
      { href: "/admin/compliance", label: "مواعيد الامتثال" },
      { href: "/admin/documents?queue=1", label: "التحقق من المستندات" },
    ],
  },
  {
    section: "الفريق",
    items: [
      { href: "/admin/users", label: "الموظفون" },
      { href: "/admin/team-performance", label: "أداء الفريق" },
      { href: "/admin/sla", label: "اتفاقيات الخدمة (SLA)" },
    ],
  },
  {
    section: "الكتالوج",
    items: [
      { href: "/admin/services", label: "الخدمات" },
      { href: "/admin/usa", label: "خدمات أمريكا (الولايات)" },
      { href: "/admin/phone-numbers", label: "الأرقام الهاتفية" },
      { href: "/admin/phone-numbers/porting", label: "نقل الأرقام" },
      { href: "/admin/phone-numbers/kyc", label: "KYC الهاتف" },
      { href: "/admin/packages", label: "الباقات" },
      { href: "/admin/option-groups", label: "خيارات قابلة للتهيئة" },
      { href: "/admin/activities", label: "الأنشطة والأسعار" },
      { href: "/admin/countries", label: "الدول" },
    ],
  },
  {
    section: "المالية",
    items: [
      { href: "/admin/invoices", label: "الفواتير" },
      { href: "/admin/credit-notes", label: "إشعارات الدائن" },
      { href: "/admin/subscriptions", label: "الاشتراكات السنوية" },
      { href: "/admin/coupons", label: "الكوبونات" },
      { href: "/admin/referrals", label: "الإحالات" },
      { href: "/admin/partners", label: "الوكلاء" },
      { href: "/admin/partnerships", label: "الشراكات والمراسلات" },
      { href: "/admin/prospects", label: "البحث عن عملاء محتملين" },
      { href: "/admin/sales-platform", label: "منصة المبيعات BD" },
      { href: "/admin/payments", label: "بوابات الدفع" },
      { href: "/admin/payments/transactions", label: "سجل المدفوعات" },
    ],
  },
  {
    section: "الأتمتة",
    items: [
      { href: "/admin/automations", label: "قواعد الأتمتة" },
      { href: "/admin/email-campaigns", label: "حملات البريد الإلكتروني" },
      { href: "/admin/whatsapp/campaigns", label: "حملات واتساب الرسمية" },
    ],
  },
  {
    section: "التسويق",
    items: [
      { href: "/admin/seo", label: "SEO & GEO Intelligence" },
    ],
  },
  {
    section: "المحتوى",
    items: [
      { href: "/admin/content/faq", label: "الأسئلة الشائعة" },
      { href: "/admin/content/email-templates", label: "قوالب البريد" },
    ],
  },
  {
    section: "التقارير",
    items: [
      { href: "/admin/reports", label: "التقارير" },
    ],
  },
  {
    section: "النظام",
    items: [
      { href: "/admin/audit", label: "سجل التدقيق" },
      { href: "/admin/settings", label: "الإعدادات" },
      { href: "/admin/settings/x", label: "X (تويتر)" },
      { href: "/admin/settings/facebook", label: "فيسبوك" },
      { href: "/admin/settings/security", label: "أمان الحساب (2FA)" },
      { href: "/admin/settings/sms-gateway", label: "تحقق دخول الأدمن" },
    ],
  },
];

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Backstop guard: every child page also calls its own requirePermission/
  // requireAdminSession, but this ensures a future page that forgets one
  // still can't render past the layout (matches dashboard/layout.tsx).
  // When ADMIN_AUTH_BYPASS=true, requireAdminSession returns a synthetic
  // session; auth() may still be null without a cookie.
  const guarded = await requireAdminSession();
  const session = (await auth()) || (await getAdminBypassSession()) || guarded;
  const filteredNav = session
    ? nav
        .map((group) => ({
          ...group,
          items: group.items.filter((item) =>
            canAccessNavHref(session, item.href) &&
            (item.href !== "/admin/leads" || isCrmUiEnabled()) &&
            (item.href !== "/admin/whatsapp/campaigns" ||
              isMetaWhatsAppCampaignsEnabled()),
          ),
        }))
        .filter((group) => group.items.length > 0)
    : nav;

  async function signOutAction() {
    "use server";
    await signOut({ redirectTo: "/admin/login" });
  }

  const [initialCount, initialNotifications] = session
    ? await Promise.all([
        prisma.notification.count({
          where: { userId: session.user.id, isRead: false },
        }),
        prisma.notification.findMany({
          where: { userId: session.user.id },
          orderBy: { createdAt: "desc" },
          take: 10,
          select: {
            id: true,
            titleAr: true,
            messageAr: true,
            link: true,
            isRead: true,
            createdAt: true,
          },
        }),
      ])
    : [0, []];

  return (
    <div className="platform-shell platform-shell--admin" dir="rtl">
      <AdminSidebar
        nav={filteredNav}
        userName={session?.user?.name || "Admin"}
        userRole={session?.user?.role || ""}
        signOutAction={signOutAction}
        initialNotificationCount={initialCount}
        initialNotifications={initialNotifications.map((n) => ({
          ...n,
          createdAt: n.createdAt.toISOString(),
        }))}
      />
      <div className="platform-main">{children}</div>
    </div>
  );
}

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePermission } from "@/server/auth/guards";
import {
  brandTermsFromSettings,
  getOrCreateGrowthSettings,
  updateGrowthSettings,
} from "@/server/services/seo-growth/settings";
import { runGrowthSync, latestSyncRuns } from "@/server/services/seo-growth/sync";
import { GSC_SITE_URL, GA4_PROPERTY_ID } from "@/server/seo/config";
import { access } from "fs/promises";

export default async function SeoIntegrationsPage({
  searchParams,
}: {
  searchParams: Promise<{ sync?: string; msg?: string }>;
}) {
  await requirePermission("seo");
  const sp = await searchParams;
  const settings = await getOrCreateGrowthSettings();
  const brandTerms = brandTermsFromSettings(settings);
  const syncs = await latestSyncRuns(8);
  const credsPath =
    process.env.GSC_SERVICE_ACCOUNT_PATH ||
    "/root/secrets/gsc-service-account.json";
  let credsOk = false;
  try {
    await access(credsPath);
    credsOk = true;
  } catch {
    credsOk = false;
  }

  async function syncFull() {
    "use server";
    await requirePermission("seo");
    const result = await runGrowthSync("full");
    revalidatePath("/admin/seo/integrations");
    revalidatePath("/admin/seo");
    revalidatePath("/admin/seo/overview");
    revalidatePath("/admin/seo/gsc");
    if (!result.ok) {
      redirect(
        `/admin/seo/integrations?sync=error&msg=${encodeURIComponent(result.error || "full sync failed")}`,
      );
    }
    redirect("/admin/seo/integrations?sync=ok");
  }

  /** GSC-only sync: live rollup only (no keyword-engine collect). */
  async function syncGscOnly() {
    "use server";
    await requirePermission("seo");
    const result = await runGrowthSync("gsc");
    revalidatePath("/admin/seo/integrations");
    revalidatePath("/admin/seo");
    revalidatePath("/admin/seo/overview");
    revalidatePath("/admin/seo/gsc");
    if (!result.ok) {
      redirect(
        `/admin/seo/integrations?sync=error&msg=${encodeURIComponent(result.error || "GSC sync failed")}`,
      );
    }
    redirect("/admin/seo/integrations?sync=ok");
  }

  async function saveBrand(formData: FormData) {
    "use server";
    await requirePermission("seo");
    const raw = String(formData.get("brandTerms") || "");
    const terms = raw
      .split(/[\n,]/)
      .map((t) => t.trim())
      .filter(Boolean);
    await updateGrowthSettings({ brandTerms: terms });
    revalidatePath("/admin/seo/integrations");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Integrations & Settings</h1>
          <p className="mt-1 text-[var(--text-secondary)]">
            اتصالات Google الحالية تُعاد استخدامها على الخادم فقط — لا تُعرض الرموز في
            المتصفح.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <form action={syncGscOnly}>
            <button type="submit" className="btn btn-gold text-sm">
              مزامنة GSC فقط (موصى بها)
            </button>
          </form>
          <form action={syncFull}>
            <button type="submit" className="btn btn-outline-gold text-sm">
              مزامنة كاملة (GSC + فرص + تدقيق + تنبيهات)
            </button>
          </form>
        </div>
      </div>

      {sp.sync === "ok" ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          اكتملت المزامنة بنجاح.
        </div>
      ) : null}
      {sp.sync === "error" ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          فشلت المزامنة: {sp.msg || "خطأ غير معروف"}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-[var(--border)] p-4 text-sm">
          <h2 className="font-bold">Google Search Console</h2>
          <p className="mt-2">Site: {GSC_SITE_URL}</p>
          <p>
            Service account file:{" "}
            <strong>{credsOk ? "موجود" : "غير موجود"}</strong>
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            المسار مُدار على الخادم عبر GSC_SERVICE_ACCOUNT_PATH — لا يُرسل للعميل.
          </p>
        </section>
        <section className="rounded-xl border border-[var(--border)] p-4 text-sm">
          <h2 className="font-bold">Google Analytics 4</h2>
          <p className="mt-2">Property: {GA4_PROPERTY_ID}</p>
          <p>نفس حساب الخدمة (Viewer على الخاصية).</p>
        </section>
        <section className="rounded-xl border border-[var(--border)] p-4 text-sm">
          <h2 className="font-bold">SERP rank provider</h2>
          <p className="mt-2">
            {settings.serpConfigured
              ? settings.serpProvider || "configured"
              : "غير مُعدّ — ترتيب SERP الخارجي غير متاح"}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            عند غياب المزوّد نعرض حالة unavailable بدل اختلاق صعوبة/حجم بحث.
          </p>
        </section>
        <section className="rounded-xl border border-[var(--border)] p-4 text-sm">
          <h2 className="font-bold">Agent mode</h2>
          <p className="mt-2">{settings.agentMode}</p>
          <p className="text-xs text-[var(--text-muted)]">
            غيّر الوضع من صفحة وكيل التحسين.
          </p>
        </section>
      </div>

      <section className="rounded-xl border border-[var(--border)] p-4">
        <h2 className="font-bold">Brand terms (تصنيف العلامة)</h2>
        <form action={saveBrand} className="mt-3 space-y-2">
          <textarea
            name="brandTerms"
            rows={4}
            defaultValue={brandTerms.join("\n")}
            className="w-full rounded border border-[var(--border)] p-3 text-sm"
          />
          <button type="submit" className="btn btn-primary text-sm">
            حفظ
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-[var(--border)] p-4">
        <h2 className="font-bold">آخر عمليات المزامنة</h2>
        <ul className="mt-3 space-y-2 text-xs">
          {syncs.length === 0 ? (
            <li>لا تشغيلات بعد.</li>
          ) : (
            syncs.map((s) => {
              const stats = (s.statsJson || {}) as {
                rollup?: { gscOk?: boolean; ga4Ok?: boolean };
                opportunities?: { gscOk?: boolean };
              };
              const gscOk =
                stats.rollup?.gscOk ?? stats.opportunities?.gscOk;
              const ga4Ok = stats.rollup?.ga4Ok;
              return (
                <li key={s.id}>
                  {s.startedAt.toISOString()} · {s.kind} · {s.status}
                  {gscOk === true
                    ? " · gscOk"
                    : gscOk === false
                      ? " · gscFail"
                      : ""}
                  {ga4Ok === true
                    ? " · ga4Ok"
                    : ga4Ok === false
                      ? " · ga4Fail"
                      : ""}
                  {s.error ? ` · ${s.error}` : ""}
                </li>
              );
            })
          )}
        </ul>
      </section>
    </div>
  );
}

import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePermission } from "@/server/auth/guards";
import { StatCard } from "@/components/admin/stat-card";
import {
  dismissOpportunity,
  listOpportunities,
} from "@/server/services/seo-growth/opportunities";
import { createTaskFromOpportunity } from "@/server/services/seo-growth/tasks";
import { runGrowthSync, latestSyncRuns } from "@/server/services/seo-growth/sync";
import { auth } from "@/server/auth";
import { getAdminBypassSession } from "@/server/auth/admin-auth-bypass";

const PRIORITY_ORDER = ["P0", "P1", "P2", "P3"] as const;

function priorityBadge(p: string) {
  const colors: Record<string, string> = {
    P0: "bg-red-100 text-red-800",
    P1: "bg-amber-100 text-amber-900",
    P2: "bg-sky-100 text-sky-900",
    P3: "bg-slate-100 text-slate-700",
  };
  return colors[p] || colors.P3;
}

export default async function GrowthOpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ sync?: string; msg?: string }>;
}) {
  await requirePermission("seo");
  const sp = await searchParams;
  const [opportunities, syncRuns] = await Promise.all([
    listOpportunities({ take: 80 }),
    latestSyncRuns(3),
  ]);

  const byPriority = PRIORITY_ORDER.map((p) => ({
    priority: p,
    count: opportunities.filter((o) => o.priority === p).length,
  }));
  const lastSync = syncRuns[0] ?? null;

  async function syncNow() {
    "use server";
    await requirePermission("seo");
    // Pull GSC first (rollup + live rows), then rebuild opportunities from it.
    const gsc = await runGrowthSync("gsc");
    if (!gsc.ok) {
      redirect(
        `/admin/seo?sync=error&msg=${encodeURIComponent(gsc.error || "GSC sync failed")}`,
      );
    }
    const opps = await runGrowthSync("opportunities");
    revalidatePath("/admin/seo");
    revalidatePath("/admin/seo/gsc");
    revalidatePath("/admin/seo/overview");
    if (!opps.ok) {
      redirect(
        `/admin/seo?sync=error&msg=${encodeURIComponent(opps.error || "Opportunities sync failed")}`,
      );
    }
    redirect("/admin/seo?sync=ok");
  }

  async function createTask(formData: FormData) {
    "use server";
    await requirePermission("seo");
    const id = String(formData.get("id") || "");
    if (!id) return;
    const session = (await auth()) || (await getAdminBypassSession());
    const actor = session?.user?.email || session?.user?.id || "admin";
    await createTaskFromOpportunity(id, actor);
    revalidatePath("/admin/seo");
    revalidatePath("/admin/seo/tasks");
  }

  async function dismiss(formData: FormData) {
    "use server";
    await requirePermission("seo");
    const id = String(formData.get("id") || "");
    if (!id) return;
    await dismissOpportunity(id);
    revalidatePath("/admin/seo");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
            Marketing · SEO & GEO Growth Intelligence
          </p>
          <h1 className="mt-1 text-3xl font-bold">Growth Opportunities</h1>
          <p className="mt-1 max-w-3xl text-[var(--text-secondary)]">
            ماذا يجب فعله الآن، ولماذا، وبأي أولوية — مع دليل GSC قابل للتتبع. ليست لوحة
            درجات SEO فارغة.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <form action={syncNow}>
            <button type="submit" className="btn btn-gold text-sm">
              تحديث الفرص من GSC
            </button>
          </form>
          <Link href="/admin/seo/overview" className="btn btn-outline-gold text-sm">
            النظرة التنفيذية
          </Link>
          <Link href="/admin/seo/tasks" className="btn btn-ghost text-sm">
            المهام والموافقات
          </Link>
        </div>
      </div>

      {sp.sync === "ok" ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          تمت مزامنة GSC وبناء الفرص بنجاح.
        </div>
      ) : null}
      {sp.sync === "error" ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          فشلت المزامنة: {sp.msg || "خطأ غير معروف"}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {byPriority.map((b) => (
          <StatCard
            key={b.priority}
            label={`أولوية ${b.priority}`}
            value={b.count}
            hint="فرص مفتوحة/نشطة"
          />
        ))}
        <StatCard
          label="آخر مزامنة"
          value={lastSync ? lastSync.status : "—"}
          hint={
            lastSync
              ? new Date(lastSync.startedAt).toLocaleString("en-GB")
              : "شغّل التحديث لجلب بيانات حية"
          }
        />
      </div>

      {opportunities.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-8 text-center">
          <p className="text-lg font-semibold">لا توجد فرص بعد</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            اضغط «تحديث الفرص من GSC» لسحب البيانات الحية وبناء قائمة إجراءات. لن نعرض
            أرقامًا ملفّقة.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {opportunities.map((opp) => (
            <article
              key={opp.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-bold ${priorityBadge(opp.priority)}`}
                    >
                      {opp.priority}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                      {opp.type}
                    </span>
                    <span className="rounded bg-slate-50 px-2 py-0.5 text-xs text-slate-600">
                      خطر {opp.risk}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {opp.status}
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold">{opp.titleAr}</h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {opp.titleEn}
                  </p>
                </div>
                {opp.affectedUrl ? (
                  <Link
                    href={`/admin/seo/pages?path=${encodeURIComponent(opp.affectedUrl)}`}
                    className="text-sm font-semibold text-[var(--primary)]"
                  >
                    {opp.affectedUrl}
                  </Link>
                ) : null}
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase text-[var(--text-muted)]">
                    لماذا
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed">{opp.whyAr}</p>
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase text-[var(--text-muted)]">
                    ماذا تفعل
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed">{opp.actionAr}</p>
                </div>
              </div>

              {opp.estimatedImpact ? (
                <p className="mt-3 text-xs text-[var(--text-muted)]">
                  الأثر المتوقع: {opp.estimatedImpact}
                </p>
              ) : null}

              <details className="mt-3">
                <summary className="cursor-pointer text-xs font-semibold text-[var(--text-muted)]">
                  الدليل (GSC / مصدر)
                </summary>
                <pre className="mt-2 max-h-48 overflow-auto rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-700">
                  {JSON.stringify(opp.evidenceJson, null, 2)}
                </pre>
              </details>

              <div className="mt-4 flex flex-wrap gap-2">
                <form action={createTask}>
                  <input type="hidden" name="id" value={opp.id} />
                  <button type="submit" className="btn btn-gold text-xs">
                    تحويل إلى مهمة
                  </button>
                </form>
                <form action={dismiss}>
                  <input type="hidden" name="id" value={opp.id} />
                  <button type="submit" className="btn btn-ghost text-xs">
                    تجاهل
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

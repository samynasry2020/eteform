import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePermission } from "@/server/auth/guards";
import { StatCard } from "@/components/admin/stat-card";
import { brandTermsFromSettings, getOrCreateGrowthSettings } from "@/server/services/seo-growth/settings";
import {
  classifyRows,
  pullGscPerformance,
  resolveDateRange,
} from "@/server/services/seo-growth/gsc-query";
import { runGrowthSync, latestSyncRuns } from "@/server/services/seo-growth/sync";
import { readFile } from "fs/promises";
import path from "path";

export default async function SeoGscIntelligencePage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string; sync?: string; msg?: string }>;
}) {
  await requirePermission("seo");
  const sp = await searchParams;
  const preset = sp.preset || "monthly";
  const range = resolveDateRange(preset);
  const settings = await getOrCreateGrowthSettings();
  const brandTerms = brandTermsFromSettings(settings);
  const [gsc, syncRuns] = await Promise.all([
    pullGscPerformance(range),
    latestSyncRuns(3),
  ]);
  const lastSync = syncRuns[0] ?? null;

  let moneyBaseline: {
    window?: { startDate?: string; endDate?: string };
    pages?: Array<{
      page: string;
      clicks: number;
      impressions: number;
      ctr: number | null;
      position: number | null;
    }>;
  } | null = null;
  try {
    const candidates = [
      path.join(
        process.cwd(),
        "storage/seo-growth/money-url-ctr-baseline-2026-11-02-to-2026-11-29.json",
      ),
      path.join(
        process.cwd(),
        "docs/seo-growth-intelligence/money-url-ctr-baseline-2026-11-02-to-2026-11-29.json",
      ),
    ];
    let raw: string | null = null;
    for (const candidate of candidates) {
      try {
        raw = await readFile(candidate, "utf8");
        break;
      } catch {
        // try next path
      }
    }
    if (!raw) throw new Error("baseline missing");
    moneyBaseline = JSON.parse(raw) as typeof moneyBaseline;
  } catch {
    moneyBaseline = null;
  }

  async function syncGscOnly() {
    "use server";
    await requirePermission("seo");
    const result = await runGrowthSync("gsc");
    revalidatePath("/admin/seo/gsc");
    revalidatePath("/admin/seo");
    revalidatePath("/admin/seo/overview");
    if (!result.ok) {
      redirect(
        `/admin/seo/gsc?sync=error&msg=${encodeURIComponent(result.error || "GSC sync failed")}`,
      );
    }
    redirect("/admin/seo/gsc?sync=ok");
  }

  if (!gsc.ok) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-3xl font-bold">Google Search Console Intelligence</h1>
          <form action={syncGscOnly}>
            <button type="submit" className="btn btn-gold text-sm">
              إعادة مزامنة GSC
            </button>
          </form>
        </div>
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
          <p className="font-bold">تعذّر سحب GSC</p>
          <p className="mt-2">{gsc.reason}</p>
          <p className="mt-2 text-xs">
            لن نعرض مقاييس ملفّقة. تحقق من حساب الخدمة في Integrations أو أعد
            المزامنة.
          </p>
        </div>
      </div>
    );
  }

  const rows = classifyRows(gsc.rows, brandTerms);
  const branded = rows.filter((r) => r.branded);
  const nonBrand = rows.filter((r) => !r.branded);
  const zeroClick = nonBrand
    .filter((r) => r.impressions >= 10 && r.clicks === 0)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 25);
  const emerging = nonBrand
    .filter((r) => r.impressions > 0 && r.position > 20)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 25);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Google Search Console Intelligence</h1>
          <p className="mt-1 text-[var(--text-secondary)]">
            استعلامات × صفحات × دول × أجهزة — حية من Search Analytics API.
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {range.startDate} → {range.endDate} · fetched {gsc.fetchedAt}
            {lastSync
              ? ` · آخر مزامنة ${lastSync.status} ${new Date(lastSync.startedAt).toLocaleString("en-GB")}`
              : ""}
          </p>
        </div>
        <form action={syncGscOnly}>
          <button type="submit" className="btn btn-gold text-sm">
            مزامنة GSC الآن
          </button>
        </form>
      </div>

      {sp.sync === "ok" ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          اكتملت مزامنة GSC.
        </div>
      ) : null}
      {sp.sync === "error" ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          فشلت المزامنة: {sp.msg || "خطأ غير معروف"}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 text-sm">
        {["weekly", "monthly", "90d"].map((p) => (
          <a
            key={p}
            href={`/admin/seo/gsc?preset=${p}`}
            className={preset === p ? "btn btn-primary text-xs" : "btn btn-ghost text-xs"}
          >
            {p}
          </a>
        ))}
      </div>

      {moneyBaseline?.pages?.length ? (
        <section className="rounded-xl border border-[var(--border)] p-4">
          <h2 className="text-lg font-bold">Money URL CTR baseline</h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            GSC {moneyBaseline.window?.startDate} → {moneyBaseline.window?.endDate} ·
            remeasure after 14–28 days against live money titles.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b text-[var(--text-muted)]">
                  <th className="py-2">Page</th>
                  <th>Clicks</th>
                  <th>Impr</th>
                  <th>CTR</th>
                  <th>Pos</th>
                </tr>
              </thead>
              <tbody>
                {moneyBaseline.pages.map((row) => (
                  <tr key={row.page} className="border-b border-[var(--border)]">
                    <td className="py-2 font-mono">{row.page.replace("https://eteform.com", "") || "/"}</td>
                    <td>{row.clicks}</td>
                    <td>{row.impressions}</td>
                    <td>
                      {row.ctr == null ? "—" : `${(row.ctr * 100).toFixed(1)}%`}
                    </td>
                    <td>{row.position == null ? "—" : row.position.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="صفوف" value={rows.length} />
        <StatCard
          label="نقرات غير علامة"
          value={nonBrand.reduce((s, r) => s + r.clicks, 0)}
        />
        <StatCard
          label="نقرات علامة"
          value={branded.reduce((s, r) => s + r.clicks, 0)}
        />
        <StatCard
          label="انطباعات بدون نقر (غير علامة ≥10)"
          value={zeroClick.length}
        />
      </div>

      <section className="rounded-xl border border-[var(--border)] p-4">
        <h2 className="text-lg font-bold">Zero-click impressions (فرص)</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[var(--text-muted)]">
                <th className="py-2">Query</th>
                <th>Page</th>
                <th>Lang</th>
                <th>Intent</th>
                <th>Impr</th>
                <th>Pos</th>
              </tr>
            </thead>
            <tbody>
              {zeroClick.map((r) => (
                <tr key={`${r.query}-${r.page}`} className="border-b border-slate-100">
                  <td className="max-w-[200px] truncate py-2">{r.query}</td>
                  <td className="max-w-[180px] truncate">{r.page}</td>
                  <td>{r.language}</td>
                  <td>{r.intent}</td>
                  <td>{r.impressions}</td>
                  <td>{r.position.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {zeroClick.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--text-secondary)]">
              لا صفوف مطابقة في هذه النافذة.
            </p>
          ) : null}
        </div>
      </section>

      <section className="rounded-xl border border-[var(--border)] p-4">
        <h2 className="text-lg font-bold">Emerging (موضع &gt; 20)</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b text-[var(--text-muted)]">
                <th className="py-2">Query</th>
                <th>Page</th>
                <th>Country</th>
                <th>Impr</th>
                <th>Pos</th>
                <th>Topic</th>
              </tr>
            </thead>
            <tbody>
              {emerging.map((r) => (
                <tr key={`e-${r.query}-${r.page}`} className="border-b border-slate-100">
                  <td className="max-w-[200px] truncate py-2">{r.query}</td>
                  <td className="max-w-[180px] truncate">{r.page}</td>
                  <td>{r.country}</td>
                  <td>{r.impressions}</td>
                  <td>{r.position.toFixed(1)}</td>
                  <td>{r.topic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

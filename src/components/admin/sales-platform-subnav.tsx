import Link from "next/link";

const LINKS = [
  { href: "/admin/sales-platform", label: "لوحة القمع" },
  { href: "/admin/sales-platform/approval", label: "طابور الاعتماد" },
  { href: "/admin/sales-platform/partners", label: "شركاء الأعمال" },
  { href: "/admin/sales-platform/leads", label: "العملاء المحتملون" },
  { href: "/admin/sales-platform/knowledge", label: "قاعدة المعرفة" },
  { href: "/admin/sales-platform/dns-audit", label: "تدقيق البريد/DNS" },
];

export function SalesPlatformSubnav({ current }: { current?: string }) {
  return (
    <div className="flex flex-wrap gap-2 text-sm">
      {LINKS.map((l) => {
        const active =
          current === l.href ||
          (current == null && l.href === "/admin/sales-platform");
        return (
          <Link
            key={l.href}
            href={l.href}
            className={
              active
                ? "rounded-md bg-[var(--primary)] px-3 py-1.5 text-white"
                : "rounded-md border border-[var(--border)] px-3 py-1.5 hover:border-[var(--primary)]"
            }
          >
            {l.label}
          </Link>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import type { SiteLocale } from "@/lib/locale";
import { withLocalePrefix } from "@/lib/i18n";
import { getHomeContent } from "@/lib/content";
import { getHomeFinalCopy } from "@/lib/home-final-copy";
import { linkifyMarkdownAndPaths } from "@/lib/linkify-internal-paths";

type Props = {
  locale: SiteLocale;
};

export function HomeStepsSection({ locale }: Props) {
  const c = getHomeContent(locale);
  if (!c.stepsTitle || !c.steps?.length) return null;

  const L = (path: string) => withLocalePrefix(path, locale);

  return (
    <section
      id="home-steps"
      className="eteform-section eteform-home-steps"
      aria-labelledby="home-steps-heading"
    >
      <div className="eteform-section-inner">
        <header className="eteform-home-steps-head">
          <h2 id="home-steps-heading" className="eteform-h2">
            {c.stepsTitle}
          </h2>
          {c.stepsLead ? (
            <p className="eteform-lead eteform-home-steps-lead">
              {linkifyMarkdownAndPaths(c.stepsLead, locale)}
            </p>
          ) : null}
        </header>

        <ol className="eteform-home-steps-grid">
          {c.steps.map((step) => (
            <li key={step.n} className="eteform-step">
              <span className="eteform-step-num">{step.n}</span>
              <h3 className="eteform-step-title">{step.title}</h3>
              <p className="eteform-step-body">
                {linkifyMarkdownAndPaths(step.body, locale)}
              </p>
            </li>
          ))}
        </ol>

        <div className="eteform-home-steps-actions">
          {/* Primary only here — secondary Companies House link lives in stepsLead */}
          {getHomeFinalCopy(locale).stepsButtons.slice(0, 1).map((b) => (
            <Link key={b.href} href={L(b.href)} className="btn btn-gold">
              {b.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

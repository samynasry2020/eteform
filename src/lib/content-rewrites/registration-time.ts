/**
 * SEO deep-audit fix package, item 1 (12 Nov 2026, approved by Samy).
 *
 * Companies House registration time: the old "24–48 working hours" wording is
 * replaced with GOV.UK's "usually registered within 24 hours".
 *   AR: «الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK»
 *   EN: "the company is usually registered within 24 hours (per GOV.UK)"
 *
 * The same rules are used (a) once, offline, to rewrite the static source files
 * and (b) at render time for copy that lives outside the repo (Activity and
 * CatalogCountry DB rows, WordPress guide posts), so no DB write is needed.
 *
 * Occurrences that are NOT a Companies House registration time (TM01, apostille,
 * bank/IBAN, virtual address "from purchase", change of name, …) and the
 * competitor-comparison blocks (removed separately per CONTENT.md) are skipped.
 */

const N = "24\\s*(?:[–\\-—−]|إلى|to)\\s*48";
const AR = "الشركة عادةً تُسجّل خلال 24 ساعة حسب GOV.UK";
const AR_LABEL = "عادةً خلال 24 ساعة حسب GOV.UK";
const EN = "usually registered within 24 hours (per GOV.UK)";
const EN_CO = "the company is usually registered within 24 hours (per GOV.UK)";
const EN_LABEL = "Usually within 24 hours (GOV.UK)";

/** Not a Companies House registration time → Samy confirms first. */
const OUT_OF_SCOPE = new RegExp(
  "\\bTM01\\b|[Aa]postille|Legali[sz]ed|Premium/Express|Urgent deadlines|Revolut|\\bIBAN\\b|الحساب الشخصي|فتح الحساب|حساباً شخصياً|من الشراء|Change of Name|تغيير الاسم|شهادة التغيير|معالجة التحديث|\\bIRS\\b|\\bEIN\\b|\\bBOI\\b|FinCEN|UK services|خدمات UK|نجهز لك الملف",
);
/** Competitor claims: the whole block goes per CONTENT.md, not edited here. */
const COMPETITOR = new RegExp(
  "المنافس|Fabaci|Exporya|Truescho|1st Formations|Rapid Formations|Eteform يتفوّق|Eteform leads|عند المنافسين|الوحيدة بترخيص|سرعة قياسية|زمن التأسيس المعتاد|زمن تأسيس|مقارنة بـ|London in Arabic|UK agents|الوكلاء",
);

type Rule = [pattern: string, replacement: string | ((...m: string[]) => string)];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const keepCase = (orig: string, rep: string) =>
  /^[A-Z]/.test(orig) ? cap(rep) : rep;

/** Ordered: the most specific phrasing first. */
const RULES: Rule[] = [
  // ---- Arabic ----------------------------------------------------------
  [`التقديم عادة(?:ً)? خلال ${N} ساعة عمل بريطانية بعد اكتمال الملف،`, `بعد اكتمال الملف، ${AR}،`],
  [`نافذة التقديم المعتادة بعد اكتمال الملف: ${N} ساعة عمل بريطانية`, `${AR} بعد اكتمال الملف`],
  [`شهادة التأسيس ورقم الشركة عادة(?:ً)? خلال ${N} ساعة عمل`, AR],
  [`شهادة التأسيس عادة(?:ً)? خلال ${N} ساعة عمل`, "عادةً تُسجّل خلال 24 ساعة حسب GOV.UK"],
  [`(و?)(?:عادة )?تصل (?:الشهادة|شهادة التأسيس) (?:عادة(?:ً)? |غالباً )?خلال ${N} ساعة عمل(?: بريطانية| في بريطانيا| للمسار الإلكتروني العادي)?`, (_m, w) => `${w}${AR}`],
  [`(و?)(?:الشهادة|شهادة التأسيس) تصل (?:عادة(?:ً)?|غالباً) خلال ${N} ساعة عمل(?: بريطانية| في بريطانيا)?`, (_m, w) => `${w}${AR}`],
  [`Companies House يصدر الشهادة غالباً خلال ${N} ساعة عمل للمسار الإلكتروني العادي`, AR],
  [`(و?)(?:يستغرق التأسيس|التأسيس العادي لدى Companies House يستغرق|التأسيس العادي عبر Eteform يستغرق) عادة(?:ً)? (?:من )?${N} ساعة عمل`, (_m, w) => `${w}${AR}`],
  [`يكتمل التقديم عن بُعد عادة(?:ً)? خلال ${N} ساعة عمل`, `يكتمل التقديم عن بُعد، و${AR}`],
  [`نافذة التقديم المعتادة ${N} ساعة عمل(?: بريطانية)?`, AR],
  [`(و?)(?:المدة المعتادة|مدة الشهادة المعتادة|المدة البريطانية المعتادة|مدة بريطانيا المعتادة|مدة معتادة|مدة التأسيس المعتادة)( بعد الاكتمال| بعد ملف مكتمل)? ${N} ساعة عمل(?: بريطانية)?`, (_m, w, after) => `${w}${AR}${after || ""}`],
  [`المدة:? (?:تأسيس الشركة |تأسيس )?${N} ساعة عمل`, `المدة: ${AR}`],
  [`المسار العادي: ${N} ساعة عمل`, `المسار العادي: ${AR}`],
  [`(تأسيس(?: الشركة)?) ${N} ساعة عمل`, (_m, t) => `${t} ${AR_LABEL}`],
  [`(?:التقديم|التأسيس) عادة(?:ً)? (?:خلال )?${N} ساعة عمل(?: بريطانية)?`, AR],
  [`IN01 (لـ |إلى )?Companies House خلال ${N} ساعة عمل عادةً`, (_m, p) => `IN01 ${p || ""}Companies House، و${AR}`],
  [`خلال ${N} ساعة عمل (?:تصلك|يصلك) شهادة التأسيس ورقم الشركة`, `${AR}، وتصلك بعدها شهادة التأسيس ورقم الشركة`],
  [`(و?)(ي|ت)نتظر الشهادة عادة(?:ً)? (?:خلال )?${N} ساعة عمل(?: بريطانية)?`, (_m, w, p) => `${w}${p}نتظر تسجيل الشركة (${AR_LABEL})`],
  [`(و?)الشهادة عادة(?:ً)? خلال ${N} ساعة عمل(?: بريطانية| في بريطانيا)?`, (_m, w) => `${w}${AR}`],
  [`لا تحسب عطلة بريطانيا ضمن ${N} ساعة عمل`, "لا تحسب عطلات بريطانيا ضمن مدة التسجيل المعتادة"],
  [`Certificate of Incorporation خلال ${N} ساعة عمل عادةً`, `Certificate of Incorporation (${AR})`],
  [`(و?)(?:يتم )?(?:عادة(?:ً)?|غالباً) (?:خلال |في )?(?:من )?${N} ساعة(?: عمل)?(?: بريطانية| في بريطانيا)?`, (_m, w) => `${w}${AR}`],
  [`(?:خلال |في |ضمن |يستغرق )?(?:من )?${N} ساعة(?: عمل)?(?: بريطانية)?(?: عادة(?:ً)?)?`, AR_LABEL],
  // ---- English ---------------------------------------------------------
  [`Filing is usually within ${N} UK business hours after a complete file;`, `After a complete file, ${EN_CO};`],
  [`The certificate and company number usually arrive within ${N} UK working hours after the file is complete and paid\\.`, `Once the file is complete and paid, ${EN_CO}.`],
  [`Certificate(?: and company number)? usually within ${N} working hours`, "Usually registered within 24 hours (GOV.UK)"],
  [`Typically ${N} working hours for formation after a complete file`, `${EN_CO} after a complete file`],
  [`Typical filing window after a complete file: ${N} UK business hours`, `${cap(EN_CO)} after a complete file`],
  [`(receive|wait for) the Certificate of Incorporation within ${N} (?:UK )?(?:business |working )?hours(?: usually)?`, (_m, v) => `${v} the Certificate of Incorporation once the company is registered (usually within 24 hours, per GOV.UK)`],
  [`(?:(?:Filing|filing|Formation|formation|Incorporation|incorporation) is (?:usually |typically )?(?:within|inside|in) |(?:remote filing|Remote filing) usually completes in )${N} (?:UK )?(?:business|working) hours`, (m) => keepCase(m, EN_CO)],
  [`((?:Standard incorporation at Companies House|Standard formation with Eteform|incorporation|Incorporation|formation|Formation)(?: usually| typically)? takes (?:usually |typically )?)${N} (?:UK )?(?:business |working )?hours`, (m) => keepCase(m, EN_CO)],
  [`(?:the|The) (?:incorporation )?certificate (?:usually|typically) arrives within ${N} (?:UK )?(?:business |working )?hours`, (m) => keepCase(m, EN_CO)],
  [`(?:Typical filing(?: window)?|typical filing(?: window)?|Typical UK filing|typical completion|The usual filing window|the usual filing window)(?: is| in| within)? ${N} (?:UK )?(?:working |business )?hours`, (m) => keepCase(m, EN_CO)],
  [`Standard path: ${N} business hours`, `Standard path: ${EN}`],
  [`Duration:? (?:Typically |Formation )?${N} (?:working|UK business|business) hours(?: for formation)?`, `Duration: ${EN_CO}`],
  [`Formation ${N} UK business hours`, `Formation ${EN_LABEL.charAt(0).toLowerCase()}${EN_LABEL.slice(1)}`],
  [`(?:Formation|formation) is usually ${N} (?:UK )?(?:business |working )?hours`, (m) => keepCase(m, EN_CO)],
  [`(Usually|usually|Typically|typically) (?:within |in |inside )?${N}(?:[ -]| UK )(?:UK )?(?:working |business )?hours?`, (m) => keepCase(m, EN)],
  [`(?:within|in) ${N} working hours (?:usually|typically)`, `— ${EN_CO}`],
  [`${N}h(?=\\s*(?:["'”]|$))`, "~24h (GOV.UK)"],
  [`(?:within |in |inside )?${N}[ -](?:UK )?(?:working |business )?hours?`, `usually within 24 hours (per GOV.UK)`],
];

const COMPILED = RULES.map(([p, r]) => [new RegExp(p, "g"), r] as const);
const ANY = new RegExp(N);
const WHOLE_AR = new RegExp(`^\\s*${N} ساعة عمل(?: بريطانية)?\\s*$`);
const WHOLE_EN = new RegExp(`^\\s*${N} (?:UK )?(?:working|business) hours\\s*$`);
const START_AR = new RegExp(`^(\\s*)${N} ساعة عمل(?: بريطانية)?`);
const START_EN = new RegExp(`^(\\s*)${N} (?:UK )?(?:working|business) hours`);

function guarded(s: string, offset: number, len: number): boolean {
  let win = s.slice(Math.max(0, offset - 110), offset + len + 90);
  // A guard word on another line (e.g. «<strong>البنوك:</strong> … Revolut» under «السرعة») does not apply.
  const rel = offset - Math.max(0, offset - 110);
  const nlBefore = win.lastIndexOf("\n", rel);
  const nlAfter = win.indexOf("\n", rel + len);
  win = win.slice(nlBefore + 1, nlAfter === -1 ? undefined : nlAfter);
  return OUT_OF_SCOPE.test(win) || COMPETITOR.test(win);
}

export type RegistrationTimeMode = "auto" | "label" | "sentence";

/**
 * Rewrite every Companies House registration-time occurrence in `s`.
 * mode "label": a bare "24–48 working hours" string is a step/badge label.
 * mode "sentence": a bare one is a duration value.
 * mode "auto" (default): bare strings become labels.
 */
export function rewriteRegistrationTime(s: string, mode: RegistrationTimeMode = "auto"): string {
  if (!s || !ANY.test(s)) return s;
  if (WHOLE_AR.test(s)) return mode === "sentence" ? AR : AR_LABEL;
  if (WHOLE_EN.test(s)) return mode === "sentence" ? cap(EN_CO) : EN_LABEL;
  let out = s;
  if (!guarded(out, 0, 20)) {
    out = out.replace(START_AR, (_m, ws) => `${ws}${AR}`);
    out = out.replace(START_EN, (_m, ws) => `${ws}${cap(EN_CO)}`);
  }
  for (const [re, rep] of COMPILED) {
    out = out.replace(re, (...args: unknown[]) => {
      const match = args[0] as string;
      const offset = args[args.length - 2] as number;
      const whole = args[args.length - 1] as string;
      if (guarded(whole, offset, match.length)) return match;
      if (typeof rep === "string") return rep;
      return (rep as (...m: string[]) => string)(...(args.slice(0, -2) as string[]));
    });
  }
  // Sentence starts after a full stop.
  out = out.replace(/([.!?؟]\s+)the company is usually registered/g, "$1The company is usually registered");
  return out;
}

"use client";

import { withRecaptchaAction } from "@/components/site/with-recaptcha-action";
import { useCallback, useMemo, useState } from "react";
import {
  embassies,
  documentTypes,
  deliveryOptions,
  getEmbassyById,
  computeLegalisationTotal,
  type EmbassyData,
  type DocumentOrigin,
} from "@/lib/document-legalisation-data";

type Locale = "ar" | "en";

const TOTAL_STEPS = 6;

const UK_APOSTILLE_SERVICES = [
  {
    id: "e_apostille",
    key: "e_apostille" as const,
    label: { ar: "أبوستيل إلكتروني (e-Apostille)", en: "e-Apostille (Electronic)" },
    price: 89,
    expressPrice: 149,
    processing: { ar: "1–2 يوم عمل", en: "1–2 working days" },
    expressProcessing: { ar: "يوم عمل واحد", en: "1 working day" },
    desc: {
      ar: "الأشهر والأكثر استخداماً. يُقبل في أكثر من 120 دولة.",
      en: "Most popular. Accepted in 120+ countries.",
    },
  },
  {
    id: "paper_apostille",
    key: "apostillePaper" as const,
    label: { ar: "أبوستيل ورقي", en: "Paper Apostille" },
    price: 109,
    expressPrice: 149,
    processing: { ar: "3–5 أيام عمل", en: "3–5 working days" },
    expressProcessing: { ar: "يوم عمل واحد", en: "1 working day" },
    desc: {
      ar: "نسخة ورقية رسمية ختمها FCDO — للدول التي تتطلب الأصل الورقي.",
      en: "Official paper certificate stamped by FCDO — for countries requiring the original paper.",
    },
  },
];

const EMBASSY_SERVICE_OPTIONS = [
  {
    id: "apostille_only",
    label: { ar: "أبوستيل فقط (بدون سفارة)", en: "Apostille only (no embassy)" },
    processing: { ar: "1–2 يوم عمل", en: "1–2 working days" },
    key: "apostilleOnly" as const,
  },
  {
    id: "apostille_express",
    label: { ar: "أبوستيل مستعجل", en: "Express Apostille" },
    processing: { ar: "يوم عمل واحد", en: "1 working day" },
    key: "apostilleExpress" as const,
  },
  {
    id: "paper_apostille",
    label: { ar: "أبوستيل ورقي", en: "Paper Apostille" },
    processing: { ar: "3–5 أيام عمل", en: "3–5 working days" },
    key: "apostillePaper" as const,
  },
  {
    id: "embassy",
    label: { ar: "أبوستيل + تصديق السفارة", en: "Apostille + Embassy Attestation" },
    processing: { ar: "حسب السفارة", en: "Per embassy" },
    key: "embassyAttestation" as const,
  },
];

function L(locale: Locale) {
  return (o: { ar: string; en: string }) => o[locale];
}

export default function DocumentLegalisationForm({
  locale,
  action,
  sessionName,
  sessionEmail,
  initialError,
}: {
  locale: Locale;
  action: (formData: FormData) => void;
  sessionName?: string;
  sessionEmail?: string;
  initialError?: string;
}) {
  const t = L(locale);
  const isEn = locale === "en";

  const [step, setStep] = useState(initialError ? TOTAL_STEPS : 1);
  const [docOrigin, setDocOrigin] = useState<DocumentOrigin | "">("");
  const [selectedEmbassy, setSelectedEmbassy] = useState("");
  const [selectedDocument, setSelectedDocument] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [express, setExpress] = useState(false);
  const [personalData, setPersonalData] = useState({
    firstName: "",
    lastName: sessionName ? "" : "",
    email: sessionEmail || "",
    phone: "",
    nationality: "",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("royal_mail");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [fileName, setFileName] = useState("");

  const embassy = useMemo(() => getEmbassyById(selectedEmbassy), [selectedEmbassy]);

  const isUK = docOrigin === "uk";
  const isEmbassyFlow = isUK && selectedEmbassy !== "" && selectedService === "embassy";
  const isForeign = docOrigin === "foreign";

  const getPriceFor = useCallback(
    (emb: EmbassyData | undefined, serviceId: string): number => {
      if (!emb) return 0;
      if (serviceId === "apostille_only") return emb.apostilleOnly;
      if (serviceId === "paper_apostille") return emb.apostillePaper;
      if (serviceId === "apostille_express") return emb.apostilleExpress;
      if (serviceId === "embassy") return emb.embassyAttestation ?? 0;
      return 0;
    },
    [],
  );

  const finalTotal = useMemo(
    () =>
      computeLegalisationTotal({
        docOrigin,
        embassyId: selectedEmbassy,
        serviceId: selectedService,
        express,
        deliveryMethod,
      }),
    [docOrigin, selectedEmbassy, selectedService, express, deliveryMethod],
  );

  const fullName = `${personalData.firstName} ${personalData.lastName}`.trim();

  const stepLabels = isEn
    ? ["Document", "Type", "Service", "Details", "Delivery", "Review"]
    : ["الوثيقة", "النوع", "الخدمة", "البيانات", "الإرسال", "المراجعة"];

  function canAdvance(s: number): boolean {
    if (s === 1) return !!docOrigin;
    if (s === 2) {
      if (isUK) return !!selectedDocument;
      return !!selectedEmbassy;
    }
    if (s === 3) {
      if (isUK && !selectedEmbassy) return !!selectedService;
      if (isUK && selectedEmbassy) return !!selectedService;
      return !!selectedDocument;
    }
    if (s === 4)
      return !!(personalData.firstName && personalData.lastName && personalData.email && personalData.phone);
    if (s === 5) return !!deliveryMethod;
    if (s === 6) return termsAccepted && !!fileName;
    return false;
  }

  function next() {
    if (step < TOTAL_STEPS && canAdvance(step)) setStep(step + 1);
  }
  function back() {
    if (step > 1) setStep(step - 1);
  }

  const isLocked = Boolean(sessionEmail);

  return (
    <form action={withRecaptchaAction(action, "document_legalisation")} className="eteform-dl-form">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="docOrigin" value={docOrigin} />
      <input type="hidden" name="documentType" value={selectedDocument} />
      <input type="hidden" name="embassyId" value={selectedEmbassy} />
      <input type="hidden" name="serviceId" value={selectedService} />
      <input type="hidden" name="express" value={express ? "true" : "false"} />
      <input type="hidden" name="deliveryMethod" value={deliveryMethod} />

      {/* Step indicators */}
      <div className="eteform-dl-steps">
        {stepLabels.map((label, i) => (
          <div
            key={i}
            className={`eteform-dl-step-indicator ${i + 1 === step ? "active" : ""} ${i + 1 < step ? "done" : ""}`}
          >
            <span className="eteform-dl-step-num">{i + 1}</span>
            <span className="eteform-dl-step-label">{label}</span>
          </div>
        ))}
      </div>

      {initialError ? (
        <p className="eteform-dl-express-note" role="alert">
          {initialError}
        </p>
      ) : null}

      {docOrigin ? (
        <p className="eteform-dl-step-lead" style={{ marginTop: "0.5rem" }}>
          {isEn ? "Estimated total: " : "الإجمالي التقديري: "}
          <strong style={{ color: "var(--eteform-gold, #C9A84C)" }}>£{finalTotal}</strong>
        </p>
      ) : null}

      {/* ── Step 1: Document origin ───────────────────── */}
      <div className="eteform-dl-step-content" style={{ display: step === 1 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "What type of document do you have?" : "ما نوع الوثيقة لديك؟"}
        </h2>
        <p className="eteform-dl-step-lead">
          {isEn
            ? "This determines the process: UK documents go through FCDO Apostille, foreign documents go through the relevant embassy."
            : "يُحدد هذا العملية: الوثائق البريطانية تمر عبر أبوستيل FCDO، الوثائق الأجنبية تمر عبر السفارة المعنية."}
        </p>
        <div className="eteform-dl-origin-grid">
          <button
            type="button"
            onClick={() => { setDocOrigin("uk"); setSelectedEmbassy(""); setSelectedService(""); }}
            className={`eteform-dl-origin-card ${docOrigin === "uk" ? "selected" : ""}`}
          >
            <span className="eteform-dl-origin-icon">🇬🇧</span>
            <span className="eteform-dl-origin-title">
              {isEn ? "UK Document" : "وثيقة بريطانية"}
            </span>
            <span className="eteform-dl-origin-desc">
              {isEn
                ? "Born, married, or educated in the UK — Apostille from FCDO"
                : "ميلاد أو زواج أو تعليم في بريطانيا — أبوستيل من FCDO"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => { setDocOrigin("foreign"); setSelectedDocument(""); setSelectedService(""); }}
            className={`eteform-dl-origin-card ${docOrigin === "foreign" ? "selected" : ""}`}
          >
            <span className="eteform-dl-origin-icon">🌍</span>
            <span className="eteform-dl-origin-title">
              {isEn ? "Foreign Document" : "وثيقة أجنبية"}
            </span>
            <span className="eteform-dl-origin-desc">
              {isEn
                ? "Document from an Arab country — embassy attestation in London"
                : "وثيقة من دولة عربية — تصديق السفارة في لندن"}
            </span>
          </button>
        </div>
      </div>

      {/* ── Step 2a: UK — Document type ───────────────── */}
      <div className="eteform-dl-step-content" style={{ display: step === 2 && isUK ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Which UK document?" : "أي وثيقة بريطانية؟"}
        </h2>
        <div className="eteform-dl-doc-grid">
          {documentTypes.filter((d) => d.origin === "uk").map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setSelectedDocument(doc.id)}
              className={`eteform-dl-doc-card ${selectedDocument === doc.id ? "selected" : ""}`}
            >
              <span className="eteform-dl-doc-label">{t(doc.label)}</span>
              {doc.needsSolicitor && (
                <span className="eteform-dl-doc-badge">
                  {isEn ? "Solicitor may be needed" : "قد يحتاج محامي"}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Step 2b: Foreign — Embassy selection ──────── */}
      <div className="eteform-dl-step-content" style={{ display: step === 2 && isForeign ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Choose the embassy" : "اختر السفارة"}
        </h2>
        <p className="eteform-dl-step-lead">
          {isEn
            ? "Select the Arab country whose embassy will attest your document"
            : "اختر الدولة العربية التي ستصدق سفارتها وثيقتك"}
        </p>
        <div className="eteform-dl-embassy-grid">
          {embassies.map((emb) => (
            <button
              key={emb.id}
              type="button"
              onClick={() => setSelectedEmbassy(emb.id)}
              className={`eteform-dl-embassy-card ${selectedEmbassy === emb.id ? "selected" : ""} ${!emb.hasEmbassy ? "no-embassy" : ""}`}
            >
              <span className="eteform-dl-embassy-name">{t(emb.name)}</span>
              {!emb.hasEmbassy ? (
                <span className="eteform-dl-embassy-badge">
                  {isEn ? "No London embassy" : "بدون سفارة في لندن"}
                </span>
              ) : (
                <span className="eteform-dl-embassy-price">
                  {isEn ? "From" : "يبدأ من"} £{emb.apostilleOnly}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Step 3a: UK — Apostille service selection ── */}
      <div className="eteform-dl-step-content" style={{ display: step === 3 && isUK && !selectedEmbassy ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Choose your apostille service" : "اختر خدمة الأبوستيل"}
        </h2>
        <p className="eteform-dl-step-lead">
          {isEn
            ? "FCDO Apostille — electronic or paper. Your document will be certified by the UK Foreign Office."
            : "أبوستيل FCDO — إلكتروني أو ورقي. ستُوثّق وثيقتك من وزارة الخارجية البريطانية."}
        </p>
        <div className="eteform-dl-service-grid">
          {UK_APOSTILLE_SERVICES.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => { setSelectedService(svc.id); setExpress(false); }}
              className={`eteform-dl-service-card ${selectedService === svc.id ? "selected" : ""}`}
            >
              <span className="eteform-dl-service-label">{t(svc.label)}</span>
              <span className="eteform-dl-service-price">£{svc.price}</span>
              <span className="eteform-dl-service-time">{t(svc.processing)}</span>
              <span className="eteform-dl-service-desc">{t(svc.desc)}</span>
            </button>
          ))}
        </div>

        {selectedService && (
          <div className="eteform-dl-express-toggle">
            <label>
              <input
                type="checkbox"
                checked={express}
                onChange={(e) => setExpress(e.target.checked)}
              />
              {isEn ? "Make it express (1 working day) +£60" : "اجعله مستعجل (يوم عمل واحد) +£60"}
            </label>
            {express && (
              <p className="eteform-dl-express-note">
                {isEn
                  ? `Express total: £${UK_APOSTILLE_SERVICES.find((s) => s.id === selectedService)?.expressPrice ?? 0}`
                  : `المجموع المستعجل: £${UK_APOSTILLE_SERVICES.find((s) => s.id === selectedService)?.expressPrice ?? 0}`}
              </p>
            )}
          </div>
        )}

        <div className="eteform-dl-info-box" style={{ marginTop: "1.5rem" }}>
          <h3>{isEn ? "Also need embassy attestation?" : "تحتاج تصديق السفارة أيضاً؟"}</h3>
          <p style={{ fontSize: "0.9rem", color: "var(--eteform-muted)", marginBottom: "0.75rem" }}>
            {isEn
              ? "If your document needs to be attested by an Arab embassy in London (not just Apostille), select the embassy below:"
              : "إذا كانت وثيقتك تحتاج تصديق سفارة عربية في لندن (وليس أبوستيل فقط)، اختر السفارة أدناه:"}
          </p>
          <select
            className="eteform-dl-embassy-select"
            value={selectedEmbassy}
            onChange={(e) => {
              setSelectedEmbassy(e.target.value);
              if (e.target.value) setSelectedService("embassy");
            }}
          >
            <option value="">{isEn ? "— Select embassy (optional) —" : "— اختر السفارة (اختياري) —"}</option>
            {embassies.filter((e) => e.hasEmbassy).map((emb) => (
              <option key={emb.id} value={emb.id}>
                {t(emb.name)} — from £{emb.embassyAttestation ?? "N/A"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Step 3b: UK with embassy — Service selection ─ */}
      <div className="eteform-dl-step-content" style={{ display: step === 3 && isUK && selectedEmbassy && embassy ? "block" : "none" }}>
        {embassy ? (
          <>
            <h2 className="eteform-dl-step-title">
              {isEn ? "Choose the service" : "اختر الخدمة"}
            </h2>
            <p className="eteform-dl-step-lead">
              {isEn ? `For ${embassy.name.en}:` : `لـ ${embassy.name.ar}:`}
            </p>
            <div className="eteform-dl-service-grid">
              {EMBASSY_SERVICE_OPTIONS.map((svc) => {
                const price = getPriceFor(embassy, svc.id);
                const disabled = svc.id === "embassy" && !embassy.hasEmbassy;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedService(svc.id)}
                    className={`eteform-dl-service-card ${selectedService === svc.id ? "selected" : ""} ${disabled ? "disabled" : ""}`}
                  >
                    <span className="eteform-dl-service-label">{t(svc.label)}</span>
                    <span className="eteform-dl-service-price">
                      {disabled ? (isEn ? "N/A" : "غير متاح") : `£${price}`}
                    </span>
                    <span className="eteform-dl-service-time">
                      {svc.id === "embassy" ? t(embassy.processingEmbassy) : t(svc.processing)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="eteform-dl-info-box">
              <h3>{isEn ? "Requirements for this embassy" : "متطلبات هذه السفارة"}</h3>
              <ul>
                {(isEn ? embassy.requiredDocuments.en : embassy.requiredDocuments.ar).map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
              {embassy.solicitorRequired && (
                <p className="eteform-dl-solicitor-note">
                  {isEn
                    ? "Solicitor certification is required for this embassy"
                    : "تصديق Solicitor مطلوب لهذه السفارة"}
                </p>
              )}
              <p className="eteform-dl-notes">{t(embassy.notes)}</p>
            </div>
          </>
        ) : null}
      </div>

      {/* ── Step 3c: Foreign — Document type + service ── */}
      <div className="eteform-dl-step-content" style={{ display: step === 3 && isForeign && embassy ? "block" : "none" }}>
        {embassy ? (
          <>
            <h2 className="eteform-dl-step-title">
              {isEn ? "Document type & service" : "نوع الوثيقة والخدمة"}
            </h2>
            <p className="eteform-dl-step-lead">
              {isEn ? `For ${embassy.name.en}:` : `لـ ${embassy.name.ar}:`}
            </p>

            <div className="eteform-dl-doc-grid" style={{ marginBottom: "1.5rem" }}>
              {documentTypes.filter((d) => d.origin === "foreign").map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setSelectedDocument(doc.id)}
                  className={`eteform-dl-doc-card ${selectedDocument === doc.id ? "selected" : ""}`}
                >
                  <span className="eteform-dl-doc-label">{t(doc.label)}</span>
                </button>
              ))}
            </div>

            {selectedDocument && (
              <>
                <div className="eteform-dl-service-grid">
                  {EMBASSY_SERVICE_OPTIONS.filter((s) => s.id !== "embassy").map((svc) => {
                    const price = getPriceFor(embassy, svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setSelectedService(svc.id)}
                        className={`eteform-dl-service-card ${selectedService === svc.id ? "selected" : ""}`}
                      >
                        <span className="eteform-dl-service-label">{t(svc.label)}</span>
                        <span className="eteform-dl-service-price">£{price}</span>
                        <span className="eteform-dl-service-time">{t(svc.processing)}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setSelectedService("embassy")}
                    className={`eteform-dl-service-card ${selectedService === "embassy" ? "selected" : ""}`}
                  >
                    <span className="eteform-dl-service-label">
                      {isEn ? "Full: Apostille + Embassy" : "شامل: أبوستيل + السفارة"}
                    </span>
                    <span className="eteform-dl-service-price">£{embassy.embassyAttestation ?? 0}</span>
                    <span className="eteform-dl-service-time">{t(embassy.processingEmbassy)}</span>
                  </button>
                </div>

                <div className="eteform-dl-info-box">
                  <h3>{isEn ? "Requirements" : "المتطلبات"}</h3>
                  <ul>
                    {(isEn ? embassy.requiredDocuments.en : embassy.requiredDocuments.ar).map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                  {embassy.solicitorRequired && (
                    <p className="eteform-dl-solicitor-note">
                      {isEn
                        ? "Solicitor certification is required for this embassy"
                        : "تصديق Solicitor مطلوب لهذه السفارة"}
                    </p>
                  )}
                  <p className="eteform-dl-notes">{t(embassy.notes)}</p>
                </div>
              </>
            )}
          </>
        ) : null}
      </div>

      {/* ── Step 4: Personal details ──────────────────── */}
      <div className="eteform-dl-step-content" style={{ display: step === 4 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Your personal details" : "بياناتك الشخصية"}
        </h2>
        <div className="eteform-dl-form-grid">
          <div className="eteform-dl-field">
            <label>{isEn ? "First name" : "الاسم الأول"}</label>
            <input type="text" value={personalData.firstName} onChange={(e) => setPersonalData({ ...personalData, firstName: e.target.value })} placeholder={isEn ? "Ahmed" : "أحمد"} />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Last name" : "اسم العائلة"}</label>
            <input type="text" value={personalData.lastName} onChange={(e) => setPersonalData({ ...personalData, lastName: e.target.value })} placeholder={isEn ? "Al-Rashid" : "الراشد"} />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Email" : "البريد الإلكتروني"}</label>
            <input
              type="email"
              value={personalData.email}
              onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
              readOnly={isLocked}
              placeholder="email@example.com"
            />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Phone number" : "رقم الهاتف"}</label>
            <input type="tel" value={personalData.phone} onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })} placeholder="+44 7XXX XXX XXX" />
          </div>
          <div className="eteform-dl-field">
            <label>{isEn ? "Nationality" : "الجنسية"}</label>
            <input type="text" value={personalData.nationality} onChange={(e) => setPersonalData({ ...personalData, nationality: e.target.value })} placeholder={isEn ? "Jordanian" : "أردني"} />
          </div>
        </div>
        {!isLocked ? (
          <p className="eteform-dl-notes">
            {isEn
              ? "No password needed now — pay first, then we'll email you a link to set up your account and track this order."
              : "مفيش حاجة تسجّلها دلوقتي — ادفع الأول، وهنبعتلك إيميل تعيّن بيه كلمة مرور لحسابك وتتابع طلبك."}
          </p>
        ) : null}
      </div>

      {/* ── Step 5: Delivery ──────────────────────────── */}
      <div className="eteform-dl-step-content" style={{ display: step === 5 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "How would you like to receive your documents?" : "كيف تريد استلام وثائقك؟"}
        </h2>
        <div className="eteform-dl-delivery-grid">
          {deliveryOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDeliveryMethod(opt.id)}
              className={`eteform-dl-delivery-card ${deliveryMethod === opt.id ? "selected" : ""}`}
            >
              <span className="eteform-dl-delivery-label">{t(opt.label)}</span>
              <span className="eteform-dl-delivery-price">
                {opt.price === 0 ? (isEn ? "Free" : "مجاني") : `+£${opt.price}`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Step 6: Upload, review & submit ───────────── */}
      <div className="eteform-dl-step-content" style={{ display: step === 6 ? "block" : "none" }}>
        <h2 className="eteform-dl-step-title">
          {isEn ? "Upload your document" : "ارفع الوثيقة"}
        </h2>
        <div className="eteform-dl-upload">
          <div className="eteform-dl-dropzone">
            <input
              type="file"
              name="document"
              accept=".pdf,.jpg,.jpeg,.png"
              required
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
              style={{ display: "block", margin: "0 auto" }}
            />
            <p className="muted">
              {fileName
                ? fileName
                : isEn
                  ? "JPG, PNG, or PDF — max 10MB"
                  : "JPG، PNG، أو PDF — الحد الأقصى 10 ميجا"}
            </p>
          </div>
        </div>

        <h2 className="eteform-dl-step-title">
          {isEn ? "Review your order" : "راجع طلبك"}
        </h2>
        <div className="eteform-dl-review">
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Document origin" : "مصدر الوثيقة"}</h3>
            <p>{isUK ? (isEn ? "UK Document" : "وثيقة بريطانية") : (isEn ? "Foreign Document" : "وثيقة أجنبية")}</p>
          </div>
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Document type" : "نوع الوثيقة"}</h3>
            <p>{documentTypes.find((d) => d.id === selectedDocument) ? t(documentTypes.find((d) => d.id === selectedDocument)!.label) : ""}</p>
          </div>
          {embassy && (
            <div className="eteform-dl-review-section">
              <h3>{isEn ? "Embassy" : "السفارة"}</h3>
              <p>{t(embassy.name)}</p>
              <p className="muted">{embassy.embassyAddress[locale]}</p>
            </div>
          )}
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Service" : "الخدمة"}</h3>
            <p>
              {isUK && !selectedEmbassy
                ? UK_APOSTILLE_SERVICES.find((s) => s.id === selectedService)
                  ? t(UK_APOSTILLE_SERVICES.find((s) => s.id === selectedService)!.label)
                  : ""
                : EMBASSY_SERVICE_OPTIONS.find((s) => s.id === selectedService)
                  ? t(EMBASSY_SERVICE_OPTIONS.find((s) => s.id === selectedService)!.label)
                  : ""}
              {express ? (isEn ? " (Express)" : " (مستعجل)") : ""}
            </p>
          </div>
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Personal details" : "البيانات الشخصية"}</h3>
            <p>{fullName}</p>
            <p className="muted">{personalData.email}</p>
            <p className="muted">{personalData.phone}</p>
          </div>
          <div className="eteform-dl-review-section">
            <h3>{isEn ? "Delivery" : "طريقة الإرسال"}</h3>
            <p>{deliveryOptions.find((d) => d.id === deliveryMethod) ? t(deliveryOptions.find((d) => d.id === deliveryMethod)!.label) : ""}</p>
          </div>
          <div className="eteform-dl-review-total">
            <span>{isEn ? "Total" : "المجموع"}</span>
            <strong>£{finalTotal}</strong>
          </div>
        </div>

        <div className="eteform-dl-terms">
          <label>
            <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} />
            {isEn ? "I agree to the terms of service and privacy policy" : "أوافق على شروط الخدمة وسياسة الخصوصية"}
          </label>
        </div>

        <p className="eteform-dl-notes">
          {isEn
            ? "Next: you'll be taken to a secure invoice page to pay by card (Stripe) or PayPal."
            : "الخطوة التالية: هتنتقل لصفحة فاتورة آمنة عشان تدفع بالبطاقة (Stripe) أو PayPal."}
        </p>

        {/* Real name/phone inputs submitted with the form (kept off earlier
            steps visually but present here so FormData always has the
            latest values regardless of navigation order). */}
        <input type="hidden" name="clientName" value={fullName} />
        <input type="hidden" name="clientEmail" value={personalData.email} />
        <input type="hidden" name="clientPhone" value={personalData.phone} />
      </div>

      {/* Navigation */}
      <div className="eteform-dl-nav">
        {step > 1 && (
          <button type="button" className="eteform-dl-back-btn" onClick={back}>
            {isEn ? "Back" : "رجوع"}
          </button>
        )}
        <div className="eteform-dl-nav-spacer" />
        {step < TOTAL_STEPS ? (
          <button type="button" className="eteform-dl-next-btn" disabled={!canAdvance(step)} onClick={next}>
            {isEn ? "Continue" : "التالي"}
          </button>
        ) : (
          <button type="submit" className="eteform-dl-submit-btn" disabled={!canAdvance(TOTAL_STEPS)}>
            {isEn ? `Confirm order — £${finalTotal}` : `تأكيد الطلب — £${finalTotal}`}
          </button>
        )}
      </div>
    </form>
  );
}

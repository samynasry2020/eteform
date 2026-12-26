/**
 * White-label identity verification landing page.
 *
 * The client visits eteform.com/verify/persona/inq_XXX, we render an Eteform-
 * branded shell with the Persona embedded flow inside. The URL bar stays on
 * eteform.com — Persona only appears as the flow's provider footer (starter
 * plan limitation; enterprise plans allow full removal).
 *
 * The inquiry is looked up by id server-side to confirm it exists before we
 * hand off to the client-side SDK. Session token from ?s= is passed only when
 * the inquiry has already been started (needed to resume).
 */

import { notFound } from "next/navigation";
import { getInquiry, getPersonaConfig } from "@/server/services/persona";
import { PersonaEmbeddedClient } from "./persona-embedded-client";

type PageProps = {
  params: Promise<{ inquiryId: string }>;
  searchParams: Promise<{ s?: string }>;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Identity Verification — Eteform",
  description:
    "Secure identity verification for your UK company incorporation.",
  robots: { index: false, follow: false },
};

export default async function PersonaVerifyPage({
  params,
  searchParams,
}: PageProps) {
  const { inquiryId } = await params;
  const { s: sessionToken } = await searchParams;

  if (!inquiryId.startsWith("inq_")) notFound();

  const cfg = await getPersonaConfig();
  if (!cfg.configured) {
    return (
      <VerifyShell>
        <ErrorState
          title="Identity verification not configured"
          message="This link cannot be opened right now. Please contact our team."
        />
      </VerifyShell>
    );
  }

  let inquiryStatus = "unknown";
  let continueHref = "/dashboard";
  try {
    const inquiry = await getInquiry(inquiryId);
    inquiryStatus = inquiry.status;
    const match = /^order:([^:]+):dir:\d+$/.exec(inquiry.referenceId || "");
    if (match) continueHref = `/dashboard/orders/${match[1]}/identity`;
  } catch {
    return (
      <VerifyShell>
        <ErrorState
          title="This verification link is invalid or has expired"
          message="Please request a fresh link from your Eteform account manager."
        />
      </VerifyShell>
    );
  }

  const alreadyDone =
    inquiryStatus === "completed" ||
    inquiryStatus === "approved" ||
    inquiryStatus === "declined" ||
    inquiryStatus === "needs_review";

  return (
    <VerifyShell>
      {alreadyDone ? (
        <DoneState status={inquiryStatus} continueHref={continueHref} />
      ) : (
        <PersonaEmbeddedClient
          inquiryId={inquiryId}
          sessionToken={sessionToken || null}
          environmentId={cfg.environmentId || null}
          environment={cfg.environment}
        />
      )}
    </VerifyShell>
  );
}

function VerifyShell({ children }: { children: React.ReactNode }) {
  return (
    <main
      dir="ltr"
      className="min-h-screen bg-[var(--bg-dark)] px-4 py-8 text-[var(--text-primary)]"
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <header className="flex items-center justify-between">
          <a
            href="https://eteform.com"
            className="text-xl font-bold tracking-tight text-[var(--primary)]"
          >
            Eteform
          </a>
          <span className="text-xs text-[var(--text-muted)]">
            Secure identity verification
          </span>
        </header>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-2xl">
          <h1 className="text-2xl font-bold">Verify your identity</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            To complete your UK company registration under the new Companies
            House rules (ECCTA 2023), we need to confirm your identity. This
            takes about three minutes and you can do it from your phone.
          </p>

          <ol className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
            <li>1. A photo of a valid passport or national ID.</li>
            <li>2. A short selfie (liveness check).</li>
            <li>3. That&apos;s it — we handle the rest with Companies House.</li>
          </ol>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-2xl">
          {children}
        </section>

        <footer className="pb-4 text-center text-xs text-[var(--text-muted)]">
          Your documents are transmitted encrypted and used only to satisfy the
          Authorised Corporate Service Provider (ACSP) requirements at
          Companies House. Questions?{" "}
          <a
            href="mailto:start@eteform.com"
            className="text-[var(--primary)] hover:underline"
          >
            start@eteform.com
          </a>
        </footer>
      </div>
    </main>
  );
}

function ErrorState({ title, message }: { title: string; message: string }) {
  return (
    <div className="py-8 text-center">
      <h2 className="text-lg font-bold text-[var(--danger)]">{title}</h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{message}</p>
    </div>
  );
}

function DoneState({
  status,
  continueHref,
}: {
  status: string;
  continueHref: string;
}) {
  const isApproved = status === "approved" || status === "completed";
  return (
    <div className="py-8 text-center">
      <h2
        className={
          "text-lg font-bold " +
          (isApproved ? "text-[var(--success)]" : "text-[var(--warning)]")
        }
      >
        {isApproved
          ? "Thank you — your verification is complete."
          : status === "declined"
            ? "Verification was declined."
            : "Verification is being reviewed."}
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        {isApproved
          ? "We will proceed with your Companies House filing shortly."
          : "Our team will be in touch shortly to help you complete the next step."}
      </p>
      <p className="mt-4">
        <a href={continueHref} className="text-[var(--primary)] underline">
          Continue
        </a>
      </p>
    </div>
  );
}

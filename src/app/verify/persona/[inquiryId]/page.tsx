/**
 * White-label identity verification landing page.
 *
 * The client visits eteform.com/verify/persona/inq_XXX. The session token is
 * created on the server and passed to the embedded flow. It is not read from
 * the query string and it is not written into emailed links.
 */

import { headers } from "next/headers";
import { notFound } from "next/navigation";
import {
  getInquiry,
  getPersonaConfig,
  resumeInquirySession,
} from "@/server/services/persona";
import { PersonaEmbeddedClient } from "./persona-embedded-client";

type PageProps = {
  params: Promise<{ inquiryId: string }>;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Identity Verification — Eteform",
  description:
    "Secure identity verification for your UK company incorporation.",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_LOOKUPS = 20;
const lookups = new Map<string, { count: number; resetAt: number }>();

function allowLookup(ip: string): boolean {
  const now = Date.now();
  const current = lookups.get(ip);
  if (!current || current.resetAt <= now) {
    lookups.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_LOOKUPS) return false;
  current.count += 1;
  return true;
}

export default async function PersonaVerifyPage({ params }: PageProps) {
  const { inquiryId } = await params;

  if (!/^inq_[A-Za-z0-9]+$/.test(inquiryId)) notFound();

  const headerStore = await headers();
  const ip =
    headerStore.get("cf-connecting-ip") ||
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (!allowLookup(ip)) {
    return (
      <VerifyShell>
        <ErrorState
          title="Too many verification attempts"
          message="Please wait a few minutes and open the link again."
        />
      </VerifyShell>
    );
  }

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
  try {
    const inquiry = await getInquiry(inquiryId);
    inquiryStatus = inquiry.status;
  } catch {
    return (
      <VerifyShell>
        <ErrorState
          title="This verification link is invalid or has expired"
          message="Please request a fresh link from your Eteform account."
        />
      </VerifyShell>
    );
  }

  const alreadyDone =
    inquiryStatus === "completed" ||
    inquiryStatus === "approved" ||
    inquiryStatus === "declined" ||
    inquiryStatus === "needs_review";

  const sessionToken = alreadyDone ? null : await resumeInquirySession(inquiryId);

  return (
    <VerifyShell>
      {alreadyDone ? (
        <DoneState />
      ) : (
        <PersonaEmbeddedClient
          inquiryId={inquiryId}
          sessionToken={sessionToken}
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

function DoneState() {
  return (
    <div className="py-8 text-center">
      <h2 className="text-lg font-bold text-[var(--success)]">
        Thank you — this verification step is finished.
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        If another person on the order still needs to verify, open the order
        from your Eteform account.
      </p>
      <p className="mt-4">
        <a href="/dashboard" className="text-[var(--primary)] underline">
          Continue
        </a>
      </p>
    </div>
  );
}

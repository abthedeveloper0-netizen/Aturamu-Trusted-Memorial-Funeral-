"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Phone } from "lucide-react";
import { formatPhoneHref, siteConfig } from "@/config/site";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[65vh] items-center bg-[var(--color-espresso-950)] py-20 text-[var(--color-ink-on-dark)]">
      <div className="editorial-container max-w-[60ch]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-gold)]">
          Unexpected Error
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1]">
          Something interrupted this page.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
          Please try again. If you need immediate assistance, call our 24/7
          dispatch desk directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[var(--color-parchment-100)] px-5 text-sm font-semibold text-[var(--color-espresso-950)] hover:bg-[var(--color-parchment-200)]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <a
            href={formatPhoneHref(siteConfig.dispatchPhone)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[var(--color-accent-gold)] px-5 text-sm font-semibold text-[var(--color-ink-on-dark)] hover:bg-[var(--color-espresso-900)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call 24/7 Dispatch</span>
          </a>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center px-3 text-sm font-semibold text-[var(--color-accent-gold)] underline underline-offset-4"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { formatPhoneHref, siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-[var(--color-espresso-950)] py-20 text-[var(--color-ink-on-dark)]">
      <div className="editorial-container max-w-[60ch]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-gold)]">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
          The notice, route guide, or link may have moved. Return home to
          browse services or call our 24/7 dispatch line directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[var(--color-parchment-100)] px-5 text-sm font-semibold text-[var(--color-espresso-950)] hover:bg-[var(--color-parchment-200)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <a
            href={formatPhoneHref(siteConfig.dispatchPhone)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-[var(--color-accent-gold)] px-5 text-sm font-semibold text-[var(--color-ink-on-dark)] hover:bg-[var(--color-espresso-900)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call 24/7 Dispatch</span>
          </a>
        </div>
      </div>
    </section>
  );
}

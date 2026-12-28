import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnnouncementCardGenerator } from "@/components/AnnouncementCardGenerator";
import { TributeHubClient } from "@/components/TributeHubClient";
import type { ObituaryNotice } from "@/data/tributes";

export function TributeHubSection({ items }: { items: ObituaryNotice[] }) {
  const firstNotice = items[0];

  return (
    <section
      id="tributes"
      aria-labelledby="tributes-heading"
      className="surface-light border-b border-[var(--border-light)] bg-[var(--color-parchment-100)] py-16 text-[var(--color-ink-on-light)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[64ch]">
            <h2
              id="tributes-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
            >
              Digital Programme & Tribute Hub
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-light-muted)]">
              Give relatives at home and across the diaspora a single calm link
              for service schedules, categorized tributes, livestream access,
              and crisp announcement cards ready for WhatsApp groups.
            </p>
          </div>
          <Link
            href="/tributes"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-sm border border-[var(--color-accent-bronze)] px-4 text-sm font-semibold text-[var(--color-ink-on-light)] hover:bg-[#EDE5D8]"
          >
            <span>Browse Full Hub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8">
          <TributeHubClient items={items} />
        </div>

        <div className="mt-12">
          <AnnouncementCardGenerator
            defaults={
              firstNotice
                ? {
                    style: firstNotice.faithTradition,
                    honoreeName: firstNotice.fullName,
                    lifeSpan: firstNotice.lifeSpan,
                    serviceDateLabel: firstNotice.serviceDateLabel,
                    venueSummary: firstNotice.venueSummary,
                    dressCodeNote: firstNotice.dressCodeNote ?? "",
                    rsvpContact:
                      firstNotice.rsvpContactLabel ??
                      "RSVP via Family WhatsApp Coordinator",
                  }
                : undefined
            }
          />
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { AnnouncementCardGenerator } from "@/components/AnnouncementCardGenerator";
import { TributeHubClient } from "@/components/TributeHubClient";
import { sampleObituaries } from "@/data/tributes";

export const metadata: Metadata = {
  title: "Digital Programme & Tribute Hub",
  description:
    "Search obituary notices, view orders of service, read categorized tributes, and generate shareable WhatsApp announcement cards.",
};

export default function TributesPage() {
  return (
    <section className="surface-light bg-[var(--color-parchment-100)] py-12 text-[var(--color-ink-on-light)] sm:py-16">
      <div className="editorial-container">
        <header className="max-w-[68ch] border-b border-[var(--border-light)] pb-8">
          <h1 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.08]">
            Digital Programme & Tribute Hub
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-light-muted)]">
            Search published family service notices, review multi-day orders of
            service, share tributes via WhatsApp, or generate a ready-to-share
            WhatsApp announcement card directly inside your browser.
          </p>
        </header>

        <div className="mt-8">
          <TributeHubClient items={sampleObituaries} />
        </div>

        <div className="mt-14">
          <AnnouncementCardGenerator />
        </div>
      </div>
    </section>
  );
}

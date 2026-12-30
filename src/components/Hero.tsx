import Link from "next/link";
import {
  CalendarClock,
  CarFront,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { heroGallery } from "@/data/gallery";
import {
  formatPhoneDisplay,
  formatPhoneHref,
  siteConfig,
} from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const pillars = [
  {
    title: "Undertaking & Care",
    body: "Embalming, cold storage, dressing, viewing preparation, and licensing support.",
  },
  {
    title: "Hearse & Repatriation",
    body: "Dedicated ceremonial hearses, executive escorts, and interstate highway repatriation across Nigeria.",
  },
  {
    title: "Funeral Services",
    body: "Multi-day Christian rites, traditional ceremonies, rapid-release Islamic support, and digital programmes.",
  },
];

export function Hero() {
  const emergencyWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `URGENT DISPATCH — Hello ${siteConfig.businessName}, we need immediate body pickup or hearse dispatch assistance.`
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[var(--color-ink-on-dark)]"
            >
              Calm, dignified care when every hour matters.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-on-dark-muted)] sm:text-lg">
              {siteConfig.businessName} serves families across immediate 24/7
              emergency dispatch, compliant mortuary undertaking, interstate
              repatriation, and multi-day funeral arrangements — with every
              quote and payment confirmed directly on WhatsApp.
            </p>

            {/* Primary Dual CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={formatPhoneHref(siteConfig.dispatchPhone)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[var(--color-parchment-100)] px-6 text-sm font-semibold text-[var(--color-espresso-950)] transition-colors hover:bg-[var(--color-parchment-200)] sm:text-base"
              >
                <span
                  className="dispatch-dot h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-urgent-light)]"
                  aria-hidden="true"
                />
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call 24/7 Dispatch</span>
              </a>

              <a
                href="#packages"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[var(--color-accent-gold)] bg-transparent px-6 text-sm font-semibold text-[var(--color-ink-on-dark)] transition-colors hover:bg-[var(--color-espresso-900)] sm:text-base"
              >
                <span>View Funeral Packages</span>
              </a>
            </div>

            {/* Pinned Direct Contact & Location Strip */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[var(--border-dark-subtle)] pt-5 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[var(--color-ink-on-dark-muted)]">
                    24/7 Emergency & Dispatch Line
                  </p>
                  <a
                    href={formatPhoneHref(siteConfig.dispatchPhone)}
                    className="tabular-nums font-semibold text-[var(--color-ink-on-dark)] hover:text-[var(--color-accent-gold)]"
                  >
                    {formatPhoneDisplay(siteConfig.dispatchPhone)}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[var(--color-ink-on-dark-muted)]">
                    Office & Mortuary Location
                  </p>
                  <p className="font-medium text-[var(--color-ink-on-dark)]">
                    {siteConfig.officeAddress}
                  </p>
                </div>
              </div>
            </div>

            {/* Three Core Pillars */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border-dark)] pt-6 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title}>
                  <dt className="font-serif text-lg font-semibold text-[var(--color-accent-gold)]">
                    {pillar.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                    {pillar.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Dual-Speed Operational Ledger + Media Slot */}
          <div className="space-y-6 lg:col-span-5">
            <div className="card-dark rounded-sm p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-dark-subtle)] pb-4">
                <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-on-dark)]">
                  Dual-Speed Care Desk
                </h2>
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
              </div>

              {/* Speed 1: Immediate Emergency */}
              <div className="border-b border-[var(--border-dark-subtle)] py-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink-on-dark)]">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-urgent-dark)]"
                    aria-hidden="true"
                  />
                  <CarFront
                    className="h-4 w-4 text-[var(--color-accent-gold)]"
                    aria-hidden="true"
                  />
                  <span>Immediate / Emergency Need</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                  24/7 urgent residence or hospital body pickup, cold-storage
                  admission, and rapid-release hearse coordination.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href="#inquiry"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[var(--border-dark)] px-3.5 text-xs font-semibold text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)]"
                  >
                    Open Dispatch Form
                  </a>
                  <a
                    href={emergencyWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm bg-[var(--color-whatsapp)] px-3.5 text-xs font-semibold text-[var(--color-parchment-100)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Now</span>
                  </a>
                </div>
              </div>

              {/* Speed 2: Planned Arrangements */}
              <div className="pt-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-ink-on-dark)]">
                  <CalendarClock
                    className="h-4 w-4 text-[var(--color-accent-gold)]"
                    aria-hidden="true"
                  />
                  <span>Planned Funeral & Repatriation</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                  Multi-day Christian and traditional ceremonies, interstate
                  transit corridors, diaspora funding coordination, and
                  shareable digital programmes.
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
                  <Link
                    href="/#packages"
                    className="inline-flex min-h-[44px] items-center text-[var(--color-accent-gold)] underline decoration-[var(--color-accent-gold)]/50 underline-offset-4 hover:decoration-[var(--color-accent-gold)]"
                  >
                    Compare Package Tiers
                  </Link>
                  <Link
                    href="/tributes"
                    className="inline-flex min-h-[44px] items-center text-[var(--color-ink-on-dark)] underline decoration-[var(--border-dark)] underline-offset-4 hover:text-[var(--color-accent-gold)]"
                  >
                    Tribute Hub & Card Maker
                  </Link>
                </div>
              </div>
            </div>

            <HeroCarousel
              images={heroGallery}
              caption="No online card payments or checkout — quotes, deposits, and confirmations are handled strictly via WhatsApp."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

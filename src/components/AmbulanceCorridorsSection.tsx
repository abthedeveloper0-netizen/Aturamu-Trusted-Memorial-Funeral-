import {
  FileCheck2,
  MapPin,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { EditorialCollage } from "@/components/EditorialCollage";
import { MediaCarousel } from "@/components/MediaCarousel";
import {
  ceremonialVehicleGallery,
  interstateGallery,
  showroomCollageGallery,
} from "@/data/gallery";
import { siteConfig } from "@/config/site";
import { fleetPillars } from "@/data/fleet";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function AmbulanceCorridorsSection() {
  const hearseItems = fleetPillars.filter(
    (item) => item.category === "hearse_transit"
  );

  const transitWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.businessName}, I would like to inquire about local, interstate, or repatriation transit services.`
  );

  return (
    <section
      id="dispatch"
      aria-labelledby="dispatch-heading"
      className="surface-light border-b border-[var(--border-light)] bg-[var(--color-parchment-100)] py-16 text-[var(--color-ink-on-light)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="max-w-[66ch]">
          <h2
            id="dispatch-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
          >
            Hearse Fleet & Interstate Repatriation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-light-muted)]">
            Purpose-built ceremonial hearses and long-distance transit units
            maintained solely to convey loved ones with dignity across local
            processions and interstate journeys with full transit
            documentation.
          </p>
        </div>

        {/* Hearse Fleet & Repatriation Units */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {hearseItems.map((item, idx) => (
            <article
              key={item.id}
              className="card-light flex flex-col justify-between rounded-sm p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] pb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-accent-bronze)]">
                    {item.categoryLabel}
                  </span>
                  {idx === 0 ? (
                    <ShieldAlert
                      className="h-5 w-5 text-[var(--color-accent-bronze)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileCheck2
                      className="h-5 w-5 text-[var(--color-accent-bronze)]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A059]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <MediaCarousel
                  images={
                    idx === 0 ? ceremonialVehicleGallery : interstateGallery
                  }
                  label={
                    idx === 0
                      ? "Ceremonial hearse showcase"
                      : "Interstate repatriation transit fleet"
                  }
                  tone="light"
                  aspectClass="aspect-[4/3]"
                  caption={item.complianceNote}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Transit Services Highlight */}
        <div className="card-light mt-12 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-sm p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-bronze)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Transit Services Available</span>
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
              Local, Interstate & Repatriation Transfers
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)] sm:text-base">
              Whether you need a same-day transfer within Ekiti State, a
              long-distance interstate journey to another state in Nigeria, or
              repatriation coordination for loved ones returning home, our
              transit team handles vehicle staging, permit paperwork, and
              regular WhatsApp updates from departure to arrival.
            </p>
            <a
              href={transitWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-5 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask About Transit on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-sm border border-[var(--border-light-gold)] bg-[var(--color-espresso-950)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/optimized/interstate-02.webp"
                alt="Long-distance ceremonial transit hearse prepared for interstate highway travel"
                width={1016}
                height={729}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <figcaption className="border-t border-[var(--border-light)] bg-[var(--color-parchment-100)] px-3.5 py-2 text-xs text-[var(--color-ink-on-light-muted)]">
                Interstate transit unit ready for local and cross-state
                repatriation from Ekiti State.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Fleet Setup, Showroom & Protocol Gallery */}
        <div className="mt-16 border-t border-[var(--border-light)] pt-12">
          <div className="max-w-[62ch]">
            <h3 className="font-serif text-3xl font-semibold">
              Showroom, Ceremonial Procession & Protocol Team
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
              Select any photograph to open the full-resolution viewer. Mixed
              aspect ratios are framed respectfully without cropping faces or
              hardware. No graphic imagery is ever displayed.
            </p>
          </div>

          <div className="mt-8">
            <EditorialCollage images={showroomCollageGallery} />
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  Ambulance,
  ArrowUpRight,
  FileCheck2,
  Globe2,
  MapPin,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import { EditorialCollage } from "@/components/EditorialCollage";
import { MediaCarousel } from "@/components/MediaCarousel";
import {
  ambulanceGallery,
  interstateGallery,
  showroomCollageGallery,
} from "@/data/gallery";
import { siteConfig } from "@/config/site";
import { getActiveCorridors } from "@/data/corridors";
import { fleetPillars } from "@/data/fleet";
import { buildCorridorInquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function AmbulanceCorridorsSection() {
  const corridors = getActiveCorridors();

  const medicalItems = fleetPillars.filter(
    (item) => item.category === "medical_ambulance"
  );
  const hearseItems = fleetPillars.filter(
    (item) => item.category === "hearse_transit"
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
            Ambulance Dispatch, Hearse Fleet & Repatriation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-light-muted)]">
            Nigerian public-health rules strictly separate emergency medical
            ambulances from funeral hearses. Our fleet mirrors that boundary:
            medical response vehicles serve living patients exclusively, while
            purpose-built hearses and long-distance transit units convey loved
            ones with dignity and full transit documentation.
          </p>
        </div>

        {/* Compliance Split: Medical Ambulance vs. Hearse Fleet */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {medicalItems.map((item) => (
            <article
              key={item.id}
              className="card-light flex flex-col justify-between rounded-sm p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] pb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-urgent-light)]">
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--color-urgent-light)]"
                      aria-hidden="true"
                    />
                    {item.categoryLabel}
                  </span>
                  <Ambulance
                    className="h-5 w-5 text-[var(--color-accent-bronze)]"
                    aria-hidden="true"
                  />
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
                  images={ambulanceGallery}
                  label="Emergency and ceremonial transfer vehicles"
                  tone="light"
                  aspectClass="aspect-[4/3]"
                  caption={item.complianceNote}
                />
              </div>
            </article>
          ))}

          {hearseItems.slice(0, 1).map((item) => (
            <article
              key={item.id}
              className="card-light flex flex-col justify-between rounded-sm p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-light)] pb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-accent-bronze)]">
                    {item.categoryLabel}
                  </span>
                  <ShieldAlert
                    className="h-5 w-5 text-[var(--color-accent-bronze)]"
                    aria-hidden="true"
                  />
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
                  images={interstateGallery.slice(0, 3)}
                  label="Ceremonial hearse showcase"
                  tone="light"
                  aspectClass="aspect-[4/3]"
                  caption={item.complianceNote}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Repatriation Transit Unit Highlight */}
        {hearseItems.slice(1).map((item) => (
          <div
            key={item.id}
            className="card-light mt-6 grid grid-cols-1 items-center gap-6 rounded-sm p-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[var(--color-accent-bronze)]">
                {item.categoryLabel}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
                {item.summary}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <FileCheck2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-bronze)]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <MediaCarousel
                images={interstateGallery}
                label="Interstate repatriation transit fleet"
                tone="light"
                aspectClass="aspect-[4/3]"
                caption={item.complianceNote}
              />
            </div>
          </div>
        ))}

        {/* Structured Interstate & International Corridors */}
        <div className="mt-16 border-t border-[var(--border-light)] pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[62ch]">
              <h3 className="font-serif text-3xl font-semibold">
                Repatriation & Transit Corridors
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
                Each corridor has a dedicated checklist page outlining
                required documentation, transit windows, and WhatsApp dispatch
                coordination from Ekiti State.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {corridors.map((route) => {
              const waUrl = buildWhatsAppUrl(
                siteConfig.whatsappNumber,
                buildCorridorInquiryMessage({
                  businessName: siteConfig.businessName,
                  corridorName: route.name,
                  serviceType:
                    route.regionType === "international"
                      ? "International Repatriation & Clearance"
                      : route.regionType === "local"
                        ? "Local Ambulance or Hearse Transfer"
                        : "Interstate Hearse & Repatriation",
                })
              );

              return (
                <article
                  key={route.slug}
                  className="card-light lift-subtle flex flex-col justify-between rounded-sm p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--color-accent-bronze)]">
                      <span className="inline-flex items-center gap-1.5">
                        {route.regionType === "international" ? (
                          <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {route.shortLabel}
                      </span>
                      <span className="rounded-sm border border-[var(--border-light-gold)] px-2 py-0.5 text-[11px] font-medium">
                        Template Route
                      </span>
                    </div>

                    <h4 className="mt-3 font-serif text-2xl font-semibold leading-snug">
                      <Link
                        href={`/corridors/${route.slug}`}
                        className="hover:text-[var(--color-accent-bronze)]"
                      >
                        {route.name}
                      </Link>
                    </h4>

                    <p className="mt-2 text-xs font-medium text-[var(--color-ink-on-light-muted)]">
                      {route.destinationSummary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-light)]">
                      {route.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-light)] pt-4">
                    <Link
                      href={`/corridors/${route.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[var(--color-ink-on-light)] underline decoration-[#C5A059] underline-offset-4 hover:text-[var(--color-accent-bronze)]"
                    >
                      <span>Checklist & Guide</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[var(--color-whatsapp)] px-3 text-xs font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ask Desk</span>
                    </a>
                  </div>
                </article>
              );
            })}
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

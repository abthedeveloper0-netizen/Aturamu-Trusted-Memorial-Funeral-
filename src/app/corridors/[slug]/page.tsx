import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  FileText,
  Globe2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { formatPhoneHref, siteConfig } from "@/config/site";
import { allCorridors, getCorridorBySlug } from "@/data/corridors";
import { buildCorridorInquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateStaticParams() {
  return allCorridors.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const route = getCorridorBySlug(slug);
  if (!route) {
    return { title: "Corridor Not Found" };
  }
  return {
    title: `${route.name} — Repatriation & Transit Guide`,
    description: route.summary,
  };
}

export default async function CorridorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const route = getCorridorBySlug(slug);

  if (!route) {
    notFound();
  }

  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    buildCorridorInquiryMessage({
      businessName: siteConfig.businessName,
      corridorName: route.name,
      serviceType:
        route.regionType === "international"
          ? "International Repatriation & Airport Clearance"
          : route.regionType === "local"
            ? "Local Ambulance or Hearse Dispatch"
            : "Interstate Hearse & Repatriation",
    })
  );

  return (
    <article className="surface-light bg-[var(--color-parchment-100)] py-12 text-[var(--color-ink-on-light)] sm:py-16">
      <div className="editorial-container">
        <Link
          href="/#dispatch"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-accent-bronze)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Fleet & Corridors</span>
        </Link>

        <header className="mt-6 max-w-[72ch] border-b border-[var(--border-light)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[var(--color-accent-bronze)]">
            <span className="inline-flex items-center gap-1.5">
              {route.regionType === "international" ? (
                <Globe2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <MapPin className="h-4 w-4" aria-hidden="true" />
              )}
              {route.shortLabel} Corridor Guide
            </span>
            {route.isTemplateRoute ? (
              <span className="rounded-sm border border-[var(--border-light-gold)] px-2 py-0.5 text-[11px] font-medium">
                Template Route — Verify Coverage Before Launch
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.08]">
            {route.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-light-muted)]">
            {route.summary}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-sm border border-[var(--border-light)] bg-[#fbf7f1] p-4">
              <dt className="text-xs font-semibold text-[var(--color-accent-bronze)]">
                Origin / Gateway
              </dt>
              <dd className="mt-1 font-medium">{route.hubOrigin}</dd>
            </div>
            <div className="rounded-sm border border-[var(--border-light)] bg-[#fbf7f1] p-4">
              <dt className="text-xs font-semibold text-[var(--color-accent-bronze)]">
                Typical Planning Window
              </dt>
              <dd className="mt-1 font-medium">
                {route.typicalPlanningWindow}
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section>
              <h2 className="font-serif text-3xl font-semibold">
                Destinations & Service Scope
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
                {route.destinationSummary}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {route.serviceOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-bronze)]"
                      aria-hidden="true"
                    />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-light rounded-sm p-6">
              <div className="flex items-center gap-2.5">
                <FileText
                  className="h-5 w-5 text-[var(--color-accent-bronze)]"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-2xl font-semibold">
                  Required Transit Documentation
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                {route.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A059]"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-sm border border-[var(--border-light-gold)] bg-[#EDE5D8] p-4 text-xs leading-relaxed text-[var(--color-ink-on-light-muted)]">
                <div className="flex items-start gap-2">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-bronze)]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="text-[var(--color-ink-on-light)]">
                      Privacy Guardrail:
                    </strong>{" "}
                    Share document photos or copies strictly inside your private
                    WhatsApp chat with our dispatch desk — never upload IDs or
                    certificates to a public website form.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="card-dark rounded-sm p-6 text-[var(--color-ink-on-dark)]">
              <h2 className="font-serif text-2xl font-semibold">
                Confirm Route Availability
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                Quotes reflect current route distance, embalming readiness,
                escort options, and statutory permit fees — confirmed strictly
                via WhatsApp with zero online card checkout.
              </p>

              <div className="mt-5 space-y-2 border-t border-[var(--border-dark-subtle)] pt-4 text-xs text-[var(--color-ink-on-dark-muted)]">
                {route.operationalNotes.map((note) => (
                  <p key={note}>• {note}</p>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request Route Quote on WhatsApp</span>
                </a>
                <a
                  href={formatPhoneHref(siteConfig.dispatchPhone)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--color-parchment-100)] px-4 text-sm font-semibold text-[var(--color-espresso-950)] hover:bg-[var(--color-parchment-200)]"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--color-urgent-light)]"
                    aria-hidden="true"
                  />
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call 24/7 Dispatch</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

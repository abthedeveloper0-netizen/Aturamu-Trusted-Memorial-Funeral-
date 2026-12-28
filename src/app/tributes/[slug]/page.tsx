import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  MapPin,
  MessageCircle,
  Shirt,
  Video,
} from "lucide-react";
import { AnnouncementCardGenerator } from "@/components/AnnouncementCardGenerator";
import { TributeSubmitForm } from "@/components/TributeSubmitForm";
import { siteConfig } from "@/config/site";
import {
  faithTraditionLabels,
  relationshipCategoryLabels,
  sampleObituaries,
  type RelationshipCategory,
} from "@/data/tributes";
import {
  buildAnnouncementShareMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export function generateStaticParams() {
  return sampleObituaries.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = sampleObituaries.find((o) => o.slug === slug);
  if (!item) {
    return { title: "Service Notice Not Found" };
  }
  return {
    title: `${item.fullName} — Service Notice & Tributes`,
    description: `${item.honorific} (${item.lifeSpan}). ${item.serviceDateLabel} — ${item.venueSummary}.`,
  };
}

export default async function ObituaryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = sampleObituaries.find((o) => o.slug === slug);

  if (!item) {
    notFound();
  }

  const pageUrl = `${siteConfig.siteUrl.replace(/\/$/, "")}/tributes/${item.slug}`;
  const whatsappShareUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    buildAnnouncementShareMessage({
      businessName: siteConfig.businessName,
      honoreeName: item.fullName,
      lifeSpan: item.lifeSpan,
      serviceDateLabel: item.serviceDateLabel,
      venueSummary: item.venueSummary,
      pageUrl,
    })
  );

  const groupedTributes = (
    Object.keys(relationshipCategoryLabels) as RelationshipCategory[]
  )
    .map((category) => ({
      category,
      label: relationshipCategoryLabels[category],
      items: item.tributes.filter((t) => t.relationshipCategory === category),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="bg-[var(--color-parchment-100)]">
      {/* Light Header & Order of Service */}
      <article className="surface-light border-b border-[var(--border-light)] py-12 text-[var(--color-ink-on-light)] sm:py-16">
        <div className="editorial-container">
          <Link
            href="/tributes"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-accent-bronze)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Service Notices</span>
          </Link>

          <header className="mt-6 border-b border-[var(--border-light)] pb-8">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[var(--color-accent-bronze)]">
              <span>{faithTraditionLabels[item.faithTradition]}</span>
              {item.isSample ? (
                <span className="rounded-sm border border-[var(--border-light-gold)] px-2 py-0.5 text-[11px] font-medium">
                  Sample Demonstration Programme
                </span>
              ) : null}
            </div>

            <p className="mt-4 font-serif text-lg font-medium text-[var(--color-accent-bronze)]">
              {item.honorific}
            </p>
            <h1 className="mt-1 font-serif text-[clamp(2.35rem,5vw,4rem)] font-semibold leading-[1.06]">
              {item.fullName}
            </h1>
            <p className="mt-2 font-serif text-2xl font-medium tabular-nums text-[var(--color-ink-on-light-muted)]">
              {item.lifeSpan}
            </p>

            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-[var(--color-ink-on-light)]">
              {item.announcementSummary}
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div className="rounded-sm border border-[var(--border-light)] bg-[#fbf7f1] p-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-bronze)]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Schedule
                </dt>
                <dd className="mt-1 font-medium">{item.serviceDateLabel}</dd>
              </div>
              <div className="rounded-sm border border-[var(--border-light)] bg-[#fbf7f1] p-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-bronze)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Venues
                </dt>
                <dd className="mt-1 font-medium">{item.venueSummary}</dd>
              </div>
              {item.dressCodeNote ? (
                <div className="rounded-sm border border-[var(--border-light)] bg-[#fbf7f1] p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-bronze)]">
                    <Shirt className="h-3.5 w-3.5" aria-hidden="true" />
                    Attire / Aso-Ebi
                  </dt>
                  <dd className="mt-1 font-medium">{item.dressCodeNote}</dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Share Notice on WhatsApp</span>
              </a>
              {item.livestreamUrl ? (
                <a
                  href={item.livestreamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[var(--color-espresso-950)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-espresso-900)]"
                >
                  <Video className="h-4 w-4" aria-hidden="true" />
                  <span>Watch Livestream</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </header>

          {/* Order of Service */}
          <section className="mt-10" aria-labelledby="oos-heading">
            <h2
              id="oos-heading"
              className="font-serif text-3xl font-semibold"
            >
              Order of Service
            </h2>
            <ol className="mt-5 space-y-4">
              {item.orderOfService.map((entry, idx) => (
                <li
                  key={`${entry.stage}-${idx}`}
                  className="card-light rounded-sm p-5"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-serif text-xl font-semibold">
                      {entry.stage}
                    </h3>
                    <span className="text-xs font-semibold tabular-nums text-[var(--color-accent-bronze)]">
                      {entry.dateTime}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[var(--color-ink-on-light)]">
                    {entry.location}
                  </p>
                  {entry.notes ? (
                    <p className="mt-1.5 text-sm text-[var(--color-ink-on-light-muted)]">
                      {entry.notes}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>

          {/* Announcement Card Generator prefilled with this notice */}
          <section className="mt-14" aria-labelledby="card-gen-heading">
            <h2 id="card-gen-heading" className="sr-only">
              Downloadable WhatsApp Announcement Card
            </h2>
            <AnnouncementCardGenerator
              defaults={{
                style: item.faithTradition,
                honoreeName: item.fullName,
                lifeSpan: item.lifeSpan,
                serviceDateLabel: item.serviceDateLabel,
                venueSummary: item.venueSummary,
                dressCodeNote: item.dressCodeNote ?? "",
                rsvpContact: item.rsvpContactLabel ?? "",
                pageUrl,
              }}
            />
          </section>
        </div>
      </article>

      {/* Dark Categorized Tributes + Submission Form */}
      <section
        aria-labelledby="tributes-list-heading"
        className="border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] py-14 text-[var(--color-ink-on-dark)] sm:py-20"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <h2
                id="tributes-list-heading"
                className="font-serif text-3xl font-semibold sm:text-4xl"
              >
                Tributes & Reflections
              </h2>

              {groupedTributes.length === 0 ? (
                <div className="card-dark rounded-sm p-6 text-sm text-[var(--color-ink-on-dark-muted)]">
                  No approved tributes yet. Share a memory or prayer using the
                  form beside this panel.
                </div>
              ) : (
                groupedTributes.map((group) => (
                  <div key={group.category}>
                    <h3 className="border-b border-[var(--border-dark)] pb-2 font-serif text-2xl font-semibold text-[var(--color-accent-gold)]">
                      {group.label}
                    </h3>
                    <ul className="mt-4 space-y-4">
                      {group.items.map((tribute) => (
                        <li
                          key={tribute.id}
                          className="card-dark rounded-sm p-5"
                        >
                          <p className="text-sm leading-relaxed text-[var(--color-ink-on-dark)]">
                            &ldquo;{tribute.message}&rdquo;
                          </p>
                          <p className="mt-3 text-xs font-semibold text-[var(--color-accent-gold)]">
                            — {tribute.authorName}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="lg:col-span-5">
              <TributeSubmitForm honoreeName={item.fullName} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  formatPhoneDisplay,
  formatPhoneHref,
  siteConfig,
} from "@/config/site";
import { getActiveCorridors } from "@/data/corridors";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const corridors = getActiveCorridors();
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.businessName}, I would like to speak with your coordinator regarding arrangements.`
  );

  return (
    <footer className="no-print border-t border-[var(--border-dark)] bg-[var(--color-espresso-980)] text-[var(--color-ink-on-dark-muted)]">
      <div className="editorial-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Legal */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-[var(--color-ink-on-dark)]"
            >
              <BrandMark className="h-10 w-10 shrink-0" />
              <span className="font-serif text-xl font-semibold leading-tight">
                {siteConfig.businessName}
              </span>
            </Link>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed">
              {siteConfig.tagline}
            </p>
            <dl className="mt-5 space-y-1.5 border-t border-[var(--border-dark-subtle)] pt-4 text-xs">
              <div>
                <dt className="inline font-semibold text-[var(--color-ink-on-dark)]">
                  CAC / RC:{" "}
                </dt>
                <dd className="inline">{siteConfig.compliance.cacNumber}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[var(--color-ink-on-dark)]">
                  Mortuary License:{" "}
                </dt>
                <dd className="inline">
                  {siteConfig.compliance.mortuaryLicense}
                </dd>
              </div>
            </dl>
          </div>

          {/* Dispatch & Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-[var(--color-ink-on-dark)]">
              24/7 Dispatch Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <a
                    href={formatPhoneHref(siteConfig.dispatchPhone)}
                    className="block tabular-nums font-medium text-[var(--color-ink-on-dark)] hover:text-[var(--color-accent-gold)]"
                  >
                    {formatPhoneDisplay(siteConfig.dispatchPhone)}
                  </a>
                  {siteConfig.secondaryPhone &&
                  siteConfig.secondaryPhone !== siteConfig.dispatchPhone ? (
                    <a
                      href={formatPhoneHref(siteConfig.secondaryPhone)}
                      className="block tabular-nums text-xs hover:text-[var(--color-ink-on-dark)]"
                    >
                      {formatPhoneDisplay(siteConfig.secondaryPhone)}
                    </a>
                  ) : null}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-ink-on-dark)] hover:text-[var(--color-accent-gold)]"
                >
                  Confirm Quotes & Payments on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.dispatchEmail}`}
                  className="break-all hover:text-[var(--color-ink-on-dark)]"
                >
                  {siteConfig.dispatchEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <span>{siteConfig.officeAddress}</span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold text-[var(--color-ink-on-dark)]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#dispatch"
                  className="hover:text-[var(--color-ink-on-dark)]"
                >
                  Ambulance & Hearses
                </Link>
              </li>
              <li>
                <Link
                  href="/#care"
                  className="hover:text-[var(--color-ink-on-dark)]"
                >
                  Undertaking & Care
                </Link>
              </li>
              <li>
                <Link
                  href="/#packages"
                  className="hover:text-[var(--color-ink-on-dark)]"
                >
                  Funeral Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/#schedules"
                  className="hover:text-[var(--color-ink-on-dark)]"
                >
                  Ceremony Schedules
                </Link>
              </li>
              <li>
                <Link
                  href="/tributes"
                  className="hover:text-[var(--color-ink-on-dark)]"
                >
                  Digital Tribute Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/#inquiry"
                  className="hover:text-[var(--color-ink-on-dark)]"
                >
                  Dispatch & Quote Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Configurable Corridors */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-[var(--color-ink-on-dark)]">
              Corridor Guides
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {corridors.map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/corridors/${route.slug}`}
                    className="hover:text-[var(--color-ink-on-dark)]"
                  >
                    {route.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-dark-subtle)] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. All rights
            reserved.
          </p>
          <p className="text-[var(--color-ink-on-dark-muted)]">
            Zero on-site checkout · All invoicing & deposits strictly via
            WhatsApp · Do not upload IDs or certificates to public forms.
          </p>
        </div>
      </div>
    </footer>
  );
}

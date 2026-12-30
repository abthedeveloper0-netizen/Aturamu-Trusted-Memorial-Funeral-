import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  formatPhoneDisplay,
  formatPhoneHref,
  siteConfig,
} from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.businessName}, I would like further information about your services.`
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] py-16 text-[var(--color-ink-on-dark)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="card-dark grid grid-cols-1 items-center gap-8 rounded-sm p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-gold)]">
              Direct Enquiries
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1]"
            >
              Speak Directly With Our Desk
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
              This website showcases the services we provide. For availability,
              pricing, transit scheduling, or further information, please
              contact us directly by phone, WhatsApp, or email — available 24/7.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={formatPhoneHref(siteConfig.dispatchPhone)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-parchment-100)] px-6 text-sm font-semibold text-[var(--color-espresso-950)] transition-colors hover:bg-[var(--color-parchment-200)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {formatPhoneDisplay(siteConfig.dispatchPhone)}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-6 text-sm font-semibold text-[var(--color-parchment-100)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          <dl className="space-y-4 border-t border-[var(--border-dark-subtle)] pt-6 text-sm lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-[var(--color-ink-on-dark-muted)]">
                  24/7 Phone & Dispatch
                </dt>
                <dd className="mt-0.5 font-semibold tabular-nums">
                  <a
                    href={formatPhoneHref(siteConfig.dispatchPhone)}
                    className="hover:text-[var(--color-accent-gold)]"
                  >
                    {formatPhoneDisplay(siteConfig.dispatchPhone)}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-[var(--color-ink-on-dark-muted)]">
                  Email
                </dt>
                <dd className="mt-0.5 break-all font-medium">
                  <a
                    href={`mailto:${siteConfig.dispatchEmail}`}
                    className="hover:text-[var(--color-accent-gold)]"
                  >
                    {siteConfig.dispatchEmail}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-[var(--color-ink-on-dark-muted)]">
                  Office & Mortuary
                </dt>
                <dd className="mt-0.5 text-[var(--color-ink-on-dark)]">
                  {siteConfig.officeAddress}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

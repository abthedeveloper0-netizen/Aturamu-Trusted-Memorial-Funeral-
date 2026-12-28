import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { funeralPackages, pricingDisclaimer } from "@/data/packages";
import { buildPackageQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function PackagesSection() {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="surface-light border-b border-[var(--border-light)] bg-[var(--color-parchment-100)] py-16 text-[var(--color-ink-on-light)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="max-w-[66ch]">
          <h2
            id="packages-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
          >
            Tiered Funeral Packages
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-light-muted)]">
            Compare service scope below and open a pre-filled WhatsApp quote
            request for your preferred tier. Every arrangement is tailored to
            your family&apos;s church, compound, casket preference, and travel
            schedule—never locked into a rigid online cart.
          </p>
        </div>

        {/* Package Cards — Strictly NO numeric prices */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {funeralPackages.map((pkg) => {
            const waUrl = buildWhatsAppUrl(
              siteConfig.whatsappNumber,
              buildPackageQuoteMessage({
                businessName: siteConfig.businessName,
                packageName: pkg.name,
              })
            );

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-sm p-6 sm:p-7 ${
                  pkg.isFeatured
                    ? "border-2 border-[var(--color-accent-bronze)] bg-[#2A1F18] text-[var(--color-ink-on-dark)] shadow-[var(--shadow-card-dark)]"
                    : "card-light text-[var(--color-ink-on-light)]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-3xl font-semibold leading-tight">
                        {pkg.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm ${
                          pkg.isFeatured
                            ? "text-[var(--color-ink-on-dark-muted)]"
                            : "text-[var(--color-ink-on-light-muted)]"
                        }`}
                      >
                        {pkg.subtitle}
                      </p>
                    </div>
                    {pkg.isFeatured ? (
                      <span className="shrink-0 rounded-sm border border-[var(--color-accent-gold)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-accent-gold)]">
                        Most Requested
                      </span>
                    ) : null}
                  </div>

                  {/* Quote Label Row (Zero Prices Displayed) */}
                  <div
                    className={`mt-5 border-y py-3.5 ${
                      pkg.isFeatured
                        ? "border-[var(--border-dark-subtle)]"
                        : "border-[var(--border-light)]"
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        pkg.isFeatured
                          ? "text-[var(--color-accent-gold)]"
                          : "text-[var(--color-accent-bronze)]"
                      }`}
                    >
                      {pkg.quoteLabel}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        pkg.isFeatured
                          ? "text-[var(--color-ink-on-dark-muted)]"
                          : "text-[var(--color-ink-on-light-muted)]"
                      }`}
                    >
                      {pkg.bestFor}
                    </p>
                  </div>

                  <h4
                    className={`mt-5 text-xs font-semibold ${
                      pkg.isFeatured
                        ? "text-[var(--color-ink-on-dark)]"
                        : "text-[var(--color-ink-on-light)]"
                    }`}
                  >
                    Core Inclusions
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.isFeatured
                              ? "text-[var(--color-accent-gold)]"
                              : "text-[var(--color-accent-bronze)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-6 border-t pt-4 ${
                      pkg.isFeatured
                        ? "border-[var(--border-dark-subtle)]"
                        : "border-[var(--border-light)]"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold ${
                        pkg.isFeatured
                          ? "text-[var(--color-ink-on-dark-muted)]"
                          : "text-[var(--color-ink-on-light-muted)]"
                      }`}
                    >
                      Common Custom Add-Ons (Confirmed on WhatsApp):
                    </p>
                    <ul
                      className={`mt-2 space-y-1 text-xs ${
                        pkg.isFeatured
                          ? "text-[var(--color-ink-on-dark-muted)]"
                          : "text-[var(--color-ink-on-light-muted)]"
                      }`}
                    >
                      {pkg.addOnHighlights.map((addon) => (
                        <li key={addon}>• {addon}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-center text-sm font-semibold text-[var(--color-parchment-100)] transition-colors hover:bg-[var(--color-whatsapp-hover)]"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Confirm Quote & Pay via WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pricing & Payment Transparency Disclaimer */}
        <div className="mt-8 rounded-sm border border-[var(--border-light-gold)] bg-[#EDE5D8] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-bronze)]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-xl font-semibold text-[var(--color-ink-on-light)]">
                {pricingDisclaimer.heading}
              </h3>
              <p className="mt-1.5 max-w-[78ch] text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
                {pricingDisclaimer.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/config/site";

export function LocationMap() {
  const query = encodeURIComponent(
    `${siteConfig.officeAddress}, ${siteConfig.cityState}`
  );

  const googleDirectionsUrl =
    siteConfig.googleMapsUrl || `https://maps.google.com/?q=${query}`;
  const appleDirectionsUrl = `https://maps.apple.com/?q=${query}`;
  const wazeDirectionsUrl = `https://waze.com/ul?q=${query}`;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="surface-light border-b border-[var(--border-light)] bg-[var(--color-parchment-100)] py-16 text-[var(--color-ink-on-light)] sm:py-20"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="location-heading"
              className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1]"
            >
              Office, Mortuary & Directions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
              Walk-in family consultations and dispatch coordination operate
              around the clock. Open turn-by-turn directions directly in your
              preferred maps app.
            </p>

            <div className="mt-5 flex items-start gap-2.5 border-t border-[var(--border-light)] pt-4 text-sm">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-bronze)]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[var(--color-ink-on-light)]">
                  {siteConfig.businessName}
                </p>
                <p className="mt-0.5 text-[var(--color-ink-on-light-muted)]">
                  {siteConfig.officeAddress}
                </p>
                <p className="text-xs text-[var(--color-ink-on-light-muted)]">
                  {siteConfig.cityState}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[var(--color-espresso-950)] px-4 text-xs font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-espresso-900)]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
              <a
                href={appleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border-light)] px-4 text-xs font-semibold text-[var(--color-ink-on-light)] hover:bg-[#EDE5D8]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Apple Maps</span>
              </a>
              <a
                href={wazeDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border-light)] px-4 text-xs font-semibold text-[var(--color-ink-on-light)] hover:bg-[#EDE5D8]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Waze</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[var(--border-light-gold)] bg-[#EDE5D8]">
              <div className="media-slot-pattern-light flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <MapPin
                  className="h-9 w-9 text-[var(--color-accent-bronze)]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--color-ink-on-light)]">
                  {siteConfig.cityState}
                </h3>
                <p className="mt-2 max-w-[44ch] text-xs leading-relaxed text-[var(--color-ink-on-light-muted)] sm:text-sm">
                  Use the navigation links to open directions in Google Maps,
                  Apple Maps, or Waze. Contact dispatch on WhatsApp for exact
                  gate directions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

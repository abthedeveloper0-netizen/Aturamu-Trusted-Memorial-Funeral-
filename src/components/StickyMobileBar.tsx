import { MessageCircle, Phone } from "lucide-react";
import { formatPhoneHref, siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function StickyMobileBar() {
  const waUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.businessName}, I would like immediate dispatch or funeral quote assistance.`
  );

  return (
    <div
      role="region"
      aria-label="Quick emergency contact actions"
      className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-dark)] bg-[var(--color-espresso-980)]/98 px-3 pt-2.5 shadow-[var(--shadow-bar)] backdrop-blur-sm md:hidden"
      style={{
        paddingBottom: "max(0.625rem, env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2 sm:gap-2.5">
        <a
          href={formatPhoneHref(siteConfig.dispatchPhone)}
          className="flex min-h-[48px] min-w-0 items-center justify-center gap-1.5 rounded-sm bg-[var(--color-parchment-100)] px-2.5 text-[13px] font-semibold text-[var(--color-espresso-950)] active:bg-[var(--color-parchment-200)] sm:gap-2 sm:px-3 sm:text-sm"
        >
          <span
            className="dispatch-dot h-2 w-2 shrink-0 rounded-full bg-[var(--color-urgent-light)]"
            aria-hidden="true"
          />
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            <span className="min-[400px]:hidden">Call 24/7</span>
            <span className="hidden min-[400px]:inline">Call Now (24/7)</span>
          </span>
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] min-w-0 items-center justify-center gap-1.5 rounded-sm bg-[var(--color-whatsapp)] px-2.5 text-[13px] font-semibold text-[var(--color-parchment-100)] active:bg-[var(--color-whatsapp-hover)] sm:gap-2 sm:px-3 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            <span className="min-[400px]:hidden">WhatsApp</span>
            <span className="hidden min-[400px]:inline">WhatsApp Dispatch</span>
          </span>
        </a>
      </div>
    </div>
  );
}

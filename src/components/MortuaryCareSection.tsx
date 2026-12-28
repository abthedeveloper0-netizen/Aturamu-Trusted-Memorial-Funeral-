import {
  BadgeCheck,
  Clock,
  FileText,
  Snowflake,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const careStages = [
  {
    icon: Snowflake,
    title: "Cold Storage & Preservation",
    body: "Temperature-monitored mortuary preservation safeguarding dignity across short local timelines or extended multi-week waits while diaspora relatives travel home.",
  },
  {
    icon: Sparkles,
    title: "Professional Embalming & Documentation",
    body: "Chemical preservation performed to public-health standards with certified Embalming Certificates issued for interstate transit permits and airline cargo waivers.",
  },
  {
    icon: UserCheck,
    title: "Dressing, Grooming & Cosmetic Prep",
    body: "Careful dressing in family-provided attire, traditional regalia, uniform, or ceremonial shroud in line with Christian, traditional, or Islamic instructions.",
  },
  {
    icon: Clock,
    title: "Private Viewing & Lying-in-State Prep",
    body: "Serene preparation for quiet immediate-family viewing prior to public lying-in-state, coordinated gently around clergy and elders' schedules.",
  },
];

export function MortuaryCareSection() {
  const complianceRows = [
    {
      label: "Corporate Registration (CAC / RC)",
      value: siteConfig.compliance.cacNumber,
      note: "Registered corporate entity documentation available on request.",
    },
    {
      label: "State Mortuary Accreditation",
      value: siteConfig.compliance.mortuaryLicense,
      note: "Ekiti State Ministry of Health (or applicable state authority).",
    },
    {
      label: "Environmental & Healthcare Waste",
      value: siteConfig.compliance.nesreaRef,
      note: "NESREA healthcare waste & safe effluent handling compliance.",
    },
    {
      label: "Local Government Permits",
      value: siteConfig.compliance.lgaPermit,
      note: "LGA premises clearance and burial/interstate transit permit liaison.",
    },
  ];

  return (
    <section
      id="care"
      aria-labelledby="care-heading"
      className="border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] py-16 text-[var(--color-ink-on-dark)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative + 4 Stages */}
          <div className="lg:col-span-7">
            <h2
              id="care-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
            >
              Undertaking & Mortuary Care
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
              Behind every calm ceremony sits disciplined mortuary stewardship:
              chain-of-custody record keeping, respectful handling, certified
              preservation, and clear paperwork that prevents last-minute delays
              at hospitals, checkpoints, or airport cargo desks.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {careStages.map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.title}
                    className="card-dark rounded-sm p-5"
                  >
                    <Icon
                      className="h-5 w-5 text-[var(--color-accent-gold)]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[var(--color-ink-on-dark)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                      {stage.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Regulatory & Privacy Register */}
          <div className="lg:col-span-5">
            <div className="card-dark rounded-sm p-6 sm:p-7">
              <div className="flex items-center gap-2.5 border-b border-[var(--border-dark-subtle)] pb-4">
                <BadgeCheck
                  className="h-5 w-5 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-2xl font-semibold">
                  Licensing & Compliance Register
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                Display verified registration references here once supplied. Do
                not publish unverified license numbers on a live site.
              </p>

              <dl className="mt-6 divide-y divide-[var(--border-dark-subtle)]">
                {complianceRows.map((row) => (
                  <div key={row.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-[var(--color-accent-gold)]">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--color-ink-on-dark)]">
                      {row.value}
                    </dd>
                    <p className="mt-0.5 text-xs text-[var(--color-ink-on-dark-muted)]">
                      {row.note}
                    </p>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] p-4">
                <div className="flex items-start gap-2.5">
                  <FileText
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                    <strong className="text-[var(--color-ink-on-dark)]">
                      Document Privacy Rule:
                    </strong>{" "}
                    For your family&apos;s protection, never upload death
                    certificates, passports, or NIN/ID cards through a public
                    website form. Share required verification copies directly
                    inside our private WhatsApp dispatch conversation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

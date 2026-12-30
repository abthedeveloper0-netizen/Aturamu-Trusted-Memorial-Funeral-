import {
  Clock,
  FileText,
  Snowflake,
  Sparkles,
  UserCheck,
} from "lucide-react";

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
  return (
    <section
      id="care"
      aria-labelledby="care-heading"
      className="border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] py-16 text-[var(--color-ink-on-dark)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="max-w-[66ch]">
          <h2
            id="care-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
          >
            Undertaking & Mortuary Care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
            Behind every calm ceremony sits disciplined mortuary stewardship:
            chain-of-custody record keeping, respectful handling, certified
            preservation, and clear paperwork that prevents last-minute delays
            at hospitals, checkpoints, or airport cargo desks.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careStages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div key={stage.title} className="card-dark rounded-sm p-5">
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

        <div className="mt-6 rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] p-4 sm:p-5">
          <div className="flex items-start gap-2.5">
            <FileText
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-[var(--color-ink-on-dark-muted)] sm:text-sm">
              <strong className="text-[var(--color-ink-on-dark)]">
                Document Privacy Rule:
              </strong>{" "}
              For your family&apos;s protection, never upload death certificates,
              passports, or NIN/ID cards through a public website form. Share
              required verification copies directly inside our private WhatsApp
              dispatch conversation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

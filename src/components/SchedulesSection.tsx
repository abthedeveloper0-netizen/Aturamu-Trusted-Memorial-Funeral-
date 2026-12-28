"use client";

import { useState, type KeyboardEvent } from "react";
import { CalendarDays, Clock, Shirt } from "lucide-react";
import { faithScheduleTracks } from "@/data/schedules";

export function SchedulesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTrack = faithScheduleTracks[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = faithScheduleTracks.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((idx + 1) % count);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((idx - 1 + count) % count);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(count - 1);
    }
  };

  return (
    <section
      id="schedules"
      aria-labelledby="schedules-heading"
      className="border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] py-16 text-[var(--color-ink-on-dark)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="max-w-[66ch]">
          <h2
            id="schedules-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
          >
            Multi-Day Ceremonies & Rapid-Release Timelines
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
            Primary focus is given to Christian multi-day rites and traditional
            Nigerian hometown ceremonies, with a dedicated rapid-release
            workflow ready for Muslim families requiring prompt Janazah
            coordination.
          </p>
        </div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label="Ceremony and faith schedule formats"
          className="mt-8 flex flex-wrap gap-2.5 border-b border-[var(--border-dark)] pb-4"
        >
          {faithScheduleTracks.map((track, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                id={`schedule-tab-${track.id}`}
                aria-selected={selected}
                aria-controls={`schedule-panel-${track.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`min-h-[46px] rounded-sm border px-4 py-2 text-left text-sm font-semibold transition-colors ${
                  selected
                    ? "border-[var(--color-accent-gold)] bg-[var(--color-espresso-900)] text-[var(--color-ink-on-dark)]"
                    : "border-[var(--border-dark-subtle)] bg-transparent text-[var(--color-ink-on-dark-muted)] hover:border-[var(--border-dark)] hover:text-[var(--color-ink-on-dark)]"
                }`}
              >
                <span className="block">{track.tabLabel}</span>
                <span
                  className={`block text-[11px] font-normal ${
                    selected
                      ? "text-[var(--color-accent-gold)]"
                      : "text-[var(--color-ink-on-dark-muted)]"
                  }`}
                >
                  {track.priorityLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div
          role="tabpanel"
          id={`schedule-panel-${activeTrack.id}`}
          aria-labelledby={`schedule-tab-${activeTrack.id}`}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="space-y-5 lg:col-span-4">
            <h3 className="font-serif text-3xl font-semibold leading-tight text-[var(--color-ink-on-dark)]">
              {activeTrack.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
              {activeTrack.summary}
            </p>

            <div className="card-dark rounded-sm p-4">
              <div className="flex items-start gap-2.5">
                <CalendarDays
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                  {activeTrack.culturalNote}
                </p>
              </div>
            </div>

            <div className="card-dark rounded-sm p-4">
              <div className="flex items-start gap-2.5">
                <Shirt
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[var(--color-accent-gold)]">
                    Attire / Aso-Ebi Guidance
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                    {activeTrack.dressCodeGuidance}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ol className="space-y-4 lg:col-span-8">
            {activeTrack.stages.map((stage, stepIdx) => (
              <li
                key={stage.phase}
                className="card-dark rounded-sm p-5 sm:p-6"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--color-accent-gold)] text-xs font-semibold tabular-nums text-[var(--color-accent-gold)]">
                      {stepIdx + 1}
                    </span>
                    <h4 className="font-serif text-xl font-semibold text-[var(--color-ink-on-dark)]">
                      {stage.phase}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-gold)]">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {stage.timing}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                  {stage.description}
                </p>
                <p className="mt-3 border-t border-[var(--border-dark-subtle)] pt-3 text-xs text-[var(--color-ink-on-dark)]">
                  <span className="font-semibold text-[var(--color-accent-gold)]">
                    Logistics:{" "}
                  </span>
                  {stage.logisticsNote}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

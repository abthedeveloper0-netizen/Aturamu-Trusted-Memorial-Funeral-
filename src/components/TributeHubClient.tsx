"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Search, Video } from "lucide-react";
import {
  faithTraditionLabels,
  type FaithTradition,
  type ObituaryNotice,
} from "@/data/tributes";

interface TributeHubClientProps {
  items: ObituaryNotice[];
}

export function TributeHubClient({ items }: TributeHubClientProps) {
  const [query, setQuery] = useState("");
  const [faithFilter, setFaithFilter] = useState<"all" | FaithTradition>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (faithFilter !== "all" && item.faithTradition !== faithFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.cityLocation.toLowerCase().includes(q) ||
        item.venueSummary.toLowerCase().includes(q) ||
        item.announcementSummary.toLowerCase().includes(q)
      );
    });
  }, [items, query, faithFilter]);

  if (items.length === 0) {
    return (
      <div className="card-light rounded-sm p-8 text-center">
        <p className="font-serif text-2xl font-semibold text-[var(--color-ink-on-light)]">
          No service notices published yet
        </p>
        <p className="mx-auto mt-2 max-w-[52ch] text-sm text-[var(--color-ink-on-light-muted)]">
          When a family requests a digital programme, their order of service and
          tribute page will appear here. Use the announcement card maker below
          to create a shareable WhatsApp notice anytime.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Search & Filter Bar */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-8">
          <label htmlFor="tribute-search" className="sr-only">
            Search obituary notices by name, city, or venue
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-on-light-muted)]"
            aria-hidden="true"
          />
          <input
            id="tribute-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by family name, city, or venue..."
            className="min-h-[46px] w-full rounded-sm border border-[var(--border-light)] bg-white pl-10 pr-4 text-sm text-[var(--color-ink-on-light)] placeholder:text-[var(--color-ink-on-light-muted)]"
          />
        </div>

        <div className="md:col-span-4">
          <label htmlFor="tribute-faith-filter" className="sr-only">
            Filter notices by ceremony format
          </label>
          <select
            id="tribute-faith-filter"
            value={faithFilter}
            onChange={(e) =>
              setFaithFilter(e.target.value as "all" | FaithTradition)
            }
            className="min-h-[46px] w-full rounded-sm border border-[var(--border-light)] bg-white px-3 text-sm text-[var(--color-ink-on-light)]"
          >
            <option value="all">All Ceremony Formats</option>
            <option value="christian">Christian Multi-Day Rites</option>
            <option value="traditional">Traditional Ceremonies</option>
            <option value="islamic">Islamic Rapid-Release / Janazah</option>
          </select>
        </div>
      </div>

      {/* Notices Grid */}
      {filtered.length === 0 ? (
        <div className="card-light mt-6 rounded-sm p-8 text-center">
          <p className="font-serif text-2xl font-semibold text-[var(--color-ink-on-light)]">
            No matching service notices
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-on-light-muted)]">
            Clear your search term or switch the ceremony filter to view all
            programmes.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFaithFilter("all");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-sm bg-[var(--color-espresso-950)] px-4 text-xs font-semibold text-[var(--color-parchment-100)]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="card-light lift-subtle flex flex-col justify-between rounded-sm p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--color-accent-bronze)]">
                    {faithTraditionLabels[item.faithTradition]}
                  </span>
                  {item.isSample ? (
                    <span className="rounded-sm border border-[var(--border-light-gold)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink-on-light-muted)]">
                      Sample
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[var(--color-ink-on-light)]">
                  <Link
                    href={`/tributes/${item.slug}`}
                    className="hover:text-[var(--color-accent-bronze)]"
                  >
                    {item.fullName}
                  </Link>
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--color-accent-bronze)] tabular-nums">
                  {item.lifeSpan}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-on-light-muted)]">
                  {item.announcementSummary}
                </p>

                <dl className="mt-4 space-y-2 border-t border-[var(--border-light)] pt-3 text-xs text-[var(--color-ink-on-light)]">
                  <div className="flex items-start gap-2">
                    <Calendar
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-bronze)]"
                      aria-hidden="true"
                    />
                    <dd>{item.serviceDateLabel}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-bronze)]"
                      aria-hidden="true"
                    />
                    <dd>{item.cityLocation}</dd>
                  </div>
                  {item.livestreamUrl ? (
                    <div className="flex items-center gap-2 text-[var(--color-accent-bronze)]">
                      <Video className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <dd className="font-semibold">Livestream link available</dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-light)] pt-4 text-xs">
                <span className="text-[var(--color-ink-on-light-muted)]">
                  {item.tributes.length}{" "}
                  {item.tributes.length === 1 ? "tribute" : "tributes"}
                </span>
                <Link
                  href={`/tributes/${item.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-[var(--color-ink-on-light)] underline decoration-[#C5A059] underline-offset-4 hover:text-[var(--color-accent-bronze)]"
                >
                  <span>Open Programme</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

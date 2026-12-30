"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  formatPhoneDisplay,
  formatPhoneHref,
  siteConfig,
} from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const navItems = [
  { href: "/#dispatch", label: "Fleet & Dispatch" },
  { href: "/#care", label: "Undertaking" },
  { href: "/#packages", label: "Packages" },
  { href: "/#schedules", label: "Schedules" },
  { href: "/tributes", label: "Tributes" },
  { href: "/#inquiry", label: "Request Quote" },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const urgentWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.businessName}, I need urgent dispatch assistance.`
  );

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-[var(--color-espresso-950)]/95 backdrop-blur-sm">
      {/* Pinned 24/7 Dispatch Utility Strip */}
      <div className="border-b border-[var(--border-dark-subtle)] bg-[var(--color-espresso-980)] text-[var(--color-ink-on-dark-muted)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="dispatch-dot inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-urgent-dark)]"
              aria-hidden="true"
            />
            <span className="font-medium text-[var(--color-ink-on-dark)]">
              24/7 Dispatch Active
            </span>
            <span className="hidden text-[var(--color-ink-on-dark-muted)] sm:inline">
              |
            </span>
            <a
              href={formatPhoneHref(siteConfig.dispatchPhone)}
              className="tabular-nums font-semibold text-[var(--color-accent-gold)] hover:underline"
            >
              {formatPhoneDisplay(siteConfig.dispatchPhone)}
            </a>
          </div>
          <div className="hidden min-w-0 items-center gap-1.5 md:flex">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-gold)]"
              aria-hidden="true"
            />
            <span className="truncate">{siteConfig.cityState}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-[var(--border-dark)]">
        <div className="editorial-container flex h-[68px] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 rounded-sm py-1 text-[var(--color-ink-on-dark)]"
          >
            <BrandMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-lg font-semibold tracking-wide sm:text-xl">
                {siteConfig.shortName}
              </span>
              <span className="block truncate text-[11px] text-[var(--color-ink-on-dark-muted)]">
                Undertaking · Hearse Fleet · Funeral Care
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap py-2 text-sm font-medium text-[var(--color-ink-on-dark-muted)] transition-colors hover:text-[var(--color-ink-on-dark)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={formatPhoneHref(siteConfig.dispatchPhone)}
              className="hidden min-h-[44px] items-center gap-2 rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] px-3.5 text-sm font-medium text-[var(--color-ink-on-dark)] transition-colors hover:border-[var(--color-accent-gold)] md:inline-flex"
            >
              <Phone
                className="h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">Call 24/7</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] text-[var(--color-ink-on-dark)] lg:hidden"
            >
              {drawerOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen ? (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 top-[102px] z-30 bg-black/60"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="relative z-40 border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-5 pb-6 pt-4 shadow-2xl"
          >
            <ul className="divide-y divide-[var(--border-dark-subtle)]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex min-h-[48px] items-center justify-between py-2.5 font-serif text-xl font-medium text-[var(--color-ink-on-dark)]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={formatPhoneHref(siteConfig.dispatchPhone)}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-parchment-100)] px-4 text-sm font-semibold text-[var(--color-espresso-950)]"
              >
                <span
                  className="h-2 w-2 rounded-full bg-[var(--color-urgent-light)]"
                  aria-hidden="true"
                />
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call 24/7 Dispatch
              </a>
              <a
                href={urgentWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-sm font-semibold text-[var(--color-parchment-100)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Dispatch
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

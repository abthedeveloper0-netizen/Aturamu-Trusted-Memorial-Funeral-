"use client";

import { useState, type FormEvent } from "react";
import {
  CalendarClock,
  CarFront,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { formatPhoneHref, siteConfig } from "@/config/site";
import {
  immediateDispatchSchema,
  plannedQuoteSchema,
} from "@/lib/validation";
import {
  buildImmediateDispatchMessage,
  buildPlannedQuoteMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

type InquiryPath = "immediate" | "planned";

export function TwoPathInquiryForm({
  corridorNames,
}: {
  corridorNames: string[];
}) {
  const [path, setPath] = useState<InquiryPath>("immediate");

  // Path A state (never persisted to localStorage or URL query strings)
  const [serviceType, setServiceType] = useState(
    "Rapid Body Pickup / Evacuation to Mortuary"
  );
  const [urgencyLevel, setUrgencyLevel] = useState<
    | "Immediate (Now / Within 1 Hour)"
    | "Same-Day Urgent Release"
    | "Scheduled Transfer (Within 24–48 Hours)"
  >("Immediate (Now / Within 1 Hour)");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [immCallback, setImmCallback] = useState("");
  const [faithTimingNote, setFaithTimingNote] = useState("");
  const [additionalNote, setAdditionalNote] = useState("");

  // Path B state
  const [contactName, setContactName] = useState("");
  const [planCallback, setPlanCallback] = useState("");
  const [packageTier, setPackageTier] = useState("Standard Ceremonial");
  const [faithTradition, setFaithTradition] = useState(
    "Christian Multi-Day Rites"
  );
  const [expectedDates, setExpectedDates] = useState("");
  const [corridorNeeded, setCorridorNeeded] = useState(false);
  const [corridorRoute, setCorridorRoute] = useState(corridorNames[0] ?? "");
  const [diasporaNote, setDiasporaNote] = useState("");

  // Honeypot
  const [websiteUrl, setWebsiteUrl] = useState("");

  // Validation & ready WhatsApp link state
  const [errorSummary, setErrorSummary] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [readyWaUrl, setReadyWaUrl] = useState<string | null>(null);
  const [popupWarning, setPopupWarning] = useState(false);

  const directUrgentWa = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.businessName}, I need immediate help by WhatsApp.`
  );

  const resetMessages = () => {
    setErrorSummary(null);
    setFieldErrors({});
    setReadyWaUrl(null);
    setPopupWarning(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetMessages();

    // Neutral honeypot drop
    if (websiteUrl.trim().length > 0) {
      return;
    }

    if (path === "immediate") {
      const parsed = immediateDispatchSchema.safeParse({
        serviceType,
        urgencyLevel,
        pickupLocation,
        destination,
        callbackNumber: immCallback,
        faithTimingNote,
        additionalNote,
        websiteUrl,
      });

      if (!parsed.success) {
        setFieldErrors(parsed.error.flatten().fieldErrors);
        setErrorSummary(
          "Please review the highlighted fields — or call/message dispatch directly using the recovery buttons below."
        );
        return;
      }

      const text = buildImmediateDispatchMessage({
        businessName: siteConfig.businessName,
        ...parsed.data,
      });
      const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, text);
      setReadyWaUrl(waUrl);

      try {
        const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
          setPopupWarning(true);
        }
      } catch {
        setPopupWarning(true);
      }
      return;
    }

    const parsed = plannedQuoteSchema.safeParse({
      contactName,
      callbackNumber: planCallback,
      packageTier,
      faithTradition,
      expectedDates,
      corridorNeeded,
      corridorRoute,
      diasporaNote,
      websiteUrl,
    });

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setErrorSummary(
        "Please complete the required planning details — or reach our coordinator directly on WhatsApp or phone."
      );
      return;
    }

    const text = buildPlannedQuoteMessage({
      businessName: siteConfig.businessName,
      ...parsed.data,
    });
    const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, text);
    setReadyWaUrl(waUrl);

    try {
      const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        setPopupWarning(true);
      }
    } catch {
      setPopupWarning(true);
    }
  };

  return (
    <section
      id="inquiry"
      aria-labelledby="inquiry-heading"
      className="border-b border-[var(--border-dark)] bg-[var(--color-espresso-950)] py-16 text-[var(--color-ink-on-dark)] sm:py-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context & Privacy Guarantee */}
          <div className="lg:col-span-5">
            <h2
              id="inquiry-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
            >
              Dispatch & WhatsApp Quote Desk
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-on-dark-muted)]">
              Choose whether you need immediate dispatch or planned funeral
              coordination. Submitting prepares a structured, pre-filled
              WhatsApp message straight to our desk — nothing you type is saved
              in browser storage or processed as an online payment.
            </p>

            {/* Privacy Notice */}
            <div className="mt-6 rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-gold)]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5 text-sm leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                  <p className="font-semibold text-[var(--color-ink-on-dark)]">
                    Sensitive Documents Notice
                  </p>
                  <p>
                    There are intentionally <strong>no file upload fields</strong>{" "}
                    on this website. Send death certificates, hospital releases,
                    passports, or IDs directly inside your private WhatsApp
                    conversation with our verified dispatch line.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Emergency Fallback */}
            <div className="mt-6 space-y-3 border-t border-[var(--border-dark-subtle)] pt-6">
              <p className="text-xs font-semibold text-[var(--color-accent-gold)]">
                Prefer to speak immediately?
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={formatPhoneHref(siteConfig.dispatchPhone)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[var(--color-parchment-100)] px-4 text-sm font-semibold text-[var(--color-espresso-950)] hover:bg-[var(--color-parchment-200)]"
                >
                  <span
                    className="dispatch-dot h-2 w-2 rounded-full bg-[var(--color-urgent-light)]"
                    aria-hidden="true"
                  />
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call 24/7 Dispatch</span>
                </a>

                <a
                  href={directUrgentWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Two-Path Form */}
          <div className="lg:col-span-7">
            <div className="card-dark rounded-sm p-5 sm:p-7">
              {/* Path Switcher */}
              <div
                role="tablist"
                aria-label="Choose inquiry path"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={path === "immediate"}
                  onClick={() => {
                    setPath("immediate");
                    resetMessages();
                  }}
                  className={`flex min-h-[54px] items-center gap-3 rounded-sm border px-4 py-2.5 text-left transition-colors ${
                    path === "immediate"
                      ? "border-[var(--color-accent-gold)] bg-[var(--color-espresso-950)] text-[var(--color-ink-on-dark)]"
                      : "border-[var(--border-dark-subtle)] bg-transparent text-[var(--color-ink-on-dark-muted)] hover:border-[var(--border-dark)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--color-urgent-dark)]"
                      aria-hidden="true"
                    />
                    <CarFront
                      className="h-4 w-4 text-[var(--color-accent-gold)]"
                      aria-hidden="true"
                    />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      Path A — Immediate Dispatch
                    </span>
                    <span className="block text-[11px] opacity-80">
                      Pickup, hearse, rapid release
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={path === "planned"}
                  onClick={() => {
                    setPath("planned");
                    resetMessages();
                  }}
                  className={`flex min-h-[54px] items-center gap-3 rounded-sm border px-4 py-2.5 text-left transition-colors ${
                    path === "planned"
                      ? "border-[var(--color-accent-gold)] bg-[var(--color-espresso-950)] text-[var(--color-ink-on-dark)]"
                      : "border-[var(--border-dark-subtle)] bg-transparent text-[var(--color-ink-on-dark-muted)] hover:border-[var(--border-dark)]"
                  }`}
                >
                  <CalendarClock
                    className="h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-semibold">
                      Path B — Planned Quote
                    </span>
                    <span className="block text-[11px] opacity-80">
                      Packages, corridors, diaspora note
                    </span>
                  </span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                {/* Honeypot */}
                <div
                  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="inquiry-website">Do not fill this field</label>
                  <input
                    id="inquiry-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>

                {path === "immediate" ? (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="imm-service"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Service Type
                        </label>
                        <select
                          id="imm-service"
                          value={serviceType}
                          onChange={(e) => setServiceType(e.target.value)}
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)]"
                        >
                          <option value="Rapid Body Pickup / Evacuation to Mortuary">
                            Rapid Body Pickup / Evacuation to Mortuary
                          </option>
                          <option value="Urgent Release & Hearse Transfer (incl. Janazah)">
                            Urgent Release & Hearse Transfer (incl. Janazah)
                          </option>
                          <option value="Ceremonial Hearse Procession">
                            Ceremonial Hearse Procession
                          </option>
                          <option value="Interstate Repatriation Transfer">
                            Interstate Repatriation Transfer
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="imm-urgency"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Urgency Window
                        </label>
                        <select
                          id="imm-urgency"
                          value={urgencyLevel}
                          onChange={(e) =>
                            setUrgencyLevel(
                              e.target.value as typeof urgencyLevel
                            )
                          }
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)]"
                        >
                          <option value="Immediate (Now / Within 1 Hour)">
                            Immediate (Now / Within 1 Hour)
                          </option>
                          <option value="Same-Day Urgent Release">
                            Same-Day Urgent Release
                          </option>
                          <option value="Scheduled Transfer (Within 24–48 Hours)">
                            Scheduled Transfer (Within 24–48 Hours)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="imm-pickup"
                        className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                      >
                        Pickup Address / Hospital / Landmark
                      </label>
                      <input
                        id="imm-pickup"
                        type="text"
                        required
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        placeholder="e.g., Ward name, hospital, or street landmark"
                        className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                      />
                      {fieldErrors.pickupLocation ? (
                        <p className="mt-1 text-xs text-[#F2A6A2]">
                          {fieldErrors.pickupLocation[0]}
                        </p>
                      ) : null}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="imm-dest"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Destination Facility / Area
                        </label>
                        <input
                          id="imm-dest"
                          type="text"
                          required
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          placeholder="e.g., Receiving hospital, mortuary, or LGA"
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                        />
                        {fieldErrors.destination ? (
                          <p className="mt-1 text-xs text-[#F2A6A2]">
                            {fieldErrors.destination[0]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="imm-callback"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Callback / WhatsApp Number
                        </label>
                        <input
                          id="imm-callback"
                          type="tel"
                          required
                          inputMode="tel"
                          value={immCallback}
                          onChange={(e) => setImmCallback(e.target.value)}
                          placeholder="+234 803 000 0000"
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm tabular-nums text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                        />
                        {fieldErrors.callbackNumber ? (
                          <p className="mt-1 text-xs text-[#F2A6A2]">
                            {fieldErrors.callbackNumber[0]}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="imm-faith"
                        className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                      >
                        Optional Faith / Timing Note (e.g., Rapid Islamic Release)
                      </label>
                      <input
                        id="imm-faith"
                        type="text"
                        value={faithTimingNote}
                        onChange={(e) => setFaithTimingNote(e.target.value)}
                        placeholder="Optional timing preference for dispatch"
                        className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="imm-note"
                        className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                      >
                        Optional Access / Gate Note
                      </label>
                      <textarea
                        id="imm-note"
                        rows={2}
                        value={additionalNote}
                        onChange={(e) => setAdditionalNote(e.target.value)}
                        placeholder="Estate gate code reminders, floor level, or escort request (no IDs or certificates)."
                        className="mt-1.5 w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] p-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="plan-name"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Primary Family Contact
                        </label>
                        <input
                          id="plan-name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                        />
                        {fieldErrors.contactName ? (
                          <p className="mt-1 text-xs text-[#F2A6A2]">
                            {fieldErrors.contactName[0]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="plan-callback"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          WhatsApp / Phone Number
                        </label>
                        <input
                          id="plan-callback"
                          type="tel"
                          required
                          inputMode="tel"
                          value={planCallback}
                          onChange={(e) => setPlanCallback(e.target.value)}
                          placeholder="+234 / +44 / +1..."
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm tabular-nums text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                        />
                        {fieldErrors.callbackNumber ? (
                          <p className="mt-1 text-xs text-[#F2A6A2]">
                            {fieldErrors.callbackNumber[0]}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="plan-tier"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Preferred Package Tier
                        </label>
                        <select
                          id="plan-tier"
                          value={packageTier}
                          onChange={(e) => setPackageTier(e.target.value)}
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)]"
                        >
                          <option value="Essential Care">Essential Care</option>
                          <option value="Standard Ceremonial">
                            Standard Ceremonial
                          </option>
                          <option value="Executive Full-Service">
                            Executive Full-Service
                          </option>
                          <option value="Custom / Repatriation Only">
                            Custom / Repatriation Only
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="plan-faith"
                          className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                        >
                          Ceremony Format
                        </label>
                        <select
                          id="plan-faith"
                          value={faithTradition}
                          onChange={(e) => setFaithTradition(e.target.value)}
                          className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)]"
                        >
                          <option value="Christian Multi-Day Rites">
                            Christian Multi-Day Rites
                          </option>
                          <option value="Traditional / Hometown Ceremony">
                            Traditional / Hometown Ceremony
                          </option>
                          <option value="Combined Christian & Traditional Rites">
                            Combined Christian & Traditional Rites
                          </option>
                          <option value="Islamic Rapid-Release / Janazah">
                            Islamic Rapid-Release / Janazah
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="plan-dates"
                        className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                      >
                        Expected Ceremony Dates / Planning Window
                      </label>
                      <input
                        id="plan-dates"
                        type="text"
                        required
                        value={expectedDates}
                        onChange={(e) => setExpectedDates(e.target.value)}
                        placeholder="e.g., Mid-February 2027 or Flexible Pre-Planning"
                        className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] px-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                      />
                      {fieldErrors.expectedDates ? (
                        <p className="mt-1 text-xs text-[#F2A6A2]">
                          {fieldErrors.expectedDates[0]}
                        </p>
                      ) : null}
                    </div>

                    <div className="rounded-sm border border-[var(--border-dark-subtle)] bg-[var(--color-espresso-950)] p-4">
                      <label className="flex min-h-[32px] cursor-pointer items-center gap-3 text-sm text-[var(--color-ink-on-dark)]">
                        <input
                          type="checkbox"
                          checked={corridorNeeded}
                          onChange={(e) => setCorridorNeeded(e.target.checked)}
                          className="h-4 w-4 accent-[#C5A059]"
                        />
                        <span>
                          Includes interstate or international repatriation
                        </span>
                      </label>

                      {corridorNeeded ? (
                        <div className="mt-3">
                          <label
                            htmlFor="plan-corridor"
                            className="block text-xs font-semibold text-[var(--color-ink-on-dark-muted)]"
                          >
                            Route / Corridor
                          </label>
                          <select
                            id="plan-corridor"
                            value={corridorRoute}
                            onChange={(e) => setCorridorRoute(e.target.value)}
                            className="mt-1.5 min-h-[46px] w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-900)] px-3 text-sm text-[var(--color-ink-on-dark)]"
                          >
                            {corridorNames.map((name) => (
                              <option key={name} value={name}>
                                {name}
                              </option>
                            ))}
                            <option value="Other Route (specify on WhatsApp)">
                              Other Route (specify on WhatsApp)
                            </option>
                          </select>
                        </div>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="plan-diaspora"
                        className="block text-xs font-semibold text-[var(--color-ink-on-dark)]"
                      >
                        Optional Diaspora Contact / Coordination Note
                      </label>
                      <textarea
                        id="plan-diaspora"
                        rows={2}
                        value={diasporaNote}
                        onChange={(e) => setDiasporaNote(e.target.value)}
                        placeholder="e.g., UK/US time zone for family WhatsApp call, livestream request, or aso-ebi notes."
                        className="mt-1.5 w-full rounded-sm border border-[var(--border-dark)] bg-[var(--color-espresso-950)] p-3 text-sm text-[var(--color-ink-on-dark)] placeholder:text-[var(--color-ink-on-dark-muted)]/60"
                      />
                    </div>
                  </>
                )}

                {errorSummary ? (
                  <div
                    role="alert"
                    className="rounded-sm border border-[var(--color-urgent-dark)] bg-[#2F1A18] p-4 text-sm text-[var(--color-ink-on-dark)]"
                  >
                    <p>{errorSummary}</p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={formatPhoneHref(siteConfig.dispatchPhone)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[var(--color-parchment-100)] px-3 text-xs font-semibold text-[var(--color-espresso-950)]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={directUrgentWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[var(--color-whatsapp)] px-3 text-xs font-semibold text-[var(--color-parchment-100)]"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>WhatsApp Fallback</span>
                      </a>
                    </div>
                  </div>
                ) : null}

                {readyWaUrl ? (
                  <div
                    role="status"
                    className="rounded-sm border border-[var(--color-accent-gold)] bg-[var(--color-espresso-950)] p-4 text-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-gold)]"
                        aria-hidden="true"
                      />
                      <div className="space-y-2">
                        <p className="font-semibold text-[var(--color-ink-on-dark)]">
                          Your pre-filled WhatsApp message is ready.
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--color-ink-on-dark-muted)]">
                          {popupWarning
                            ? "Your browser blocked the automatic tab. Tap the button below to open WhatsApp directly."
                            : "If WhatsApp did not open automatically, tap the button below to send your message."}
                        </p>
                        <a
                          href={readyWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-4 text-sm font-semibold text-[var(--color-parchment-100)] hover:bg-[var(--color-whatsapp-hover)]"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Open Pre-Filled WhatsApp Chat</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--color-whatsapp)] px-5 text-sm font-semibold text-[var(--color-parchment-100)] transition-colors hover:bg-[var(--color-whatsapp-hover)] sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {path === "immediate"
                      ? "Prepare Urgent Dispatch on WhatsApp"
                      : "Prepare Quote Request on WhatsApp"}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

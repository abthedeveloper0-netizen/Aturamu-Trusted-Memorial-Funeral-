/**
 * Pure WhatsApp deep-link builders.
 * Every payment confirmation, pricing quote, and dispatch escalation flows through wa.me.
 * Strictly strips unsafe characters and normalizes phone digits.
 */

export function normalizeWhatsAppNumber(input: string): string {
  const digits = input.replace(/[^\d]/g, "");
  if (digits.startsWith("0") && digits.length === 11) {
    // Convert local Nigerian format (080xxxxxxxx) to international (23480xxxxxxxx)
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const number = normalizeWhatsAppNumber(rawNumber);
  const trimmed = message.trim();
  const base = `https://wa.me/${number}`;
  if (!trimmed) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export interface PackageQuotePayload {
  businessName: string;
  packageName: string;
  pillar?: string;
}

export function buildPackageQuoteMessage({
  businessName,
  packageName,
  pillar = "Funeral Services & Undertaking",
}: PackageQuotePayload): string {
  return [
    `Hello ${businessName},`,
    "",
    `Service Pillar: ${pillar}`,
    `Package Tier: ${packageName}`,
    "Inquiry Type: Request Quote & Confirm Availability via WhatsApp",
    "",
    "Please share your itemized quote, casket/setup options, and payment confirmation steps. I understand all pricing and deposits are confirmed strictly on WhatsApp.",
  ].join("\n");
}

export interface CorridorInquiryPayload {
  businessName: string;
  corridorName: string;
  serviceType: string;
}

export function buildCorridorInquiryMessage({
  businessName,
  corridorName,
  serviceType,
}: CorridorInquiryPayload): string {
  return [
    `Hello ${businessName},`,
    "",
    "Service Pillar: Ambulance, Hearse & Repatriation",
    `Route / Corridor: ${corridorName}`,
    `Requested Service: ${serviceType}`,
    "Inquiry Type: Route Availability & Permit Guidance",
    "",
    "Please confirm transit scheduling, documentation checklist, and quote details. I will share required documents directly here on WhatsApp.",
  ].join("\n");
}

export interface ImmediateDispatchMessageInput {
  businessName: string;
  serviceType: string;
  pickupLocation: string;
  destination: string;
  urgencyLevel: string;
  callbackNumber: string;
  faithTimingNote?: string;
  additionalNote?: string;
}

export function buildImmediateDispatchMessage(
  data: ImmediateDispatchMessageInput
): string {
  const lines = [
    `URGENT DISPATCH REQUEST — ${data.businessName}`,
    "",
    `Path: Immediate / Emergency Dispatch`,
    `Service Type: ${data.serviceType}`,
    `Urgency: ${data.urgencyLevel}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Destination: ${data.destination}`,
    `Callback / WhatsApp Number: ${data.callbackNumber}`,
  ];
  if (data.faithTimingNote?.trim()) {
    lines.push(`Faith / Timing Note: ${data.faithTimingNote.trim()}`);
  }
  if (data.additionalNote?.trim()) {
    lines.push(`Additional Note: ${data.additionalNote.trim()}`);
  }
  lines.push(
    "",
    "Note: I will share any required certificates or identification documents directly in this WhatsApp chat."
  );
  return lines.join("\n");
}

export interface PlannedQuoteMessageInput {
  businessName: string;
  packageTier: string;
  expectedDates: string;
  faithTradition: string;
  corridorNeeded: boolean;
  corridorRoute?: string;
  diasporaNote?: string;
  contactName: string;
  callbackNumber: string;
}

export function buildPlannedQuoteMessage(
  data: PlannedQuoteMessageInput
): string {
  const lines = [
    `PLANNED ARRANGEMENT QUOTE — ${data.businessName}`,
    "",
    `Path: Planned Quote / Pre-Planning`,
    `Contact Name: ${data.contactName}`,
    `Callback / WhatsApp Number: ${data.callbackNumber}`,
    `Package Tier: ${data.packageTier}`,
    `Faith / Ceremony Format: ${data.faithTradition}`,
    `Expected Dates: ${data.expectedDates}`,
    `Interstate / International Corridor: ${data.corridorNeeded ? "Yes" : "No"}`,
  ];
  if (data.corridorNeeded && data.corridorRoute?.trim()) {
    lines.push(`Preferred Route / Corridor: ${data.corridorRoute.trim()}`);
  }
  if (data.diasporaNote?.trim()) {
    lines.push(`Diaspora / Family Coordination Note: ${data.diasporaNote.trim()}`);
  }
  lines.push(
    "",
    "Please send an itemized estimate and confirm booking/payment steps via WhatsApp. I will not submit sensitive documents through a public form."
  );
  return lines.join("\n");
}

export function buildAnnouncementShareMessage(params: {
  businessName: string;
  honoreeName: string;
  lifeSpan: string;
  serviceDateLabel: string;
  venueSummary: string;
  pageUrl?: string;
}): string {
  const lines = [
    `*Service Notice — ${params.honoreeName}*`,
    `(${params.lifeSpan})`,
    "",
    `Schedule: ${params.serviceDateLabel}`,
    `Venue: ${params.venueSummary}`,
  ];
  if (params.pageUrl) {
    lines.push("", `Digital programme & tributes: ${params.pageUrl}`);
  }
  lines.push("", `Arrangements supported by ${params.businessName}.`);
  return lines.join("\n");
}

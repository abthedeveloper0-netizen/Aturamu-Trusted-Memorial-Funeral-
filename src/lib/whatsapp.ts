/**
 * Pure WhatsApp deep-link builders.
 * Every inquiry, quote, and payment confirmation flows through wa.me.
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

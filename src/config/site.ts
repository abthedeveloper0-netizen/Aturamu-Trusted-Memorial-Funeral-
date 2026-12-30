const rawCorridors =
  process.env.NEXT_PUBLIC_CORRIDORS ??
  "ekiti-metro,ekiti-south-west,ekiti-south-east,ekiti-abuja,ekiti-south-south,international-repatriation";

export const siteConfig = {
  businessName:
    process.env.NEXT_PUBLIC_BUSINESS_NAME ||
    "Aturamu Trusted Memorial Funeral Home",
  shortName: "Aturamu Memorial",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://example-aturamu-memorial.ng",
  tagline:
    "Dignified undertaking, 24/7 rapid body pickup, dedicated ceremonial hearse transit, and multi-day funeral coordination.",
  dispatchPhone: process.env.NEXT_PUBLIC_DISPATCH_PHONE || "+2348000000000",
  secondaryPhone: process.env.NEXT_PUBLIC_SECONDARY_PHONE?.trim() || null,
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348000000000"
  ).replace(/[^\d]/g, ""),
  dispatchEmail:
    process.env.NEXT_PUBLIC_DISPATCH_EMAIL ||
    "dispatch@example-aturamu-memorial.ng",
  officeAddress:
    process.env.NEXT_PUBLIC_OFFICE_ADDRESS ||
    "No. 41 Adin Quarters, Ilawe-Ekiti, Ekiti State",
  cityState:
    process.env.NEXT_PUBLIC_CITY_STATE || "Ilawe-Ekiti, Ekiti State, Nigeria",
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
    "https://maps.google.com/?q=No+41+Adin+Quarters+Ilawe-Ekiti+Ekiti+State+Nigeria",
  activeCorridorSlugs: rawCorridors
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean),
  isUsingPlaceholderContacts:
    !process.env.NEXT_PUBLIC_DISPATCH_PHONE ||
    process.env.NEXT_PUBLIC_DISPATCH_PHONE === "+2348000000000",
} as const;

export function formatPhoneHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function formatPhoneDisplay(phone: string): string {
  if (phone === "+2348000000000") {
    return "+234 800 000 0000";
  }
  if (phone === "+2348000000001") {
    return "+234 800 000 0001";
  }
  return phone;
}

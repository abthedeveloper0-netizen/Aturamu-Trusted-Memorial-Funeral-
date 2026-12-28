import { siteConfig } from "@/config/site";

export interface CorridorRoute {
  slug: string;
  name: string;
  shortLabel: string;
  regionType: "local" | "interstate" | "international";
  hubOrigin: string;
  destinationSummary: string;
  typicalPlanningWindow: string;
  summary: string;
  serviceOptions: string[];
  requiredDocuments: string[];
  operationalNotes: string[];
  isTemplateRoute: boolean;
}

/**
 * Structured route definitions powering both the main dispatch section
 * and dedicated local-SEO pages at /corridors/[slug].
 * Toggle active routes with NEXT_PUBLIC_CORRIDORS in .env.local.
 */
export const allCorridors: CorridorRoute[] = [
  {
    slug: "ekiti-metro",
    name: "Ekiti State Metro & Towns",
    shortLabel: "Local Ekiti",
    regionType: "local",
    hubOrigin: "Ilawe-Ekiti, Ekiti State",
    destinationSummary:
      "Ado-Ekiti, Ikere, Ijero, Oye, Ikole, Ido-Osi, Aramoko, Efon-Alaaye, Emure, Ise/Orun, Omuo & environs",
    typicalPlanningWindow: "Immediate dispatch (medical) or same-day scheduled hearse",
    summary:
      "Rapid emergency medical ambulance response and scheduled ceremonial hearse transfers across hospitals, homes, churches, mosques, and cemeteries throughout Ekiti State.",
    serviceOptions: [
      "24/7 emergency medical ambulance response and hospital-to-hospital transfer",
      "Rapid residence or hospital pickup to cold-storage mortuary facility",
      "Scheduled hearse transfer to Wake-Keeping, Church Service, or Cemetery",
      "Early morning departure coordination for weekend village & compound ceremonies",
    ],
    requiredDocuments: [
      "Hospital discharge / medical death notification (for mortuary admissions)",
      "Valid family representative ID shown directly to dispatch on WhatsApp",
      "Cemetery booking confirmation or burial site authorization prior to committal",
    ],
    operationalNotes: [
      "Coverage radiates from Ado-Ekiti across all 16 Local Government Areas of Ekiti State.",
      "Exact travel windows depend on Ekiti inter-town road conditions and ceremony timing.",
    ],
    isTemplateRoute: true,
  },
  {
    slug: "ekiti-south-west",
    name: "Ekiti ↔ South-West & Lagos Corridor",
    shortLabel: "South-West / Lagos",
    regionType: "interstate",
    hubOrigin: "Ekiti Hub",
    destinationSummary:
      "Akure, Ondo, Osogbo, Ile-Ife, Ibadan, Abeokuta, Ijebu-Ode, Sagamu, Lagos & environs",
    typicalPlanningWindow: "12–48 hours advance scheduling (faster on urgent verification)",
    summary:
      "Structured interstate hearse and escort transfers linking Ekiti State with Lagos and neighbouring South-West towns for family compounds, ancestral churches, and hometown burials.",
    serviceOptions: [
      "Dedicated long-distance hearse with highway escort option",
      "Advance embalming verification and cold-chain readiness check",
      "Coordinated arrival for evening Wake-Keeping or morning lying-in-state",
      "Optional advance setup team for canopies, chairs, and lowering gear",
    ],
    requiredDocuments: [
      "Certified Death Certificate from hospital or civil registry",
      "Embalming Certificate issued by licensed mortuary",
      "LGA Burial / Interstate Transit Permit",
    ],
    operationalNotes: [
      "Mileage, overnight crew staging (if needed), and permit fees are quoted strictly via WhatsApp.",
      "Never upload certificates to public forms—share copies directly inside your WhatsApp dispatch chat.",
    ],
    isTemplateRoute: true,
  },
  {
    slug: "ekiti-south-east",
    name: "Ekiti ↔ South-East Corridor",
    shortLabel: "South-East",
    regionType: "interstate",
    hubOrigin: "Ekiti Hub",
    destinationSummary:
      "Enugu, Awka, Onitsha, Nnewi, Owerri, Orlu, Umuahia, Aba, Abakaliki & environs",
    typicalPlanningWindow: "48–72 hours advance permit and departure coordination",
    summary:
      "Respectful long-haul repatriation built for multi-day hometown ceremonies, family compound receptions, and seamless coordination with diaspora relatives funding arrangements remotely.",
    serviceOptions: [
      "Hermetically inspected transit preparation for extended highway distance",
      "Two-driver relay or scheduled rest staging for safety compliance",
      "Milestone WhatsApp updates sent directly to designated family coordinators",
      "Handover coordination with hometown parish, elders, or local undertaker",
    ],
    requiredDocuments: [
      "Certified Death Certificate (original must accompany vehicle)",
      "Licensed Mortuary Embalming Certificate",
      "LGA Burial / Interstate Transit Permit",
    ],
    operationalNotes: [
      "All interstate road-haul quotes account for distance, vehicle class, casket sealing, and escort requirements.",
      "Update exact served states and hometown partners in src/data/corridors.ts before launch.",
    ],
    isTemplateRoute: true,
  },
  {
    slug: "ekiti-abuja",
    name: "Ekiti ↔ Abuja / FCT & North-Central",
    shortLabel: "Abuja / FCT",
    regionType: "interstate",
    hubOrigin: "Ekiti Hub",
    destinationSummary:
      "Abuja (FCT), Lokoja, Kabba, Ilorin, Minna, Makurdi, Lafia, Jos & surrounding towns",
    typicalPlanningWindow: "48–72 hours for road transit or domestic air-cargo coordination",
    summary:
      "Coordinated road transit or airport-to-airport handover for families bridging Ekiti State and the Federal Capital Territory, with full documentation review prior to movement.",
    serviceOptions: [
      "Long-distance road repatriation unit or domestic airport clearing liaison",
      "Receiving team coordination with family or partner funeral directors in Abuja",
      "Single WhatsApp coordination thread for local and diaspora decision-makers",
      "Documentation check before departure to avoid checkpoint delays",
    ],
    requiredDocuments: [
      "Certified Death Certificate stating cause of death",
      "Embalming Certificate & transit sealing affidavit (for air freight)",
      "LGA Burial / Transit Permit and consignee ID details",
    ],
    operationalNotes: [
      "Confirm on WhatsApp whether road transit or airline cargo clearance best matches your ceremony date.",
    ],
    isTemplateRoute: true,
  },
  {
    slug: "ekiti-south-south",
    name: "Ekiti ↔ South-South Corridor",
    shortLabel: "South-South",
    regionType: "interstate",
    hubOrigin: "Ekiti Hub",
    destinationSummary:
      "Benin City, Warri, Sapele, Asaba, Port Harcourt, Calabar, Uyo, Yenagoa & environs",
    typicalPlanningWindow: "48–72 hours advance scheduling",
    summary:
      "Experienced interstate funeral logistics connecting Ekiti State with Edo, Delta, Rivers, Akwa Ibom, Cross River, and Bayelsa hometown burials with disciplined timing and protocol support.",
    serviceOptions: [
      "Dedicated hearse & transit unit prepared for multi-state routes",
      "Coordination with traditional elders, compound hosts, and church committees",
      "Optional ceremonial setup package deployed ahead of procession arrival",
      "Direct WhatsApp status checkpoints from departure to handover",
    ],
    requiredDocuments: [
      "Certified Death Certificate",
      "Embalming Certificate",
      "LGA Burial / Interstate Transit Permit",
    ],
    operationalNotes: [
      "Exact travel schedules vary by corridor conditions and seasonal ceremony demand.",
    ],
    isTemplateRoute: true,
  },
  {
    slug: "international-repatriation",
    name: "International Repatriation (Inbound & Outbound)",
    shortLabel: "International",
    regionType: "international",
    hubOrigin: "Akure / Lagos (Murtala Muhammed) Airport Gateways",
    destinationSummary:
      "UK, USA, Canada, Europe, UAE, South Africa & regional West African embassies",
    typicalPlanningWindow: "5–14 working days depending on embassy & airline clearances",
    summary:
      "Guidance and ground clearance support for families bringing loved ones home to Ekiti State or coordinating outbound repatriation abroad—reducing bureaucratic stress during grief.",
    serviceOptions: [
      "Inbound airport cargo release liaison and receiving hearse transfer to Ekiti",
      "Hermetically sealed zinc-lined metal casket and outer wooden crate prep",
      "Embassy/consulate document packet checklist review via WhatsApp",
      "Direct coordination with overseas funeral directors and diaspora relatives",
    ],
    requiredDocuments: [
      "Certified Death Certificate (showing cause of death)",
      "Coroner / Medical Examiner non-communicable disease clearance statement",
      "Notarized Embalmer's Affidavit & Funeral Director contents declaration",
      "Deceased's passport (or relative's affidavit of nationality where unavailable)",
      "Federal Ministry of Health (Port Health Services) repatriation waiver for inbound entry",
    ],
    operationalNotes: [
      "Requirements differ by embassy and airline carrier; final checklists are verified case-by-case on WhatsApp.",
      "Do not upload passports or death certificates to any public website form.",
    ],
    isTemplateRoute: true,
  },
];

export function getActiveCorridors(): CorridorRoute[] {
  const configured = new Set(siteConfig.activeCorridorSlugs);
  const filtered = allCorridors.filter((route) => configured.has(route.slug));
  return filtered.length > 0 ? filtered : allCorridors;
}

export function getCorridorBySlug(slug: string): CorridorRoute | undefined {
  return allCorridors.find((route) => route.slug === slug);
}

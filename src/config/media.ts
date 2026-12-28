export type MediaSlotId =
  | "hero"
  | "ambulance"
  | "hearse"
  | "interstateFleet"
  | "chapelSetup"
  | "casketShowroom"
  | "pallbearers";

export interface MediaSlotConfig {
  id: MediaSlotId;
  envKey: string;
  src: string;
  alt: string;
  slotLabel: string;
  recommendedShot: string;
  recommendedDimensions: string;
  aspectClass: "aspect-[16/10]" | "aspect-[4/3]" | "aspect-[3/2]";
}

/**
 * Explicit editorial photo swap slots.
 * Supply local images under /public/media/ or set the matching NEXT_PUBLIC_MEDIA_*
 * variable in .env.local. Empty values render dignified typographic placeholder frames.
 */
export const mediaSlots: Record<MediaSlotId, MediaSlotConfig> = {
  hero: {
    id: "hero",
    envKey: "NEXT_PUBLIC_MEDIA_HERO",
    src: process.env.NEXT_PUBLIC_MEDIA_HERO || "",
    alt: "Aturamu Memorial ceremonial hearse fleet and uniformed dispatch team parked outside the chapel",
    slotLabel: "MEDIA_SLOT_01 — Flagship Fleet",
    recommendedShot:
      "Wide horizontal exterior photograph of your lead ceremonial hearse or mortuary chapel portico at dusk or morning light.",
    recommendedDimensions: "1600 × 1000 px (WebP / JPG, under 220 KB)",
    aspectClass: "aspect-[16/10]",
  },
  ambulance: {
    id: "ambulance",
    envKey: "NEXT_PUBLIC_MEDIA_AMBULANCE",
    src: process.env.NEXT_PUBLIC_MEDIA_AMBULANCE || "",
    alt: "Dedicated 24/7 emergency medical ambulance equipped for rapid patient evacuation and hospital transfers",
    slotLabel: "MEDIA_SLOT_02 — Medical Ambulance",
    recommendedShot:
      "Clear exterior three-quarter view of your medical emergency ambulance (kept strictly separate from funeral hearses).",
    recommendedDimensions: "1200 × 800 px (WebP / JPG, under 180 KB)",
    aspectClass: "aspect-[3/2]",
  },
  hearse: {
    id: "hearse",
    envKey: "NEXT_PUBLIC_MEDIA_HEARSE",
    src: process.env.NEXT_PUBLIC_MEDIA_HEARSE || "",
    alt: "Executive ceremonial hearse prepared for local and interstate funeral processions",
    slotLabel: "MEDIA_SLOT_03 — Ceremonial Hearse",
    recommendedShot:
      "Clean side or three-quarter view of the black or silver ceremonial hearse with polished brass or chrome accents.",
    recommendedDimensions: "1200 × 800 px (WebP / JPG, under 180 KB)",
    aspectClass: "aspect-[3/2]",
  },
  interstateFleet: {
    id: "interstateFleet",
    envKey: "NEXT_PUBLIC_MEDIA_INTERSTATE_FLEET",
    src: process.env.NEXT_PUBLIC_MEDIA_INTERSTATE_FLEET || "",
    alt: "Long-distance repatriation transit van ready for interstate highway corridors across Nigeria",
    slotLabel: "MEDIA_SLOT_04 — Repatriation Transit Unit",
    recommendedShot:
      "Highway-ready transit vehicle or escort convoy photographed in clean daylight with branding clearly visible.",
    recommendedDimensions: "1200 × 800 px (WebP / JPG, under 180 KB)",
    aspectClass: "aspect-[3/2]",
  },
  chapelSetup: {
    id: "chapelSetup",
    envKey: "NEXT_PUBLIC_MEDIA_CHAPEL_SETUP",
    src: process.env.NEXT_PUBLIC_MEDIA_CHAPEL_SETUP || "",
    alt: "Canopies, draped seating, lowering gear, and floral stands arranged for an outdoor graveside ceremony",
    slotLabel: "MEDIA_SLOT_05 — Graveside & Tent Setup",
    recommendedShot:
      "Completed marquee, seating, floral arrangement, and lowering gear setup prior to guest arrival (no remains shown).",
    recommendedDimensions: "1200 × 900 px (WebP / JPG, under 180 KB)",
    aspectClass: "aspect-[4/3]",
  },
  casketShowroom: {
    id: "casketShowroom",
    envKey: "NEXT_PUBLIC_MEDIA_CASKET_SHOWROOM",
    src: process.env.NEXT_PUBLIC_MEDIA_CASKET_SHOWROOM || "",
    alt: "Selection of crafted hardwood and metal caskets inside the Aturamu Memorial showroom",
    slotLabel: "MEDIA_SLOT_06 — Casket & Showroom",
    recommendedShot:
      "Well-lit, respectful showroom view showing hardwood, mahogany, and hermetically sealed transit options.",
    recommendedDimensions: "1200 × 900 px (WebP / JPG, under 180 KB)",
    aspectClass: "aspect-[4/3]",
  },
  pallbearers: {
    id: "pallbearers",
    envKey: "NEXT_PUBLIC_MEDIA_PALLBEARERS",
    src: process.env.NEXT_PUBLIC_MEDIA_PALLBEARERS || "",
    alt: "Uniformed Aturamu Memorial pallbearers and ceremonial coordinators standing in formation",
    slotLabel: "MEDIA_SLOT_07 — Pallbearers & Protocol Team",
    recommendedShot:
      "Dignified group portrait of uniformed pallbearers and funeral coordinators in ceremonial attire.",
    recommendedDimensions: "1200 × 900 px (WebP / JPG, under 180 KB)",
    aspectClass: "aspect-[4/3]",
  },
};

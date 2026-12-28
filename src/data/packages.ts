export interface FuneralPackage {
  id: "essential" | "standard" | "executive";
  name: string;
  subtitle: string;
  bestFor: string;
  isFeatured?: boolean;
  quoteLabel: string;
  inclusions: string[];
  addOnHighlights: string[];
}

/**
 * Pricing Policy (Confirmed during Discovery):
 * Strictly "Request Quote on WhatsApp" — NO numeric prices or currency estimates
 * are displayed on package cards. All pricing, mileage, permits, and payments
 * are confirmed exclusively via WhatsApp.
 */
export const funeralPackages: FuneralPackage[] = [
  {
    id: "essential",
    name: "Essential Care",
    subtitle: "Dignified core undertaking and local procession support",
    bestFor:
      "Intimate family services, direct burials, or rapid-release timelines needing dependable core logistics.",
    quoteLabel: "Request Quote on WhatsApp",
    inclusions: [
      "Local body pickup and dignified transfer to cold-storage mortuary",
      "Professional preservation check, basic dressing, and casketing",
      "Standard hardwood or cloth-draped casket (confirmed from catalog)",
      "Dedicated ceremonial hearse for local church/mosque to graveside transfer",
      "Essential documentation guidance and burial permit checklist",
      "Dedicated WhatsApp coordinator from confirmation through committal",
    ],
    addOnHighlights: [
      "Extended cold-storage days",
      "Interstate hearse mileage & transit permits",
      "Simple marquee canopy and seating",
    ],
  },
  {
    id: "standard",
    name: "Standard Ceremonial",
    subtitle: "Complete multi-day church, compound, and graveside coordination",
    bestFor:
      "Families planning a classic Nigerian Wake-Keeping / Service of Songs, lying-in-state, church service, and reception.",
    isFeatured: true,
    quoteLabel: "Request Quote on WhatsApp",
    inclusions: [
      "Everything in Essential Care with expanded preservation & viewing prep",
      "Upgraded polished hardwood or mahogany-finish casket selection",
      "Executive ceremonial hearse plus viewing stand & draped backdrop",
      "Uniformed pallbearers team & calm procession coordination",
      "Automatic lowering device, greens, and floral wreath accents",
      "Canopies, basic seating layout & digital WhatsApp announcement card copy",
      "Dedicated family/diaspora liaison thread for schedule alignment",
    ],
    addOnHighlights: [
      "Live choir / brass band / sound system coordination",
      "Livestreaming camera crew for diaspora relatives",
      "Interstate corridor escort & advance hometown setup",
    ],
  },
  {
    id: "executive",
    name: "Executive Full-Service",
    subtitle: "Bespoke multi-day memorial production and end-to-end protocol",
    bestFor:
      "Large multi-generational celebrations of life, hometown interstate repatriations, or diaspora-led executive arrangements.",
    quoteLabel: "Request Quote on WhatsApp",
    inclusions: [
      "Comprehensive embalming, cosmetic restoration, and private family viewing suite",
      "Flagship carved hardwood or imported executive casket (hermetic option available)",
      "Lead executive hearse plus escorted family transfer vehicle coordination",
      "Full uniformed ceremonial pallbearer brigade & senior protocol director",
      "Upgraded graveside marquee, draped seating, podium, lowering gear & floral styling",
      "Printed order-of-service coordination, livestream link setup & media liaison",
      "Priority interstate repatriation paperwork or international cargo liaison support",
    ],
    addOnHighlights: [
      "Multi-state convoy staging and advance hotel/logistics notes",
      "Inbound international Port Health & embassy clearance handling",
      "Extended thanksgiving service & reception venue coordination",
    ],
  },
];

export const pricingDisclaimer = {
  heading: "Transparent WhatsApp-Only Quoting",
  body: "No prices are listed online and there is no website checkout or card processing. Every funeral arrangement is quoted individually via WhatsApp after confirming casket choice, embalming and cold-storage duration, interstate mileage, statutory permits, and venue setup. Invoices, deposits, and payment confirmations happen strictly through our verified WhatsApp desk.",
};

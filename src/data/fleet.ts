import type { MediaSlotId } from "@/config/media";

export interface FleetItem {
  id: string;
  category: "medical_ambulance" | "hearse_transit" | "ceremonial_setup";
  categoryLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  mediaSlotId: MediaSlotId;
  complianceNote: string;
}

export const fleetPillars: FleetItem[] = [
  {
    id: "medical-ambulance",
    category: "medical_ambulance",
    categoryLabel: "Medical Emergency Response",
    title: "24/7 Emergency & Medical Transport Ambulances",
    summary:
      "Dedicated exclusively to living patient emergencies, hospital-to-hospital transfers, discharge transport, and standby event medical coverage. Never used to convey human remains.",
    highlights: [
      "Immediate 24/7 dispatch triage by phone or WhatsApp",
      "Oxygen support, stretcher bed, and trained attendants",
      "Inter-facility transfers, airport medical meets, and home pickups",
    ],
    mediaSlotId: "ambulance",
    complianceNote:
      "Separated strictly from funeral hearses in line with Nigerian state health regulations.",
  },
  {
    id: "ceremonial-hearse",
    category: "hearse_transit",
    categoryLabel: "Hearse & Local Processions",
    title: "Executive Ceremonial Hearses",
    summary:
      "Purpose-built funeral hearses maintained solely for respectful body pickup, mortuary-to-church/venue transfers, lying-in-state processions, and graveside committal.",
    highlights: [
      "Clean, draped rear deck with smooth loading rollers",
      "Uniformed drivers and escort coordination on request",
      "Available for Christian, traditional, and rapid-release schedules",
    ],
    mediaSlotId: "hearse",
    complianceNote:
      "Dedicated solely to deceased transport and ceremonial processions.",
  },
  {
    id: "interstate-unit",
    category: "hearse_transit",
    categoryLabel: "Interstate & Repatriation",
    title: "Long-Distance Repatriation Transit Units",
    summary:
      "Highway-ready transit vehicles prepared for overnight and multi-state corridors, sealed casket protection, and coordinated arrival times with receiving families and churches.",
    highlights: [
      "Cold-chain and embalming verification prior to departure",
      "Scheduled rest stops and WhatsApp live status updates for diaspora & family",
      "Transit permit packet prepared with local health authorities",
    ],
    mediaSlotId: "interstateFleet",
    complianceNote:
      "Departures require valid death certificate, embalming certificate, and LGA burial/transit permit.",
  },
  {
    id: "chapel-setup",
    category: "ceremonial_setup",
    categoryLabel: "Graveside & Compound Setup",
    title: "Marquees, Lowering Gear & Seating Setup",
    summary:
      "Complete venue dressing for family compounds, church forecourts, and cemetery committal sites so families do not have to chase separate vendors.",
    highlights: [
      "Automatic lowering device, greens, and velvet-draped stands",
      "Executive canopies, cooling fans, chairs, and podium setup",
      "Optional photography, videography, and livestreaming link support",
    ],
    mediaSlotId: "chapelSetup",
    complianceNote:
      "Scaled to venue layout and confirmed after WhatsApp walkthrough.",
  },
  {
    id: "showroom",
    category: "ceremonial_setup",
    categoryLabel: "Caskets & Transit Cases",
    title: "Hardwood, Mahogany & Hermetic Casket Showroom",
    summary:
      "Respectful selection covering traditional hardwood, carved executive caskets, simple pine/cloth options for rapid release, and hermetically sealed zinc/metal air-transit enclosures.",
    highlights: [
      "Walk-in viewing or curated WhatsApp photo catalog for diaspora relatives",
      "Custom interior lining tones matched to family wishes",
      "Outer wooden crating coordinated for international air freight",
    ],
    mediaSlotId: "casketShowroom",
    complianceNote:
      "Availability and exact finish confirmed directly on WhatsApp.",
  },
  {
    id: "pallbearers",
    category: "ceremonial_setup",
    categoryLabel: "Ceremonial Protocol",
    title: "Uniformed Pallbearers & Coordinators",
    summary:
      "Disciplined ceremonial bearers and floor coordinators who guide processions, church entries, family tributes, and graveside transitions calmly and on schedule.",
    highlights: [
      "Rehearsed procession pacing matched to choir, band, or clergy cues",
      "Coordinated seating transitions for elders, in-laws, and dignitaries",
      "Discreet crowd flow management at home and cemetery gates",
    ],
    mediaSlotId: "pallbearers",
    complianceNote:
      "Team size scaled to package tier and ceremony schedule.",
  },
];

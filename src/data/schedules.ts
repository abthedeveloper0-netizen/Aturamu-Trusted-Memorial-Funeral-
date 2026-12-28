export interface ScheduleStage {
  phase: string;
  timing: string;
  description: string;
  logisticsNote: string;
}

export interface FaithScheduleTrack {
  id: "christian" | "traditional" | "islamic";
  tabLabel: string;
  priorityLabel: string;
  title: string;
  summary: string;
  culturalNote: string;
  dressCodeGuidance: string;
  stages: ScheduleStage[];
}

/**
 * Discovery A5:
 * Primary prominence: Christian Multi-Day Rites & Traditional Ceremonies
 * Secondary dedicated option: Islamic Rapid-Release Timelines
 */
export const faithScheduleTracks: FaithScheduleTrack[] = [
  {
    id: "christian",
    tabLabel: "Christian Multi-Day Rites",
    priorityLabel: "Primary Format",
    title: "Multi-Day Christian Service & Celebration of Life",
    summary:
      "Structured across 2 to 4 coordinated days so churches, families, elders, and diaspora relatives traveling from abroad share one calm, verifiable timetable.",
    culturalNote:
      "Supports Catholic, Anglican, Methodist, Baptist, Pentecostal, and interdenominational orders of service with clergy cue coordination.",
    dressCodeGuidance:
      "Optional family colours, white & gold accent palettes, or coordinated aso-ebi notes can be embedded directly into the digital programme and WhatsApp announcement card.",
    stages: [
      {
        phase: "Day 1 — Service of Songs / Wake-Keeping",
        timing: "Evening (Typically 4:00 PM – 7:00 PM)",
        description:
          "Hymns, Bible readings, short tributes from family, church groups, and community associations at the residence, church hall, or event centre.",
        logisticsNote:
          "Sound check, seating layout, canopy lighting, and optional livestream test completed 90 minutes before arrival.",
      },
      {
        phase: "Day 2 — Lying-in-State & Morning Viewing",
        timing: "Early Morning (7:00 AM – 9:30 AM)",
        description:
          "Private family blessing followed by respectful public viewing inside the family compound or chapel vestibule prior to church departure.",
        logisticsNote:
          "Hearse arrives dressed with viewing stand, floral accents, and uniformed pallbearers standing by.",
      },
      {
        phase: "Day 2 — Funeral Service & Committal",
        timing: "Mid-Morning to Early Afternoon",
        description:
          "Church procession, sermon, choir ministration, and transfer to the cemetery or private vault for lowering and final prayers.",
        logisticsNote:
          "Lowering gear, greens, sun canopies, and discreet crowd flow prepared ahead of procession arrival.",
      },
      {
        phase: "Day 2 — Reception & Guest Hosting",
        timing: "Afternoon Following Interment",
        description:
          "Entertainment of guests, in-laws, church members, and visiting dignitaries with coordinated seating and traffic exit guidance.",
        logisticsNote:
          "Digital programme QR/WhatsApp link helps guests navigate easily between church, graveside, and reception hall.",
      },
      {
        phase: "Day 3 / Sunday — Outing & Thanksgiving Service",
        timing: "Sunday Morning Worship",
        description:
          "Final family thanksgiving procession celebrating life, gratitude, and fellowship with the congregation.",
        logisticsNote:
          "Schedule notes and attire reminder shared across family WhatsApp groups the evening prior.",
      },
    ],
  },
  {
    id: "traditional",
    tabLabel: "Traditional & Hometown Rites",
    priorityLabel: "Primary Format",
    title: "Traditional Compound & Multi-Generational Ceremonies",
    summary:
      "Tailored to honor ancestral hometown customs across Yoruba, Igbo, Edo, Delta, and other Nigerian heritage traditions alongside church or civic rites.",
    culturalNote:
      "Our coordinators work patiently alongside family elders, head of family (Olori Ebi / Diokpa / elders council), and hometown hosts to respect sequence and protocol.",
    dressCodeGuidance:
      "Supports designated family aso-ebi colours, lace/ankara fabrics, beads, traditional caps, or regional attire notes for both local and diaspora attendees.",
    stages: [
      {
        phase: "Elder Consultation & Repatriation Dispatch",
        timing: "1–3 Weeks Prior (or Urgent Window)",
        description:
          "Confirming hometown compound readiness, interstate permit dates, arrival time expectations, and traditional custodianship.",
        logisticsNote:
          "Interstate transit unit and advance setup crew scheduled around dusk or dawn arrival preferences.",
      },
      {
        phase: "Compound Arrival & Family Reception",
        timing: "Evening Prior to Burial Day",
        description:
          "Respectful handover at the ancestral home with space for elders' rites, community chants, drumming, or quiet evening vigils.",
        logisticsNote:
          "Uniformed protocol team manages vehicle positioning so compound gates remain accessible.",
      },
      {
        phase: "Traditional Procession & In-Law Greetings",
        timing: "Burial Morning",
        description:
          "Structured recognition of nuclear family, extended lineage, in-laws, age grades, and community title holders.",
        logisticsNote:
          "Categorized tribute hub collects messages from branches across Nigeria and the diaspora ahead of print.",
      },
      {
        phase: "Graveside Committal & Outing",
        timing: "Afternoon & Closing Day",
        description:
          "Dignified interment within the approved compound site or cemetery followed by reception hosting and closing outing ceremonies.",
        logisticsNote:
          "Marquees, lowering equipment, and weather backup plans reviewed with hosts via WhatsApp.",
      },
    ],
  },
  {
    id: "islamic",
    tabLabel: "Islamic Rapid-Release",
    priorityLabel: "Dedicated Secondary Option",
    title: "Rapid-Release & Janazah Transport Readiness",
    summary:
      "Focused on timely, respectful coordination for Muslim families requiring prompt hospital/mortuary release, minimal delay, and direct transfer for Ghusl, Kafan, Salat al-Janazah, and burial.",
    culturalNote:
      "Note: Embalming and multi-day cold storage are omitted unless legally mandated for interstate or international transit. Our team prioritizes swift release paperwork.",
    dressCodeGuidance:
      "Modest attire guidance and concise Janazah timing alerts formatted for immediate sharing across family and mosque WhatsApp groups.",
    stages: [
      {
        phase: "Step 1 — Urgent Release Dispatch",
        timing: "Immediate (24/7 Priority Line)",
        description:
          "Direct pickup from hospital or residence after medical certification, prioritizing fast administrative release over routine scheduling.",
        logisticsNote:
          "Call dispatch immediately for fastest turnaround; send release notes directly via WhatsApp.",
      },
      {
        phase: "Step 2 — Ghusl & Kafan Coordination Transfer",
        timing: "Same Day (Where Possible)",
        description:
          "Respectful transport directly to the family's chosen mosque, community facility, or designated preparation room for ritual washing and shrouding.",
        logisticsNote:
          "Simple unadorned stretcher/transfer case available in line with family and imam guidance.",
      },
      {
        phase: "Step 3 — Salat al-Janazah & Burial Transfer",
        timing: "Promptly After Prayer Time (Dhuhr / Asr / Coordinated Slot)",
        description:
          "Punctual arrival at the mosque ground and onward transfer to the Muslim burial ground without unnecessary ceremony or delay.",
        logisticsNote:
          "One-tap Janazah Notice card can be generated in the Tribute Hub for instant WhatsApp group sharing.",
      },
    ],
  },
];

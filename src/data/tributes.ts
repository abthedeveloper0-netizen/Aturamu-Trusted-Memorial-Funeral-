export type FaithTradition = "christian" | "traditional" | "islamic";
export type RelationshipCategory =
  | "family"
  | "in_laws"
  | "church_community"
  | "colleagues_friends";

export interface OrderOfServiceItem {
  stage: string;
  dateTime: string;
  location: string;
  notes?: string;
}

export interface TributeRecord {
  id: string;
  authorName: string;
  relationshipCategory: RelationshipCategory;
  message: string;
  createdAt: string;
}

export interface ObituaryNotice {
  id: string;
  slug: string;
  fullName: string;
  honorific: string;
  lifeSpan: string;
  faithTradition: FaithTradition;
  cityLocation: string;
  announcementSummary: string;
  serviceDateLabel: string;
  venueSummary: string;
  dressCodeNote: string | null;
  livestreamUrl: string | null;
  rsvpContactLabel: string | null;
  orderOfService: OrderOfServiceItem[];
  tributes: TributeRecord[];
  isSample?: boolean;
}

export const relationshipCategoryLabels: Record<RelationshipCategory, string> = {
  family: "Family",
  in_laws: "In-Laws",
  church_community: "Church & Community",
  colleagues_friends: "Colleagues & Friends",
};

export const faithTraditionLabels: Record<FaithTradition, string> = {
  christian: "Christian Multi-Day Rites",
  traditional: "Traditional Ceremonies",
  islamic: "Islamic Rapid-Release / Janazah",
};

/**
 * Static obituary notices and programme data rendered directly by the app.
 * No database required — update entries here when publishing a new notice.
 */
export const sampleObituaries: ObituaryNotice[] = [
  {
    id: "sample-obituary-01",
    slug: "sample-chief-adewale-ogunsola",
    fullName: "Pa Chief Adewale Ogunsola",
    honorific: "Call to Glory — Sample Programme",
    lifeSpan: "1944 – 2026",
    faithTradition: "christian",
    cityLocation: "Ado-Ekiti & Ikere-Ekiti, Ekiti State",
    announcementSummary:
      "Demonstrates how a multi-day Christian service of songs, lying-in-state, church service, reception, and thanksgiving timetable renders for families and diaspora relatives.",
    serviceDateLabel: "Thu 14 Jan – Sun 17 Jan 2027 (Sample)",
    venueSummary: "St. Jude's Parish Hall, Ado-Ekiti & Family Compound, Ikere-Ekiti",
    dressCodeNote:
      "Optional family colour: Ivory / Champagne Gold Gele or Cap (sample note).",
    livestreamUrl: null,
    rsvpContactLabel: "Family Coordinator — Via WhatsApp",
    isSample: true,
    orderOfService: [
      {
        stage: "Service of Songs / Wake-Keeping",
        dateTime: "Thursday, 14 Jan 2027 · 4:00 PM",
        location: "Family Residence Hall, Ado-Ekiti (Sample Venue)",
        notes: "Hymns, scripture reading, and tributes from church & community.",
      },
      {
        stage: "Lying-in-State & Morning Viewing",
        dateTime: "Friday, 15 Jan 2027 · 7:30 AM",
        location: "Main Veranda, Family Compound (Sample Venue)",
        notes: "Private family prayer followed by brief open viewing.",
      },
      {
        stage: "Funeral Service & Committal",
        dateTime: "Friday, 15 Jan 2027 · 10:00 AM",
        location: "St. Jude's Parish & Vault Grounds (Sample Venue)",
        notes: "Uniformed pallbearer procession and lowered committal setup.",
      },
      {
        stage: "Outing & Thanksgiving Service",
        dateTime: "Sunday, 17 Jan 2027 · 9:00 AM",
        location: "St. Jude's Parish (Sample Venue)",
        notes: "Celebration of life thanksgiving with family and guests.",
      },
    ],
    tributes: [
      {
        id: "sample-trib-1",
        authorName: "Mrs. Folake B. (Sample Entry)",
        relationshipCategory: "family",
        message:
          "Daddy taught us steadiness, hospitality, and patience. Every family gathering began with gratitude and ended with laughter.",
        createdAt: "2026-12-10T10:00:00.000Z",
      },
      {
        id: "sample-trib-2",
        authorName: "Choir & Men's Fellowship (Sample Entry)",
        relationshipCategory: "church_community",
        message:
          "A dependable elder who arrived early, welcomed visitors warmly, and supported quiet acts of service throughout the parish.",
        createdAt: "2026-12-12T15:30:00.000Z",
      },
      {
        id: "sample-trib-3",
        authorName: "The Balogun In-Laws (Sample Entry)",
        relationshipCategory: "in_laws",
        message:
          "Thank you for always treating our children as your own. May your gentle soul rest peacefully.",
        createdAt: "2026-12-14T08:45:00.000Z",
      },
    ],
  },
  {
    id: "sample-obituary-02",
    slug: "sample-ezenwa-nnamdi-okeke",
    fullName: "Nze Nnamdi Okeke",
    honorific: "Transition to Eternal Rest — Sample Programme",
    lifeSpan: "1951 – 2026",
    faithTradition: "traditional",
    cityLocation: "Ekiti → Enugu Corridor (Sample)",
    announcementSummary:
      "Demonstrates interstate repatriation coordination paired with traditional compound rites, elder consultations, and diaspora tribute collection.",
    serviceDateLabel: "Fri 22 Jan – Sat 23 Jan 2027 (Sample)",
    venueSummary: "Ancestral Compound, Udi LGA, Enugu State (Sample Venue)",
    dressCodeNote:
      "Traditional white/wine attire optional for age-grade & in-law processions (sample note).",
    livestreamUrl: null,
    rsvpContactLabel: "Diaspora & Hometown Desk — Via WhatsApp",
    isSample: true,
    orderOfService: [
      {
        stage: "Interstate Hearse Departure (Ekiti Hub)",
        dateTime: "Thursday, 21 Jan 2027 · 5:00 AM",
        location: "Aturamu Departure Bay → Enugu Corridor",
        notes: "Accompanied by embalming certificate and LGA transit permit.",
      },
      {
        stage: "Compound Arrival & Evening Vigil",
        dateTime: "Thursday, 21 Jan 2027 · Evening",
        location: "Ancestral Compound, Udi (Sample Venue)",
        notes: "Reception by elders council and extended family.",
      },
      {
        stage: "Traditional Procession, Requiem & Interment",
        dateTime: "Friday, 22 Jan 2027 · 9:30 AM",
        location: "Village Arena & Compound Vault (Sample Venue)",
        notes: "In-laws greetings, tribute reading, and graveside committal.",
      },
    ],
    tributes: [
      {
        id: "sample-trib-4",
        authorName: "Umuada & Elders Council (Sample Entry)",
        relationshipCategory: "church_community",
        message:
          "He stood for fairness during every land and family discussion. His voice brought calm to difficult meetings.",
        createdAt: "2026-12-11T12:15:00.000Z",
      },
    ],
  },
  {
    id: "sample-obituary-03",
    slug: "sample-alhaja-rasheedat-lawal",
    fullName: "Alhaja Rasheedat Lawal",
    honorific: "Janazah Notice — Sample Programme",
    lifeSpan: "1949 – 2026",
    faithTradition: "islamic",
    cityLocation: "Ado-Ekiti, Ekiti State (Sample)",
    announcementSummary:
      "Demonstrates a rapid-release Islamic notice prioritizing clear Janazah prayer time, mosque venue, and prompt burial ground directions.",
    serviceDateLabel: "Same-Day / Rapid-Release Format (Sample)",
    venueSummary: "Central Mosque Grounds → Muslim Cemetery (Sample Venue)",
    dressCodeNote: "Modest attire requested for Janazah prayers (sample note).",
    livestreamUrl: null,
    rsvpContactLabel: "Family Liaison — Via WhatsApp",
    isSample: true,
    orderOfService: [
      {
        stage: "Hospital Release & Transfer",
        dateTime: "Priority Release Window (Sample)",
        location: "Designated Hospital → Ghusl Room",
        notes: "Rapid release prioritized without routine delay.",
      },
      {
        stage: "Salat al-Janazah",
        dateTime: "Immediately Following Asr Prayer (Sample)",
        location: "Ado-Ekiti Central Mosque (Sample Venue)",
        notes: "Share card directly in family WhatsApp groups for prompt attendance.",
      },
      {
        stage: "Burial & Fidau Prayer Note",
        dateTime: "Promptly After Janazah (Sample)",
        location: "Muslim Burial Ground (Sample Venue)",
        notes: "Family prayers follow per Imam guidance.",
      },
    ],
    tributes: [
      {
        id: "sample-trib-5",
        authorName: "Colleagues & Neighbours (Sample Entry)",
        relationshipCategory: "colleagues_friends",
        message:
          "Always generous to students and young families in the neighbourhood. May Allah grant her Al-Jannah Firdaus.",
        createdAt: "2026-12-13T16:00:00.000Z",
      },
    ],
  },
];

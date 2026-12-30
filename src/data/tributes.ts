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
 * No database required — add real family notices here when ready to publish.
 */
export const sampleObituaries: ObituaryNotice[] = [];

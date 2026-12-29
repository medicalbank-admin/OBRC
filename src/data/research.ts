export type RecordState = "Registered Protocol" | "Manuscript" | "Journal Publication";

export type ResearchRecord = {
  slug: string;
  title: string;
  summary: string;
  /** Optional structured abstract sections, displayed in the supplied order. */
  abstractSections?: { label: string; text: string }[];
  type: string;
  state: RecordState;
  year: number;
  dateDeposited?: string;
  datePublished?: string;
  dateModified?: string;
  version?: string;
  keywords: string[];
  doi?: string;
  obrcId: string;
  licence?: string;
  authors: string[];
  affiliations?: string[];
  /** One-based affiliation numbers for each author, e.g. [[1], [1,2], [2]]. */
  authorAffiliations?: number[][];
  files?: { name: string; size: string; type: string; url?: string }[];
  sourceUrl?: string;
  sourceName?: string;
  peerReviewReport?: string;
  journalName?: string;
  journalVolume?: string;
  journalIssue?: string;
  pageRange?: string;
  editor?: string;
  reviewDates?: string;
  conflictOfInterest?: string;
};

export const researchRecords: ResearchRecord[] = [];

export const recordStates: RecordState[] = [
  "Registered Protocol",
  "Manuscript",
  "Journal Publication"
];

export const researchTypes = [
  "All types",
  "Original research",
  "Review article",
  "Scoping review",
  "Systematic review",
  "Case report",
  "Dataset"
];

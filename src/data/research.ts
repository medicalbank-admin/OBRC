export type RecordState = "Registered Protocol" | "Manuscript" | "Journal Publication";

export type ResearchRecord = {
  slug: string;
  title: string;
  summary: string;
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
  files?: { name: string; size: string; type: string }[];
  peerReviewReport?: string;
  journalName?: string;
  editor?: string;
  reviewDates?: string;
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

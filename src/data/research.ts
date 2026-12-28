export type ResearchRecord = {
  slug: string;
  title: string;
  summary: string;
  type: string;
  status: "Registered protocol" | "Repository deposit" | "Journal published";
  year: number;
  keywords: string[];
  identifier?: string;
  identifierLabel?: string;
  authors: string[];
};

export const researchRecords: ResearchRecord[] = [
  {
    slug: "research-engagement-undergraduate-medical-students-pakistan",
    title: "Research Engagement Among Undergraduate Medical Students in Pakistan",
    summary: "A scoping review examining research engagement among undergraduate medical students in Pakistan. This record identifies the publicly registered review and links to its registration; it does not represent a journal publication or an OBRC peer-review decision.",
    type: "Scoping review",
    status: "Registered protocol",
    year: 2026,
    keywords: ["medical education", "research engagement", "Pakistan", "undergraduate medical students", "scoping review"],
    identifier: "10.17605/OSF.IO/78XHP",
    identifierLabel: "OSF registration",
    authors: []
  }
];

export const researchTypes = [
  "All types",
  "Original research",
  "Review article",
  "Scoping review",
  "Systematic review",
  "Study protocol",
  "Case report",
  "Dataset"
];

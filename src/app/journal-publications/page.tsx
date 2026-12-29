import type { Metadata } from "next";
import Link from "next/link";
import { researchRecords } from "@/data/research";
import { PubmedResultList } from "@/components/repository-ui";

export const metadata: Metadata = {
  title: "Journal Publications | OBRC",
  description: "Journal articles that have completed OBRC peer review and editorial acceptance."
};

export default function JournalPublicationsPage() {
  const records = researchRecords.filter(record => record.state === "Journal Publication");
  return (
    <main className="page-main">
      <div className="page-content">
        <p className="page-eyebrow">SCHOLARLY WORK / OBRC JOURNAL</p>
        <h1>Journal Publications</h1>
        <p className="page-lead">
          This catalogue is reserved for articles that have completed the
          OBRC journal peer-review process and received editorial acceptance.
          A record is listed here only after those requirements are met.
        </p>
        <p className="admin-publication-note">
          Manuscripts and journal publications are published by OBRC
          administrators. Public submission is not available.
        </p>
        <section className="content-section" aria-labelledby="journal-results">
          <h2 id="journal-results">Published journal articles</h2>
          <div className="results-toolbar">
            <span className="results-count">{records.length} {records.length === 1 ? "publication" : "publications"}</span>
            <span className="toolbar-controls">Record state: Journal Publication</span>
          </div>
          {records.length ? (
            <PubmedResultList records={records} />
          ) : (
            <p className="result-empty">
              No journal publications are currently listed. Articles will
              appear here only after completion of OBRC journal peer review
              and editorial acceptance.
            </p>
          )}
        </section>
        <p><Link href="/research">Browse all OBRC records</Link></p>
      </div>
    </main>
  );
}

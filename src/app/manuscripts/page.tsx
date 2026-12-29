import type { Metadata } from "next";
import Link from "next/link";
import { researchRecords } from "@/data/research";
import { PubmedResultList } from "@/components/repository-ui";

export const metadata: Metadata = {
  title: "Manuscripts | OBRC",
  description: "Manuscripts published by the Open BioMedical Research Circle."
};

export default function ManuscriptsPage() {
  const records = researchRecords.filter(record => record.state === "Manuscript");
  return (
    <main className="page-main">
      <div className="page-content">
        <p className="page-eyebrow">SCHOLARLY WORK / OBRC RECORDS</p>
        <h1>Manuscripts</h1>
        <p className="page-lead">
          This catalogue lists research manuscripts published by OBRC
          administrators. An OBRC-published manuscript is a distinct record
          category and is not a peer-reviewed journal publication.
        </p>
        <p className="admin-publication-note">
          Manuscripts and journal publications are published by OBRC
          administrators. Public submission is not available.
        </p>
        <section className="content-section" aria-labelledby="manuscript-results">
          <h2 id="manuscript-results">Manuscript records</h2>
          <div className="results-toolbar">
            <span className="results-count">{records.length} {records.length === 1 ? "manuscript" : "manuscripts"}</span>
            <span className="toolbar-controls">Record state: Manuscript</span>
          </div>
          {records.length ? (
            <PubmedResultList records={records} />
          ) : (
            <p className="result-empty">
              No manuscripts have been published in the OBRC catalogue yet.
              Records will appear here only after publication by OBRC
              administrators.
            </p>
          )}
        </section>
        <p><Link href="/research">Browse all OBRC records</Link></p>
      </div>
    </main>
  );
}

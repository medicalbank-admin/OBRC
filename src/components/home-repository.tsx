"use client";

import { useMemo, useState } from "react";
import { researchRecords } from "@/data/research";
import { RecordTable, type TableRecord } from "@/components/repository-ui";

const records: TableRecord[] = researchRecords.map(record => ({
  slug: record.slug,
  title: record.title,
  authors: record.authors,
  state: record.state,
  date: record.dateDeposited ?? "Not recorded",
  identifier: record.identifier,
  identifierUrl: record.identifier ? `https://doi.org/${record.identifier}` : undefined
}));

export function HomeRepository() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const visible = useMemo(() => {
    const q = submitted.trim().toLowerCase();
    if (!q) return records;
    return records.filter(record => [record.title, ...record.authors, record.state, record.identifier ?? ""].join(" ").toLowerCase().includes(q));
  }, [submitted]);
  const count = researchRecords.length;
  const counts = {
    protocol: researchRecords.filter(r => r.state === "Registration Protocol").length,
    archive: researchRecords.filter(r => r.state === "Repository Archive").length,
    publication: researchRecords.filter(r => r.state === "Journal Publication").length
  };

  return <>
    <div className="home-stats" aria-label="Repository record counts">
      <div className="home-stat"><strong>{count}</strong><span>Total public records</span></div>
      <div className="home-stat"><strong>{counts.protocol}</strong><span>Registration Protocol</span></div>
      <div className="home-stat"><strong>{counts.archive}</strong><span>Repository Archive</span></div>
      <div className="home-stat"><strong>{counts.publication}</strong><span>Journal Publication</span></div>
    </div>
    <form className="home-search" role="search" onSubmit={event => { event.preventDefault(); setSubmitted(query); }}>
      <label className="sr-only" htmlFor="home-record-search">Search repository records</label>
      <input id="home-record-search" className="input" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by title, author, state or DOI" />
      <button className="button button-primary" type="submit">Search</button>
    </form>
    <div className="home-section">
      <h2>Recent records</h2>
      <p className="metadata">Showing {visible.length} of {count} public record{count === 1 ? "" : "s"}. The repository currently contains fewer than five records.</p>
      {visible.length ? <RecordTable records={visible.slice(0,5)} /> : <p className="empty-state">No records match this search. Try another term or browse the <a href="/OBRC/research/">repository listing</a>.</p>}
    </div>
  </>;
}

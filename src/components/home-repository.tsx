"use client";

import { useMemo, useState } from "react";
import { researchRecords } from "@/data/research";
import { FilterGroup, PubmedResultList } from "@/components/repository-ui";

export function HomeRepository() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [states, setStates] = useState<string[]>([]);
  const [sort, setSort] = useState("Most recent");
  const visible = useMemo(() => {
    const q = submitted.trim().toLowerCase();
    const filtered = researchRecords.filter(record => {
      const matchesQuery = !q || [record.title, ...record.authors, record.state, record.identifier ?? "", ...record.keywords].join(" ").toLowerCase().includes(q);
      const matchesState = !states.length || states.includes(record.state);
      return matchesQuery && matchesState;
    });
    return [...filtered].sort((a,b) => sort === "First author" ? (a.authors[0] ?? "").localeCompare(b.authors[0] ?? "") : sort === "Most recent" ? b.year - a.year : 0);
  }, [submitted, states, sort]);
  const total = researchRecords.length;
  const stateOptions = ["Registration Protocol", "Repository Archive", "Journal Publication"];
  const toggleState = (value: string, checked: boolean) => setStates(current => checked ? [...current, value] : current.filter(item => item !== value));
  return <>
    <div className="filter-rail" aria-label="Record filters">
      <FilterGroup title="Record state" name="state" options={stateOptions} selected={states} onChange={toggleState} />
      <FilterGroup title="Date deposited" name="date" options={["Last 12 months", "Last 5 years", "Custom range"]} />
      <FilterGroup title="Availability" name="availability" options={["Has DOI", "Has files"]} />
    </div>
    <section className="results-column" aria-labelledby="recent-records-heading">
      <p className="platform-statement">OBRC is an independent initiative that catalogues biomedical, health and related life sciences research records. Each record is labelled according to its documented status and linked to its source where available.</p>
      <h1 id="recent-records-heading">Most recent records</h1>
      <form className="sr-only" role="search" onSubmit={event => { event.preventDefault(); setSubmitted(query); }}>
        <label htmlFor="homepage-record-query">Search OBRC records</label>
        <input id="homepage-record-query" value={query} onChange={event => setQuery(event.target.value)} />
      </form>
      <div className="results-toolbar">
        <div className="results-count">{visible.length} {visible.length === 1 ? "result" : "results"}{submitted ? ` for “${submitted}”` : ""}</div>
        <div className="toolbar-controls">
          <label>Sort
            <select value={sort} onChange={event => setSort(event.target.value)}>
              <option>Best match</option><option>Most recent</option><option>First author</option>
            </select>
          </label>
          <label>Format
            <select defaultValue="Summary"><option>Summary</option><option>Abstract</option></select>
          </label>
        </div>
      </div>
      <PubmedResultList records={visible.slice(0,10)} />
    </section>
  </>;
}

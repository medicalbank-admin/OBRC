"use client";

import { useMemo, useState } from "react";
import { recordStates, researchRecords } from "@/data/research";
import { FilterGroup, PubmedResultList } from "@/components/repository-ui";

export function HomeRepository() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [states, setStates] = useState<string[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);
  const [sort, setSort] = useState("Most recent");
  const [format, setFormat] = useState("Summary");

  const visible = useMemo(() => {
    const q = submitted.trim().toLowerCase();
    const filtered = researchRecords.filter(record => {
      const matchesQuery = !q || [record.title, ...record.authors, record.state, record.doi ?? "", record.obrcId ?? "", ...record.keywords].join(" ").toLowerCase().includes(q);
      const matchesState = !states.length || states.includes(record.state);
      const date = record.dateDeposited ?? record.datePublished;
      const matchesDate = !dates.length || dates.includes("Custom range") || (date && (dates.includes("Last 12 months") ? date >= "2025-12-29" : date >= "2021-12-29"));
      const matchesAvailability = !availability.length || availability.every(item => item === "Has DOI" ? Boolean(record.doi) : item === "Has files" ? Boolean(record.files?.length) : item === "Has peer review report" ? record.state === "Journal Publication" : true);
      return matchesQuery && matchesState && matchesDate && matchesAvailability;
    });
    return [...filtered].sort((a,b) => sort === "First author" ? (a.authors[0] ?? "").localeCompare(b.authors[0] ?? "") : sort === "Most recent" ? (b.dateDeposited ?? b.datePublished ?? "").localeCompare(a.dateDeposited ?? a.datePublished ?? "") : 0);
  }, [submitted, states, dates, availability, sort]);

  const toggle = (setter: (fn: (current: string[]) => string[]) => void) => (value: string, checked: boolean) =>
    setter(current => checked ? [...current, value] : current.filter(item => item !== value));

  return <>
    <aside className="filter-rail" aria-label="Record filters">
      <FilterGroup title="Record state" name="state" options={recordStates} selected={states} onChange={toggle(setStates)} />
      <FilterGroup title="Date" name="date" options={["Last 12 months", "Last 5 years", "Custom range"]} selected={dates} onChange={toggle(setDates)} />
      <FilterGroup title="Availability" name="availability" options={["Has DOI", "Has files", "Has peer review report"]} selected={availability} onChange={toggle(setAvailability)} />
    </aside>
    <section className="results-column" aria-labelledby="recent-records-heading">
      <p className="platform-statement">OBRC registers research protocols and publishes manuscripts and journal articles in biomedical, health and related life sciences. Each record displays its publication state and available identifiers.</p>
      <h1 id="recent-records-heading">Most recent records</h1>
      <form className="home-search" role="search" onSubmit={event => { event.preventDefault(); setSubmitted(query); }}>
        <label htmlFor="homepage-record-query">Search within records</label>
        <input id="homepage-record-query" value={query} onChange={event => setQuery(event.target.value)} placeholder="Title, author, keyword or DOI" />
        <button className="button" type="submit">Search</button>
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
            <select value={format} onChange={event => setFormat(event.target.value)}>
              <option>Summary</option><option>Abstract</option>
            </select>
          </label>
        </div>
      </div>
      <PubmedResultList records={visible.slice(0,10)} />
    </section>
  </>;
}

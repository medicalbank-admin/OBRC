"use client";

import { useMemo, useState } from "react";
import { recordStates, researchRecords } from "@/data/research";
import { FilterGroup, PubmedResultList } from "@/components/repository-ui";

export function HomeRepository() {
  const [states, setStates] = useState<string[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sort, setSort] = useState("Most recent");
  const [format, setFormat] = useState("Summary");

  const visible = useMemo(() => {
    const now = new Date();
    const twelveMonthsAgo = new Date(now);
    twelveMonthsAgo.setFullYear(twelveMonthsAgo.getFullYear() - 1);
    const fiveYearsAgo = new Date(now);
    fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);
    const filtered = researchRecords.filter(record => {
      const matchesState = !states.length || states.includes(record.state);
      const date = record.dateDeposited ?? record.datePublished;
      const matchesDate = !dates.length || (
        dates.includes("Last 12 months") && Boolean(date && date >= twelveMonthsAgo.toISOString().slice(0,10))
      ) || (
        dates.includes("Last 5 years") && Boolean(date && date >= fiveYearsAgo.toISOString().slice(0,10))
      ) || (
        dates.includes("Custom range") && Boolean(date) && (!dateFrom || date! >= dateFrom) && (!dateTo || date! <= dateTo)
      );
      const matchesAvailability = !availability.length || availability.every(item =>
        item === "Has DOI" ? Boolean(record.doi) :
        item === "Has files" ? Boolean(record.files?.length) :
        item === "Has peer review report" ? Boolean(record.peerReviewReport) : true
      );
      return matchesState && matchesDate && matchesAvailability;
    });
    return [...filtered].sort((a,b) => sort === "First author" ? (a.authors[0] ?? "").localeCompare(b.authors[0] ?? "") : sort === "Most recent" ? (b.dateDeposited ?? b.datePublished ?? "").localeCompare(a.dateDeposited ?? a.datePublished ?? "") : 0);
  }, [states, dates, availability, dateFrom, dateTo, sort]);

  const toggle = (setter: (fn: (current: string[]) => string[]) => void) => (value: string, checked: boolean) =>
    setter(current => checked ? [...current, value] : current.filter(item => item !== value));

  return <>
    <aside className="filter-rail" aria-label="Record filters">
      <FilterGroup title="Record state" name="state" options={recordStates} selected={states} onChange={toggle(setStates)} />
      <FilterGroup title="Date" name="date" options={["Last 12 months", "Last 5 years", "Custom range"]} selected={dates} onChange={toggle(setDates)} />
      {dates.includes("Custom range") && <div className="date-range-controls">
        <label htmlFor="date-from">From date</label>
        <input id="date-from" type="date" value={dateFrom} onChange={event => setDateFrom(event.target.value)} />
        <label htmlFor="date-to">To date</label>
        <input id="date-to" type="date" value={dateTo} onChange={event => setDateTo(event.target.value)} />
      </div>}
      <FilterGroup title="Availability" name="availability" options={["Has DOI", "Has files", "Has peer review report"]} selected={availability} onChange={toggle(setAvailability)} />
    </aside>
    <section className="results-column" aria-labelledby="recent-records-heading">
      <p className="platform-statement">OBRC registers research protocols and publishes manuscripts and journal articles in biomedical, health and related life sciences. Each record displays its publication state and available identifiers.</p>
      <h1 id="recent-records-heading">Most recent records</h1>
      <div className="results-toolbar">
        <div className="results-count">{visible.length} {visible.length === 1 ? "result" : "results"}</div>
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
      <PubmedResultList records={visible.slice(0,10)} format={format as "Summary" | "Abstract"} />
    </section>
  </>;
}

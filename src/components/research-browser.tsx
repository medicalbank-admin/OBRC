"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { recordStates, researchRecords, researchTypes } from "@/data/research";
import { PubmedResultList } from "@/components/repository-ui";

export function ResearchBrowser() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [state, setState] = useState("All states");
  useEffect(() => { const initialQuery = new URLSearchParams(window.location.search).get("q"); if (initialQuery) setQuery(initialQuery); }, []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchRecords.filter(record => {
      const matchesQuery = !q || [record.title, record.summary, ...record.keywords, ...record.authors, record.doi ?? "", record.obrcId ?? ""].join(" ").toLowerCase().includes(q);
      const matchesType = type === "All types" || record.type.toLowerCase() === type.toLowerCase();
      const matchesState = state === "All states" || record.state === state;
      return matchesQuery && matchesType && matchesState;
    });
  }, [query, type, state]);

  return <div className="site-layout">
    <aside className="filter-rail" aria-label="Record filters">
      <section className="filter-group">
        <h2>Record state</h2>
        {recordStates.map(item => <label className="filter-option" key={item}><input type="radio" name="record-state" checked={state === item} onChange={() => setState(item)} /><span>{item}</span></label>)}
        <label className="filter-option"><input type="radio" name="record-state" checked={state === "All states"} onChange={() => setState("All states")} /><span>All states</span></label>
      </section>
      <section className="filter-group">
        <h2>Record type</h2>
        <label className="form-label" htmlFor="record-type">Type</label>
        <select id="record-type" value={type} onChange={event => setType(event.target.value)}>{researchTypes.map(item => <option key={item}>{item}</option>)}</select>
      </section>
    </aside>
    <section className="results-column" aria-labelledby="records-heading">
      <h1 id="records-heading">Records</h1>
      <form className="home-search" role="search" onSubmit={event => event.preventDefault()}>
        <label htmlFor="records-query">Search records</label>
        <input id="records-query" value={query} onChange={event => setQuery(event.target.value)} placeholder="Title, author, keyword or DOI" />
      </form>
      <div className="results-toolbar"><span className="results-count">{results.length} {results.length === 1 ? "result" : "results"}{query ? ` for “${query}”` : ""}</span><span className="toolbar-controls">Summary</span></div>
      <PubmedResultList records={results} />
      <p className="admin-publication-note">Manuscripts and journal publications are published by OBRC administrators. Public submission is not available. <Link href="/contact">Contact OBRC</Link> for enquiries.</p>
    </section>
  </div>;
}

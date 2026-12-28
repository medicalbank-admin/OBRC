"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { researchRecords, researchTypes } from "@/data/research";
import { StateBadge } from "@/components/repository-ui";

export function ResearchBrowser() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [state, setState] = useState("All states");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchRecords.filter(record => {
      const matchesQuery = !q || [record.title, record.summary, ...record.keywords, ...record.authors, record.identifier ?? ""].join(" ").toLowerCase().includes(q);
      const matchesType = type === "All types" || record.type.toLowerCase() === type.toLowerCase();
      const matchesState = state === "All states" || record.state === state;
      return matchesQuery && matchesType && matchesState;
    });
  }, [query, type, state]);

  return <div className="container">
    <div className="repository-toolbar">
      <div><p className="eyebrow">Repository catalogue</p><h2 className="content-title">Research records</h2></div>
      <span className="repository-status">{researchRecords.length} public record{researchRecords.length === 1 ? "" : "s"}</span>
    </div>
    <div className="repository-filters">
      <label className="repository-search"><Search size={17} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only">Search research records</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search title, keyword, author or DOI" /></label>
      <label className="repository-select"><SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only">Filter by research type</span><select value={type} onChange={e => setType(e.target.value)}>{researchTypes.map(item => <option key={item}>{item}</option>)}</select></label>
      <label className="repository-select"><span className="sr-only">Filter by record state</span><select value={state} onChange={e => setState(e.target.value)}><option>All states</option><option>Registration Protocol</option><option>Repository Archive</option><option>Journal Publication</option></select></label>
    </div>
    <p className="results-count">Showing {results.length} of {researchRecords.length} records</p>
    {results.length ? <div className="research-results">{results.map(record => <article className="research-record" key={record.slug}>
      <div className="record-meta"><span>{record.type}</span><span>{record.year}</span></div>
      <h3><Link href={`/research/${record.slug}`}>{record.title}</Link></h3>
      <p>{record.summary}</p>
      <div className="record-bottom"><StateBadge state={record.state} /><Link className="underlined-link" href={`/research/${record.slug}`}>View record <ArrowUpRight size={15} strokeWidth={1.5}/></Link></div>
    </article>)}</div> : <div className="empty-state"><h3>No matching records</h3><p>No records match these terms and filters. Adjust the search or return to the full repository listing.</p><button className="text-button" type="button" onClick={() => {setQuery("");setType("All types");setState("All states");}}>Clear filters</button></div>}
    <div className="callout"><p><strong>Record states:</strong> Registration Protocol, Repository Archive and Journal Publication are distinct. An archive record does not represent a journal publication or a peer-review decision.</p></div>
  </div>;
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, FileText } from "lucide-react";
import { researchRecords, researchTypes } from "@/data/research";

export function ResearchBrowser() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [status, setStatus] = useState("All statuses");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchRecords.filter((record) => {
      const matchesQuery = !q || [record.title, record.summary, ...record.keywords, ...record.authors].join(" ").toLowerCase().includes(q);
      const matchesType = type === "All types" || record.type.toLowerCase() === type.toLowerCase();
      const matchesStatus = status === "All statuses" || record.status === status;
      return matchesQuery && matchesType && matchesStatus;
    });
  }, [query, type, status]);

  return (
    <div className="container">
      <div className="repository-toolbar">
        <div><p className="eyebrow">EXPLORE THE COLLECTION</p><h2 className="content-title">Research and scholarly outputs</h2></div>
        <span className="repository-status">{researchRecords.length} public record{researchRecords.length === 1 ? "" : "s"}</span>
      </div>
      <div className="repository-filters">
        <label className="repository-search"><Search size={18} /><span className="sr-only">Search research records</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, keyword or author" /></label>
        <label className="repository-select"><SlidersHorizontal size={16}/><span className="sr-only">Filter by research type</span><select value={type} onChange={(e) => setType(e.target.value)}>{researchTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="repository-select"><span className="sr-only">Filter by record status</span><select value={status} onChange={(e) => setStatus(e.target.value)}><option>All statuses</option><option>Registered protocol</option><option>Repository deposit</option><option>Journal published</option></select></label>
      </div>
      <p className="results-count">Showing {results.length} of {researchRecords.length} records</p>
      {results.length ? <div className="research-results">{results.map((record) => <article className="research-record" key={record.slug}>
        <div className="record-meta"><span>{record.type}</span><span>{record.year}</span></div>
        <h3><Link href={`/research/${record.slug}`}>{record.title}</Link></h3>
        <p>{record.summary}</p>
        <div className="record-bottom"><span className="record-status">{record.status}</span><Link className="underlined-link" href={`/research/${record.slug}`}>View record <ArrowUpRight size={15}/></Link></div>
      </article>)}</div> : <div className="empty-state"><div className="empty-icon"><FileText size={25}/></div><h3>No matching records</h3><p>Try another title, keyword or filter. The repository only displays records that have been intentionally added and checked.</p><button className="text-button" onClick={() => {setQuery("");setType("All types");setStatus("All statuses");}}>Clear filters</button></div>}
      <div className="callout"><p><strong>Record integrity:</strong> A registration is not a completed study or journal publication. “Repository deposit” means an item is archived by OBRC; deposit alone does not constitute peer review.</p></div>
    </div>
  );
}

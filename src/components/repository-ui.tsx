import Link from "next/link";
import type { RecordState, ResearchRecord } from "@/data/research";

export type { RecordState };

export function StateBadge({ state }: { state: RecordState }) {
  const variant = state === "Registered Protocol" ? "protocol" : state === "Manuscript" ? "manuscript" : "publication";
  return <span className={`state-badge state-badge--${variant}`}>{state}</span>;
}

export function RecordCaveat({ state }: { state: RecordState }) {
  const text = state === "Registered Protocol"
    ? "This is a registered protocol. It has not completed peer review and is not a journal publication."
    : state === "Manuscript"
      ? "This manuscript was published by OBRC. It has not completed peer review and is not a journal publication."
      : "This article has completed OBRC journal peer review and editorial acceptance.";
  return <p className="record-caveat">{text}</p>;
}

export function PubmedResult({ record, format = "Summary" }: { record: ResearchRecord; format?: "Summary" | "Abstract" }) {
  const doiUrl = record.doi ? (record.doi.startsWith("http") ? record.doi : `https://doi.org/${record.doi}`) : null;
  const recordDate = record.dateDeposited ?? record.datePublished ?? "date not recorded";
  return <li className="result-item">
    <input className="result-checkbox" type="checkbox" aria-label={`Select ${record.title}`} />
    <div>
      <Link className="result-title" href={`/record?slug=${encodeURIComponent(record.slug)}`}>{record.title}</Link>
      <p className="result-authors">{record.authors.length ? record.authors.join(", ") : "Authors not listed."}</p>
      <p className="result-citation">Open BioMedical Research Circle; {record.state}; {recordDate}; version {record.version ?? "not recorded"}.</p>
      <div className="result-identifiers">
        <StateBadge state={record.state} />
        <span>DOI: {doiUrl ? <a href={doiUrl} target="_blank" rel="noreferrer">{doiUrl}</a> : "not assigned"}</span>
        <span>OBRC ID: {record.obrcId ?? "not assigned"}</span>
      </div>
      {format === "Abstract" && <p className="result-abstract">{record.summary}</p>}
      <RecordCaveat state={record.state} />
    </div>
  </li>;
}

export function PubmedResultList({ records, format = "Summary" }: { records: ResearchRecord[]; format?: "Summary" | "Abstract" }) {
  if (!records.length) return <p className="result-empty">No public records are currently listed in this catalogue.</p>;
  return <ol className="result-list">{records.map(record => <PubmedResult key={record.slug} record={record} format={format} />)}</ol>;
}

type FilterGroupProps = { title: string; options: string[]; name: string; onChange?: (value: string, checked: boolean) => void; selected?: string[] };
export function FilterGroup({ title, options, name, onChange, selected = [] }: FilterGroupProps) {
  return <section className="filter-group">
    <h2>{title}</h2>
    <div className="filter-options">
      {options.map(option => <label className="filter-option" key={option}>
        <input type="checkbox" name={name} value={option} checked={selected.includes(option)} onChange={event => onChange?.(option, event.target.checked)} />
        <span>{option}</span>
      </label>)}
    </div>
  </section>;
}

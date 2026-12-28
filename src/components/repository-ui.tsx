import Link from "next/link";
import type { ResearchRecord } from "@/data/research";

export type RecordState = ResearchRecord["state"];

export function StateBadge({ state }: { state: RecordState }) {
  const variant = state === "Repository Archive" ? "archive" : state === "Journal Publication" ? "publication" : "protocol";
  return <span className={`state-badge state-badge--${variant}`}>{state}</span>;
}

export function PubmedResult({ record }: { record: ResearchRecord }) {
  const doiUrl = record.identifier ? (record.identifier.startsWith("http") ? record.identifier : `https://doi.org/${record.identifier}`) : null;
  return <li className="result-item">
    <input className="result-checkbox" type="checkbox" aria-label={`Select ${record.title}`} />
    <div>
      <Link className="result-title" href={`/research/${record.slug}`}>{record.title}</Link>
      <p className="result-authors">{record.authors.length ? record.authors.join(", ") : "Authors not listed in this catalogue entry."}</p>
      <p className="result-citation">Open BioMedical Research Circle; {record.state}; date deposited: {record.dateDeposited ?? "not recorded"}; version: not recorded.</p>
      <div className="result-identifiers">
        <StateBadge state={record.state} />
        <span>DOI: {doiUrl ? <a href={doiUrl} target="_blank" rel="noreferrer">{doiUrl}</a> : "not assigned"}</span>
        <span>OBRC ID: not assigned</span>
      </div>
      {record.state === "Repository Archive" && <p className="archive-caveat">This record is not a journal publication and has not been peer reviewed.</p>}
    </div>
  </li>;
}

export function PubmedResultList({ records }: { records: ResearchRecord[] }) {
  if (!records.length) return <p className="result-empty">No records match the current search or filters.</p>;
  return <ol className="result-list">{records.map(record => <PubmedResult key={record.slug} record={record} />)}</ol>;
}

type FilterGroupProps = { title: string; options: string[]; name: string; onChange?: (value: string, checked: boolean) => void; selected?: string[] };
export function FilterGroup({ title, options, name, onChange, selected = [] }: FilterGroupProps) {
  return <section className="filter-group">
    <h2>{title}</h2>
    <div className="filter-options">
      {options.map((option, index) => <label className="filter-option" key={option}>
        <input type="checkbox" name={name} value={option} checked={selected.includes(option)} onChange={event => onChange?.(option, event.target.checked)} />
        <span>{option}</span>
      </label>)}
    </div>
  </section>;
}

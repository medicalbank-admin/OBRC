import Link from "next/link";

export type RecordState = "Registration Protocol" | "Repository Archive" | "Journal Publication";

export function StateBadge({ state }: { state: RecordState }) {
  const variant = state === "Repository Archive" ? "archive" : state === "Journal Publication" ? "publication" : "protocol";
  return <span className={`state-badge state-badge--${variant}`}>{state}</span>;
}

export type TableRecord = {
  slug: string;
  title: string;
  authors: string[];
  state: RecordState;
  date: string;
  identifier?: string;
  identifierUrl?: string;
};

export function RecordTable({ records }: { records: TableRecord[] }) {
  return <div className="record-table-wrap">
    <table className="record-table">
      <thead><tr>
        <th scope="col">Title</th><th scope="col">Author(s)</th><th scope="col">State</th><th scope="col">Date</th><th scope="col">Identifier</th>
      </tr></thead>
      <tbody>{records.map(record => <tr key={record.slug}>
        <td className="record-title"><Link href={`/research/${record.slug}`}>{record.title}</Link></td>
        <td>{record.authors.length ? record.authors.join("; ") : "Not listed"}</td>
        <td><StateBadge state={record.state} /></td>
        <td>{record.date}</td>
        <td>{record.identifier && record.identifierUrl ? <a href={record.identifierUrl} target="_blank" rel="noreferrer">{record.identifier}</a> : "Not assigned"}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

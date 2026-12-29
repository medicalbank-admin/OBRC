import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { researchRecords } from "@/data/research";
import { RecordCaveat, StateBadge } from "@/components/repository-ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return researchRecords.map(record => ({ slug: record.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const record = researchRecords.find(item => item.slug === slug);
  return { title: record?.title ?? "Research record" };
}

export default async function ResearchRecordPage({ params }: Props) {
  const { slug } = await params;
  const record = researchRecords.find(item => item.slug === slug);
  if (!record) notFound();

  const doiUrl = record.doi ? (record.doi.startsWith("http") ? record.doi : `https://doi.org/${record.doi}`) : null;
  const date = record.dateDeposited ?? record.datePublished ?? "Not recorded";
  const citation = `${record.authors.join(", ") || "Authors not listed"}. ${record.title}. Open BioMedical Research Circle. ${record.state}. ${date}.`;

  return <main className="page-main">
    <p><Link href="/research">Back to records</Link></p>
    <h1>{record.title}</h1>
    <p>{record.authors.length ? record.authors.join(", ") : "Authors not listed."}</p>
    {record.affiliations?.length ? <p>{record.affiliations.join("; ")}</p> : null}
    <p><StateBadge state={record.state} /></p>
    <RecordCaveat state={record.state} />
    {record.state === "Registered Protocol" && <p className="obrc-id-prominent">OBRC unique ID: {record.obrcId ?? "Not assigned"}</p>}
    <section className="content-section">
      <h2>Record information</h2>
      <dl className="record-definition">
        <div><dt>Record state</dt><dd><StateBadge state={record.state} /></dd></div>
        <div><dt>Date deposited or published</dt><dd>{date}</dd></div>
        <div><dt>Date modified</dt><dd>{record.dateModified ?? "Not recorded"}</dd></div>
        <div><dt>Version</dt><dd>{record.version ?? "Not recorded"}</dd></div>
        <div><dt>DOI</dt><dd>{doiUrl ? <a href={doiUrl} target="_blank" rel="noreferrer">{doiUrl}</a> : "Not assigned"}</dd></div>
        <div><dt>Licence</dt><dd>{record.licence ?? "Not stated"}</dd></div>
        <div><dt>OBRC ID</dt><dd>{record.obrcId ?? "Not assigned"}</dd></div>
        {record.state === "Journal Publication" && <>
          <div><dt>Journal</dt><dd>{record.journalName ?? "Not recorded"}</dd></div>
          <div><dt>Editor</dt><dd>{record.editor ?? "Not recorded"}</dd></div>
          <div><dt>Review dates</dt><dd>{record.reviewDates ?? "Not recorded"}</dd></div>
        </>}
      </dl>
    </section>
    <section className="content-section content-narrow">
      <h2>Abstract</h2>
      <p>{record.summary}</p>
    </section>
    <section className="content-section">
      <h2>Cite this record</h2>
      <p className="citation-text">{citation}</p>
    </section>
    <section className="content-section">
      <h2>Files</h2>
      {record.files?.length ? <table className="stats-table"><thead><tr><th scope="col">Filename</th><th scope="col">Size</th><th scope="col">Type</th></tr></thead><tbody>{record.files.map(file => <tr key={file.name}><td>{file.name}</td><td>{file.size}</td><td>{file.type}</td></tr>)}</tbody></table> : <p>No files are listed for this record.</p>}
    </section>
    <section className="content-section">
      <h2>Status and limitations</h2>
      <p>{record.state === "Registered Protocol" ? "This is a protocol registration record. It documents a protocol and does not represent peer review or journal publication." : record.state === "Manuscript" ? "This is a manuscript published by OBRC administrators. It has not completed journal peer review and is not a journal publication." : "This is a journal article published after OBRC journal peer review and editorial acceptance."}</p>
    </section>
  </main>;
}

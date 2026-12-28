import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { researchRecords } from "@/data/research";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return researchRecords.map((record) => ({ slug: record.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const record = researchRecords.find((item) => item.slug === slug);
  return { title: record?.title ?? "Research record" };
}

export default async function ResearchRecordPage({ params }: Props) {
  const { slug } = await params;
  const record = researchRecords.find((item) => item.slug === slug);
  if (!record) notFound();

  return <main className="content-section"><div className="container record-detail">
    <Link href="/research" className="back-link"><ArrowLeft size={16}/> Back to repository</Link>
    <p className="eyebrow">RESEARCH RECORD · {record.year}</p>
    <h1>{record.title}</h1>
    <div className="record-detail-meta"><span>{record.type}</span><span className="record-status">{record.status}</span></div>
    <section className="detail-panel"><h2>Abstract / record summary</h2><p>{record.summary}</p></section>
    <section className="detail-panel"><h2>Record information</h2>
      <dl className="record-definition"><div><dt>Record type</dt><dd>{record.type}</dd></div><div><dt>Status</dt><dd>{record.status}</dd></div><div><dt>Year</dt><dd>{record.year}</dd></div><div><dt>Authors</dt><dd>{record.authors.length ? record.authors.join(", ") : "Author information not displayed in this record"}</dd></div></dl>
    </section>
    <section className="detail-panel"><h2>Keywords</h2><div className="keyword-list">{record.keywords.map((word) => <span key={word}>{word}</span>)}</div></section>
    {record.identifier && <a className="button button-primary record-identifier" href={`https://doi.org/${record.identifier}`} target="_blank" rel="noreferrer">{record.identifierLabel}: {record.identifier} <ExternalLink size={16}/></a>}
    <p className="integrity-note">This page describes the status of the record as displayed. Registration, repository archiving and journal publication are distinct activities. This record is not presented as an OBRC peer-reviewed publication.</p>
  </div></main>;
}

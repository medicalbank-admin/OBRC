import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { researchRecords } from "@/data/research";
import { StateBadge } from "@/components/repository-ui";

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

  return <main className="content-section"><div className="container record-detail">
    <Link href="/research" className="back-link"><ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> Back to repository</Link>
    <p className="eyebrow">Research record · {record.year}</p>
    <h1>{record.title}</h1>
    <div className="record-detail-meta"><span>{record.type}</span><StateBadge state={record.state} /></div>
    <section className="detail-panel"><h2>Abstract / record summary</h2><p>{record.summary}</p></section>
    <section className="detail-panel"><h2>Record information</h2>
      <dl className="record-definition">
        <div><dt>Record type</dt><dd>{record.type}</dd></div>
        <div><dt>State</dt><dd><StateBadge state={record.state} /></dd></div>
        <div><dt>Year</dt><dd>{record.year}</dd></div>
        <div><dt>Authors</dt><dd>{record.authors.length ? record.authors.join("; ") : "Not listed in the source record"}</dd></div>
        <div><dt>Identifier</dt><dd>{record.identifier ? <a href={`https://doi.org/${record.identifier}`} target="_blank" rel="noreferrer">https://doi.org/{record.identifier}</a> : "Not assigned"}</dd></div>
        <div><dt>Date deposited</dt><dd>{record.dateDeposited ?? "Not recorded"}</dd></div>
      </dl>
    </section>
    <section className="detail-panel"><h2>Keywords</h2><p>{record.keywords.join("; ")}</p></section>
    {record.identifier && <p><a href={`https://doi.org/${record.identifier}`} target="_blank" rel="noreferrer">Open the source registration <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" /></a></p>}
    <div className="callout"><strong>Status and limitations</strong><p>This is a Registration Protocol record linked to its public OSF registration. It is not a journal publication, repository archive deposit, or an OBRC peer-review decision. Author and deposit-date metadata are not currently recorded in this catalogue entry.</p></div>
  </div></main>;
}

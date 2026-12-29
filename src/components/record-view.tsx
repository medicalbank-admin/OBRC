"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { researchRecords } from "@/data/research";
import type { ResearchRecord } from "@/data/research";
import { RecordCaveat, StateBadge } from "@/components/repository-ui";

function isoDate(value?: string) {
  if (!value) return "Not recorded";
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : value;
}

function sourceLabel(record: ResearchRecord) {
  if (record.sourceName) return record.sourceName;
  if (record.state === "Registered Protocol") return "OBRC Protocol Registry";
  if (record.state === "Manuscript") return "OBRC Manuscripts";
  return record.journalName || "OBRC Journal";
}

function recordCitation(record: ResearchRecord) {
  const date = record.state === "Journal Publication"
    ? isoDate(record.datePublished)
    : isoDate(record.dateDeposited);
  const authors = record.authors.length ? record.authors.join(", ") : "Authors not listed";
  const source = sourceLabel(record);
  const datePart = date === "Not recorded" ? String(record.year) : date;
  const journalDetails = record.state === "Journal Publication"
    ? `${datePart}${record.journalVolume || record.journalIssue || record.pageRange ? `; ${record.journalVolume || ""}${record.journalIssue ? `(${record.journalIssue})` : ""}${record.pageRange ? `:${record.pageRange}` : ""}` : ""}`
    : "";
  const doiPart = record.doi ? ` doi: ${record.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//, "")}.` : "";
  const idPart = record.state === "Registered Protocol" ? ` OBRC ID: ${record.obrcId}.` : "";
  return `${authors}. ${record.title}. ${source}. ${journalDetails || datePart}.${doiPart}${idPart}`;
}

export function RecordView() {
  const [record, setRecord] = useState<ResearchRecord | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("slug");
    setRecord(researchRecords.find(item => item.slug === slug) ?? null);
    setLoaded(true);
  }, []);

  const citation = useMemo(() => record ? recordCitation(record) : "", [record]);

  async function copyText(value: string) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const success = document.execCommand("copy");
    area.remove();
    if (!success) throw new Error("Copy was not available in this browser.");
  }

  async function handleCopyCitation() {
    try {
      await copyText(citation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function handleCopyLink() {
    try {
      await copyText(window.location.href);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      window.prompt("Copy this record URL:", window.location.href);
    }
  }

  if (!loaded) return <p role="status">Loading record…</p>;

  if (!record) {
    return (
      <section className="record-not-found">
        <h1>Record not found</h1>
        <p>No matching public record is available in the OBRC catalogue.</p>
        <p><Link href="/research">&lt; Back to results</Link></p>
      </section>
    );
  }

  const doiUrl = record.doi
    ? (record.doi.startsWith("http") ? record.doi : `https://doi.org/${record.doi}`)
    : null;
  const sourceUrl = record.sourceUrl || record.files?.find(file => file.url)?.url || doiUrl;
  const source = sourceLabel(record);
  const isPublication = record.state === "Journal Publication";
  const dateLabel = isPublication ? "Published" : "Deposited";
  const displayDate = isoDate(isPublication ? record.datePublished : record.dateDeposited);
  const journalCitation = isPublication
    ? [record.journalVolume, record.journalIssue ? `(${record.journalIssue})` : "", record.pageRange ? `:${record.pageRange}` : ""].filter(Boolean).join("")
    : "";

  return (
    <article className="record-article">
      <Link className="record-back-link" href="/research">&lt; Back to results</Link>

      <p className="record-citation-line">
        <span className="record-citation-chevron" aria-hidden="true">&gt;</span>
        {sourceUrl
          ? <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{source}</a>
          : <Link href="/research">{source}</Link>}
        <span>
          {isPublication
            ? `. ${displayDate !== "Not recorded" ? displayDate : record.year}${journalCitation ? `; ${journalCitation}` : ""}`
            : `. ${displayDate !== "Not recorded" ? displayDate : record.year}`}
          {record.doi ? <>. doi: {record.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//, "")}.</> : null}
          {record.state === "Registered Protocol" ? <> OBRC ID: {record.obrcId}.</> : null}
        </span>
      </p>

      <h1 className="record-article-title">{record.title}</h1>

      {record.authors.length ? (
        <p className="record-authors">
          {record.authors.map((author, index) => {
            const numbers = record.authorAffiliations?.[index] || (record.affiliations?.length ? [Math.min(index + 1, record.affiliations.length)] : []);
            return (
              <span key={`${author}-${index}`}>
                {index > 0 ? ", " : ""}
                <a href="#record-affiliations">{author}</a>
                {numbers.map(number => <sup key={number}>{number}</sup>)}
              </span>
            );
          })}
        </p>
      ) : (
        <p className="record-authors record-muted">Authors not listed in source record</p>
      )}

      <details className="record-affiliations" id="record-affiliations">
        <summary>Affiliations</summary>
        {record.affiliations?.length ? (
          <ol>
            {record.affiliations.map((affiliation, index) => <li key={index}>{affiliation}</li>)}
          </ol>
        ) : (
          <p className="record-muted">Affiliations not recorded.</p>
        )}
      </details>

      <section className="record-identifiers" aria-label="Record identifiers">
        <p><span>OBRC ID:</span> {record.obrcId}</p>
        <p><span>State:</span> <StateBadge state={record.state} /></p>
        <p>
          <span>DOI:</span>{" "}
          {doiUrl
            ? <a href={doiUrl} target="_blank" rel="noopener noreferrer">{record.doi} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            : <span className="record-muted">Not assigned</span>}
        </p>
        <p><span>{dateLabel}:</span> {displayDate}</p>
      </section>

      <RecordCaveat state={record.state} />

      <div className="record-action-bar" aria-label="Record actions">
        {sourceUrl ? (
          <a className="record-action-button" href={sourceUrl} target="_blank" rel="noopener noreferrer">
            ↗ {record.state === "Registered Protocol" ? "Open source" : "Full text"}
          </a>
        ) : (
          <span className="record-action-button is-disabled" aria-disabled="true">Full text unavailable</span>
        )}
        <button className="record-action-button" type="button" onClick={handleCopyCitation}>
          {copied ? "✓ Citation copied" : "❝ Cite"}
        </button>
        <details className="record-more-actions">
          <summary aria-label="More record actions">•••</summary>
          <div className="record-action-menu">
            <button type="button" onClick={handleCopyLink}>{linkCopied ? "Link copied" : "Copy record link"}</button>
          </div>
        </details>
      </div>

      <section className="record-section record-abstract-section">
        <h2>Abstract</h2>
        <div className="record-abstract">
          {record.abstractSections?.length
            ? record.abstractSections.map((section, index) => (
                <p key={`${section.label}-${index}`}><strong>{section.label.replace(/:?$/, "")}:</strong> {section.text}</p>
              ))
            : <p>{record.summary || "An abstract has not been supplied for this record."}</p>}
        </div>
        <p className="record-keywords">
          <strong>Keywords:</strong>{" "}
          {record.keywords.length ? record.keywords.join("; ") + "." : <span className="record-muted">Not recorded.</span>}
        </p>
      </section>

      <section className="record-section">
        <h2>Record information</h2>
        <dl className="record-info-grid">
          <dt>Record type</dt><dd>{record.type || "Not recorded"}</dd>
          <dt>State</dt><dd>{record.state}</dd>
          <dt>Year / Date</dt><dd>{displayDate === "Not recorded" ? record.year : displayDate}</dd>
          <dt>Version</dt><dd>{record.version || "Not recorded"}</dd>
          <dt>Licence</dt><dd>{record.licence || "Not stated"}</dd>
          <dt>Source registration</dt>
          <dd>{sourceUrl ? <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{sourceUrl}</a> : "Not provided"}</dd>
          {isPublication ? <>
            <dt>Journal</dt><dd>{record.journalName || "Not recorded"}</dd>
            <dt>Editor</dt><dd>{record.editor || "Not recorded"}</dd>
            <dt>Review dates</dt><dd>{record.reviewDates || "Not recorded"}</dd>
          </> : null}
        </dl>
      </section>

      <section className="record-section">
        <h2>Status and limitations</h2>
        <p className="record-status-text">
          {record.state === "Registered Protocol"
            ? "This record documents a protocol registered through the OBRC platform and assigned the OBRC unique identifier shown above. Registration does not constitute peer review, editorial acceptance or journal publication."
            : record.state === "Manuscript"
              ? "This manuscript was published by OBRC administrators. It has not completed OBRC journal peer review and must not be interpreted as a journal publication."
              : "This article has completed OBRC journal peer review and editorial acceptance. Its publication status is distinct from protocol registration and manuscript publication."}
        </p>
      </section>

      {record.conflictOfInterest ? (
        <section className="record-section">
          <h2>Conflict of interest statement</h2>
          <p className="record-status-text">{record.conflictOfInterest}</p>
        </section>
      ) : null}
    </article>
  );
}

"use client";

import { useState } from "react";

export function ManuscriptSubmissionForm() {
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setReference("");
    const formElement = event.currentTarget;
    try {
      const response = await fetch("/api/manuscript-submissions", {
        method: "POST",
        body: new FormData(formElement)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed.");
      setReference(result.reference || "Your submission was received.");
      formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit at this time.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="manuscript-form" onSubmit={submit}>
      <div className="form-grid">
        <label><span className="form-label">Manuscript title *</span><input name="title" required minLength={8} maxLength={300} /></label>
        <label><span className="form-label">Article type *</span><select name="articleType" required defaultValue=""><option value="" disabled>Select article type</option><option>Original Research</option><option>Review</option><option>Scoping Review</option><option>Systematic Review</option><option>Case Report</option><option>Short Communication</option><option>Other</option></select></label>
        <label><span className="form-label">Corresponding author *</span><input name="correspondingAuthor" required maxLength={160} autoComplete="name" /></label>
        <label><span className="form-label">Contact email *</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
        <label className="form-wide"><span className="form-label">Institution / affiliation *</span><input name="affiliation" required maxLength={300} /></label>
        <label className="form-wide"><span className="form-label">Co-authors and affiliations</span><textarea name="coauthors" rows={3} maxLength={3000} placeholder="List each co-author and their institutional affiliation." /></label>
        <label className="form-wide"><span className="form-label">Abstract *</span><textarea name="abstract" required minLength={50} maxLength={10000} rows={8} placeholder="Paste the manuscript abstract." /></label>
        <label className="form-wide"><span className="form-label">Manuscript file * (PDF or DOCX; maximum 20 MB)</span><input name="manuscript" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required /></label>
      </div>
      <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="declaration-list">
        <label><input type="checkbox" name="originality" required /> I confirm that this work is original, that all authors have approved submission, and that any overlapping publication or submission has been disclosed.</label>
        <label><input type="checkbox" name="declarations" required /> I confirm that required ethics approval/consent and conflict-of-interest/funding declarations are addressed in the manuscript, as applicable.</label>
      </div>
      <p className="form-help">Submission is free. OBRC will use the contact email for editorial correspondence. Manuscript files remain private and are not publicly accessible.</p>
      <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit manuscript"}</button>
      {error && <p className="form-error" role="alert">{error}</p>}
      {reference && <div className="submission-success" role="status"><strong>Submission received.</strong><p>Your reference number is <strong>{reference}</strong>. Save it for future correspondence. This receipt is not an acceptance or publication decision.</p></div>}
    </form>
  );
}

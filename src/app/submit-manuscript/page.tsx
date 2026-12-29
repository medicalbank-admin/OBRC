import type { Metadata } from "next";
import Link from "next/link";
import { ManuscriptSubmissionForm } from "@/components/manuscript-submission-form";

export const metadata: Metadata = {
  title: "Submit a Manuscript",
  description: "Submit a biomedical or health research manuscript to the OBRC editorial office for initial assessment."
};

export default function SubmitManuscriptPage() {
  return (
    <main className="page-main">
      <div className="content-narrow">
        <p className="page-eyebrow">OBRC EDITORIAL SERVICES</p>
        <h1>Submit a Manuscript</h1>
        <p className="page-lead">OBRC welcomes biomedical, health and related life-sciences manuscripts from researchers and academic teams. Submissions are received for editorial assessment; submission does not guarantee peer review, acceptance or publication.</p>
        <section className="content-section">
          <h2>Before you submit</h2>
          <ul>
            <li>Prepare the complete manuscript in PDF or DOCX format (maximum 20 MB).</li>
            <li>Ensure all authors have approved the submitted version and the corresponding author is authorised to communicate with OBRC.</li>
            <li>Include applicable ethics approval, informed consent, funding and conflict-of-interest statements in the manuscript.</li>
            <li>Do not include unnecessary patient identifiers or other confidential personal information.</li>
          </ul>
          <p>Initial status: <strong>Received — Pending Editorial Assessment.</strong> The editorial office may request clarification, screening changes or a revised file. An OBRC submission reference is not a DOI, protocol registration or publication identifier.</p>
        </section>
        <section className="content-section">
          <h2>Submission details</h2>
          <ManuscriptSubmissionForm />
        </section>
        <section className="content-section">
          <h2>Editorial and publication policy</h2>
          <p>A manuscript published by OBRC is not a peer-reviewed journal publication. A Journal Publication is listed only after completion of OBRC journal peer review and editorial acceptance.</p>
          <p>See the <Link href="/manuscripts">Manuscripts catalogue</Link> and <Link href="/journal-publications">Journal Publications catalogue</Link>.</p>
        </section>
      </div>
    </main>
  );
}

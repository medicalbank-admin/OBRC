import Link from "next/link";
import { HomeRepository } from "@/components/home-repository";
import { StateBadge } from "@/components/repository-ui";

export default function HomePage() {
  return <main className="container">
    <section className="home-intro" aria-labelledby="home-title">
      <p className="eyebrow">Open BioMedical Research Circle · Research repository</p>
      <h1 id="home-title">An open catalogue of biomedical and health research records.</h1>
      <p className="platform-statement">OBRC is an independent research initiative that documents scholarly work with clear record states and links to the relevant source or identifier.</p>
      <HomeRepository />
    </section>

    <section className="home-section" aria-labelledby="record-states-title">
      <h2 id="record-states-title">Record states</h2>
      <div className="state-explainer">
        <article>
          <StateBadge state="Registration Protocol" />
          <h3>Registration Protocol</h3>
          <p>A time-stamped public record of a planned or ongoing study. Registration is not evidence that a study is complete or published.</p>
          <Link href="/research">View protocols in the repository</Link>
        </article>
        <article>
          <StateBadge state="Repository Archive" />
          <h3>Repository Archive</h3>
          <p>A work or research file preserved in the repository. An archive record does not represent a journal publication or a peer-review decision.</p>
          <Link href="/research">View repository records</Link>
        </article>
        <article>
          <StateBadge state="Journal Publication" />
          <h3>Journal Publication</h3>
          <p>A work published by a journal, identified through its publisher record or DOI. OBRC does not confer publication status.</p>
          <Link href="/research">View repository records</Link>
        </article>
      </div>
    </section>

    <section className="home-section" aria-labelledby="participate-title">
      <h2 id="participate-title">How to participate</h2>
      <ol className="steps-list">
        <li><strong>Explore the repository.</strong> <Link href="/research">Search existing records</Link> and check their stated status.</li>
        <li><strong>Prepare a scholarly record.</strong> Read the <Link href="/submit">submission requirements</Link>; the online submission portal is not yet open.</li>
        <li><strong>Learn about OBRC.</strong> Review the <Link href="/about">organisation and principles</Link> before contacting the team.</li>
      </ol>
    </section>

    <section className="home-section" aria-labelledby="principles-title">
      <h2 id="principles-title">Principles</h2>
      <div className="principles-copy">
        <p>OBRC distinguishes registration, repository archiving and journal publication. A record&apos;s label describes its documented status and must not be interpreted as an endorsement, external accreditation, ethics approval or peer-review decision.</p>
        <p>Descriptions should be factual, authorship and identifiers should be attributable, and limitations should be visible. Where a service is not available, its status is stated rather than simulated.</p>
        <Link href="/about">Read the principles and governance information</Link>
      </div>
    </section>
  </main>;
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register a Protocol | OBRC",
  description: "Learn about OBRC protocol registration, its unique identifier and the distinction between registration and publication."
};

export default function RegisterProtocolPage() {
  return (
    <main className="page-main protocol-registration-page">
      <div className="page-content">
        <p className="page-eyebrow">OBRC RECORD SERVICES</p>
        <h1>Register a Protocol</h1>

        <p className="page-lead">
          OBRC protocol registration is the public route for recording a research
          protocol in the OBRC registry. A protocol successfully registered
          through this platform is assigned a unique OBRC identifier.
        </p>

        <section className="content-section" aria-labelledby="registration-status">
          <h2 id="registration-status">Protocol registration is not yet open</h2>
          <p>
            The online registration service is not currently accepting
            submissions. No protocol registration form is available on this
            page, and no registration can be completed at this time.
          </p>
          <p>
            Please do not email or otherwise send protocol documents or
            personal information as an alternative submission. Wait until
            the official registration service is announced here.
          </p>
        </section>

        <section className="content-section" aria-labelledby="what-registration-means">
          <h2 id="what-registration-means">What protocol registration means</h2>
          <p>
            Registration creates an identifiable record of a research
            protocol in the OBRC registry. The OBRC ID identifies that
            registered record and can be used when referring to it.
          </p>
          <p>
            Registration is not peer review, editorial acceptance, or
            publication of a completed research article. A Registered
            Protocol record is labelled separately from manuscripts and
            journal publications.
          </p>
        </section>

        <section className="content-section" aria-labelledby="after-registration">
          <h2 id="after-registration">After the service opens</h2>
          <p>
            The official page will provide the registration instructions,
            eligibility information, required record details, declarations,
            and submission process. An OBRC identifier will be assigned
            only after a protocol has been successfully registered through
            the platform.
          </p>
        </section>

        <section className="content-section" aria-labelledby="publication-policy">
          <h2 id="publication-policy">Manuscripts and journal publications</h2>
          <p>
            Manuscript submissions are accepted through the separate OBRC
            manuscript submission service. Every submission remains pending
            editorial assessment until the editorial team records a decision.
          </p>
          <p>
            Submission does not constitute acceptance or publication. A
            manuscript published by OBRC is not a peer-reviewed journal
            publication. A Journal Publication is displayed only after
            completion of OBRC journal peer review and editorial acceptance.
            <Link href="/submit-manuscript">Submit a manuscript</Link>.
          </p>
          <p>
            <Link href="/research">Browse the OBRC records catalogue</Link>
          </p>
        </section>
      </div>
    </main>
  );
}

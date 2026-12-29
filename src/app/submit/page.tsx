import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register a Protocol",
  description: "Information about registering a research protocol with OBRC."
};

export default function RegisterProtocolPage() {
  return <main className="page-main">
    <h1>Register a Protocol</h1>
    <p className="page-lead">Protocol registration is the public registration route at OBRC. A registered protocol receives an OBRC unique ID. Registration records document the protocol and do not represent peer review or journal publication.</p>
    <section className="content-section">
      <h2>Protocol registration is not yet open</h2>
      <p>The online protocol registration form is in development. Do not send protocol files or personal information through this page.</p>
      <p>When registration opens, the form will request the protocol title, authors, affiliations, abstract or summary, protocol document, licence selection and declarations covering funding, conflicts of interest and ethics approval.</p>
      <p>For enquiries, use the <Link href="/contact">OBRC contact page</Link>. Contact email: not yet published.</p>
    </section>
    <section className="content-section">
      <h2>Publication permissions</h2>
      <p>Manuscripts and journal publications are published by OBRC administrators. Public submission is not available.</p>
      <p>Manuscript publication and journal peer review are separate from protocol registration.</p>
    </section>
  </main>;
}

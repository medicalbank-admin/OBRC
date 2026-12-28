import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-identity">
        <Link href="/" aria-label="OBRC home"><img src="/OBRC/IMG_7220.jpeg" alt="Open BioMedical Research Circle" className="footer-logo-image" /></Link>
        <p>Open BioMedical Research Circle (OBRC) is an independent initiative concerned with biomedical, health and related life sciences research.</p>
        <p>Record status is stated individually. Repository inclusion does not imply journal publication or peer review.</p>
      </div>
      <nav className="footer-column" aria-label="Repository links">
        <h2>Repository</h2>
        <Link href="/research">Browse records</Link>
        <Link href="/submit">Submission information</Link>
      </nav>
      <nav className="footer-column" aria-label="Organisation links">
        <h2>Organisation</h2>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/learning">Learning centre</Link>
        <Link href="/membership">Membership</Link>
      </nav>
      <div className="footer-note">
        <h2>Contact and licensing</h2>
        <p>Contact email: not yet published.</p>
        <p>Licensing terms are stated for each record. No platform-wide content licence is asserted.</p>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>Open BioMedical Research Circle</span>
      <span>Last updated: 2026-12-29</span>
    </div>
  </footer>;
}

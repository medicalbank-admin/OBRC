import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-identity">
        <Link href="/" aria-label="OBRC home"><img src="/OBRC/IMG_7220.jpeg" alt="Open BioMedical Research Circle emblem" className="footer-logo-image" /></Link>
        <p>Open BioMedical Research Circle is an independent initiative concerned with biomedical, health and related life sciences research.</p>
        <p>Records are described according to their actual status. Repository inclusion does not imply journal publication or peer review.</p>
      </div>
      <nav className="footer-column" aria-label="Repository links">
        <h2>Repository</h2>
        <Link href="/research">Browse records</Link>
        <Link href="/submit">Submission information</Link>
        <Link href="/projects">Projects</Link>
      </nav>
      <nav className="footer-column" aria-label="Organisation links">
        <h2>Organisation</h2>
        <Link href="/about">About and principles</Link>
        <Link href="/learning">Learning resources</Link>
        <Link href="/membership">Membership</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="footer-note">
        <h2>Contact and licensing</h2>
        <p>Contact address: not yet published. Use the contact page for current information.</p>
        <p>Licensing: rights and reuse terms are stated at record level. No platform-wide content licence is asserted.</p>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© 2026 Open BioMedical Research Circle</span>
      <span>Last updated: 2026-12-29</span>
    </div>
  </footer>;
}

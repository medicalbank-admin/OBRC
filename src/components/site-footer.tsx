import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-identity">
        <Link href="/" aria-label="OBRC home"><img src="/OBRC/IMG_7220.jpeg" alt="Open BioMedical Research Circle emblem" className="footer-logo-image"/></Link>
        <p>An independent collaborative initiative supporting biomedical research, scientific exchange and accessible research knowledge.</p>
        <span>OPEN KNOWLEDGE · RESPONSIBLE SCHOLARSHIP</span>
      </div>
      <div className="footer-column"><h2>Explore</h2><Link href="/about">About OBRC</Link><Link href="/research">Research repository</Link><Link href="/projects">Research projects</Link><Link href="/news">News and announcements</Link></div>
      <div className="footer-column"><h2>Participate</h2><Link href="/membership">Membership</Link><Link href="/learning">Learning centre</Link><Link href="/submit">Submit research</Link><Link href="/contact">Contact</Link></div>
      <div className="footer-note"><h2>Research integrity</h2><p>Repository inclusion, protocol registration and journal publication are distinct activities. Each research record should accurately describe its status and supporting information.</p></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Open BioMedical Research Circle</span><span>Independent · Collaborative · Evidence-led</span></div>
  </footer>;
}

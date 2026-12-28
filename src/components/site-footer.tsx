import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light"><span className="brand-mark"><span>O</span><i /></span><span className="brand-copy"><strong>OBRC</strong><small>OPEN BIOMEDICAL RESEARCH CIRCLE</small></span></Link>
          <p>An independent collaborative initiative supporting biomedical research, scientific exchange and accessible research knowledge.</p>
          <span className="footer-principle">OPEN KNOWLEDGE · RESPONSIBLE SCHOLARSHIP</span>
        </div>
        <div className="footer-links"><strong>Discover</strong><Link href="/about">About the circle</Link><Link href="/research">Research repository</Link><Link href="/projects">Research projects</Link><Link href="/news">News & updates</Link></div>
        <div className="footer-links"><strong>Participate</strong><Link href="/submit">Submit research <ArrowUpRight size={13}/></Link><Link href="/membership">Membership</Link><Link href="/learning">Learning centre</Link><Link href="/contact">Contact OBRC</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Open BioMedical Research Circle</span><span>Independent initiative · Research integrity first</span></div>
    </footer>
  );
}

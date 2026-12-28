import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light"><span className="brand-mark">O</span><span className="brand-copy"><strong>OBRC</strong><small>OPEN BIOMEDICAL RESEARCH CIRCLE</small></span></Link>
          <p>Advancing biomedical research through collaboration, knowledge and scientific integrity.</p>
        </div>
        <div className="footer-links"><strong>Explore</strong><Link href="/about">About OBRC</Link><Link href="/research">Research repository</Link><Link href="/projects">Research projects</Link><Link href="/learning">Learning centre</Link></div>
        <div className="footer-links"><strong>Get involved</strong><Link href="/membership">Membership <ArrowUpRight size={13}/></Link><Link href="/submit">Submit research</Link><Link href="/contact">Contact</Link><a href="mailto:openbiomedicalresearchcircle@gmail.com"><Mail size={14}/> Email OBRC</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Open BioMedical Research Circle</span><span>Independent · Collaborative · Open</span></div>
    </footer>
  );
}

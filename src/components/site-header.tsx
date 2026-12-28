"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "/about", label: "About" },
  { href: "/research", label: "Repository" },
  { href: "/projects", label: "Projects" },
  { href: "/learning", label: "Resources" },
  { href: "/news", label: "Updates" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="announcement-bar"><div className="container announcement-inner"><span className="announcement-mark">OBRC /</span><span>Open research. Shared knowledge. Responsible science.</span><Link href="/submit">Explore research submission <ArrowUpRight size={13}/></Link></div></div>
      <header className="site-header">
        <div className="header-inner container">
          <Link href="/" className="brand" aria-label="OBRC home" onClick={() => setOpen(false)}>
            <span className="brand-mark"><span>O</span><i /></span>
            <span className="brand-copy"><strong>OBRC</strong><small>OPEN BIOMEDICAL RESEARCH CIRCLE</small></span>
          </Link>
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
            <Link className="nav-submit" href="/submit" onClick={() => setOpen(false)}>Submit research <ArrowUpRight size={15} /></Link>
            <Link className="nav-membership" href="/membership" onClick={() => setOpen(false)}>Membership</Link>
          </nav>
        </div>
      </header>
    </>
  );
}

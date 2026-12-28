"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/about", label: "About" },
  { href: "/research", label: "Repository" },
  { href: "/projects", label: "Projects" },
  { href: "/learning", label: "Learning" },
  { href: "/news", label: "News" },
  { href: "/membership", label: "Membership" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container header-inner">
      <Link href="/" className="brand" aria-label="OBRC home" onClick={() => setOpen(false)}>
        <img src="/OBRC/IMG_7220.jpeg" alt="Open BioMedical Research Circle emblem" className="brand-logo-image"/>
      </Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
        {open ? <X size={23}/> : <Menu size={23}/>}
      </button>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link className="nav-submit" href="/submit" onClick={() => setOpen(false)}>Submit research <span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
  </header>;
}

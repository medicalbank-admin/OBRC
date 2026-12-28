"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/research", label: "Repository" },
  { href: "/projects", label: "Projects" },
  { href: "/learning", label: "Learning" },
  { href: "/about", label: "About" },
  { href: "/membership", label: "Membership" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container header-inner">
      <Link href="/" className="brand" aria-label="OBRC home" onClick={() => setOpen(false)}>
        <img src="/OBRC/IMG_7220.jpeg" alt="Open BioMedical Research Circle emblem" className="brand-logo-image" />
      </Link>
      <button className="mobile-menu" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation">
        {open ? <X size={17} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={17} strokeWidth={1.5} aria-hidden="true" />}
        <span>{open ? "Close" : "Menu"}</span>
      </button>
      <nav id="primary-navigation" className={open ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link className="nav-submit" href="/submit" onClick={() => setOpen(false)}>Submit research</Link>
      </nav>
    </div>
  </header>;
}

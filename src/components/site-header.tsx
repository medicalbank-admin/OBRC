"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Search" },
  { href: "/research", label: "Records" },
  { href: "/submit-manuscript", label: "Submit a Manuscript" },
  { href: "/submit", label: "Protocol Registration" },
  { href: "/about", label: "About" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Open BioMedical Research Circle home" onClick={() => setOpen(false)}>
          <img src="/OBRC/IMG_7220.jpeg" alt="Open BioMedical Research Circle" className="brand-logo-image" />
        </Link>
        <button className="mobile-menu" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation">
          {open ? <X size={17} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={17} strokeWidth={1.5} aria-hidden="true" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <nav id="primary-navigation" className={open ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        </nav>
      </div>
    </header>
    <div className="search-strip">
      <form className="container search-strip-inner" role="search" action="/OBRC/research" method="get">
        <label htmlFor="site-record-search">Search OBRC records</label>
        <input id="site-record-search" name="q" type="search" placeholder="Title, author, keyword or DOI" />
        <button className="button" type="submit">Search</button>
      </form>
    </div>
  </>;
}

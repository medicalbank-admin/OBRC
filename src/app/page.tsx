import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Microscope, Users, ShieldCheck, FileText, Network } from "lucide-react";

const pillars = [
  { icon: BookOpen, title: "Open research repository", text: "A structured home for scholarly outputs across biomedical, health and life sciences." },
  { icon: Network, title: "Collaborative projects", text: "A place to discover research initiatives, connect contributors and share project outputs." },
  { icon: Users, title: "Research community", text: "Supporting students, graduates and early-career researchers through meaningful participation." },
  { icon: ShieldCheck, title: "Responsible scholarship", text: "Clear publication records, transparent status labels and respect for research integrity." }
];

export default function HomePage() {
  return <main>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> OPEN BIOMEDICAL RESEARCH CIRCLE</div>
          <h1>Research moves forward <em>together.</em></h1>
          <p className="hero-lead">An independent, collaborative platform connecting people, ideas and scholarly work across biomedical and health sciences.</p>
          <div className="hero-actions"><Link href="/research" className="button button-primary">Explore research <ArrowRight size={17}/></Link><Link href="/about" className="text-link">Discover OBRC <ArrowUpRight size={16}/></Link></div>
          <div className="hero-note"><span className="note-dot"/> Open knowledge. Shared progress. Scientific integrity.</div>
        </div>
        <div className="hero-art" aria-label="Abstract scientific illustration">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
          <div className="art-core"><Microscope size={54} strokeWidth={1.1}/><span>OBRC</span></div>
          <div className="art-label label-top">KNOWLEDGE</div><div className="art-label label-bottom">COLLABORATION</div>
          <div className="art-caption"><span>01 / 04</span><span>SCIENCE WITHOUT BORDERS</span></div>
        </div>
      </div>
    </section>

    <section className="trust-strip"><div className="container trust-inner"><span>BUILT AROUND FOUR PRINCIPLES</span><div><b>01</b> Openness</div><div><b>02</b> Collaboration</div><div><b>03</b> Integrity</div><div><b>04</b> Accessibility</div></div></section>

    <section className="section section-intro"><div className="container intro-grid"><div><p className="eyebrow">WHO WE ARE</p><h2>A shared space for <em>better science.</em></h2></div><div className="intro-copy"><p>OBRC — the Open BioMedical Research Circle — is a collaborative research initiative working to make biomedical knowledge, research opportunities and scientific exchange more accessible.</p><p>We bring together emerging and established contributors to support responsible research, strengthen capacity and encourage knowledge that can serve communities.</p><Link href="/about" className="underlined-link">Learn about our mission <ArrowRight size={16}/></Link></div></div></section>

    <section className="section section-soft"><div className="container"><div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>Infrastructure for <em>discovery.</em></h2></div><p>From research outputs to collaborative initiatives, OBRC is designed to support the full journey of scholarly contribution.</p></div><div className="pillar-grid">{pillars.map((item, i) => { const Icon = item.icon; return <article className="pillar-card" key={item.title}><div className="pillar-top"><span>0{i+1}</span><Icon size={23} strokeWidth={1.5}/></div><h3>{item.title}</h3><p>{item.text}</p><Link href={i === 0 ? "/research" : i === 1 ? "/projects" : i === 2 ? "/membership" : "/about"} aria-label={"Explore " + item.title}><ArrowUpRight size={18}/></Link></article>; })}</div></div></section>

    <section className="section repository-preview"><div className="container repository-grid"><div><p className="eyebrow">THE REPOSITORY</p><h2>Knowledge should be <em>discoverable.</em></h2><p className="section-copy">Explore research records, read abstracts and access full texts where sharing permissions allow. Each record clearly identifies its publication and review status.</p><Link href="/research" className="button button-dark">Visit the repository <ArrowRight size={17}/></Link></div><div className="record-card"><div className="record-top"><span className="record-kicker">OBRC RESEARCH REPOSITORY</span><span className="record-icon"><FileText size={19}/></span></div><div className="record-rule"/><p className="record-label">A growing scholarly collection</p><h3>Research across biomedical and health sciences</h3><p className="record-description">Original research · Reviews · Protocols · Case reports · Datasets · Educational resources</p><div className="record-bottom"><span>OPEN ACCESS TO PUBLIC RECORDS</span><ArrowUpRight size={17}/></div></div></div></section>

    <section className="cta-section"><div className="container cta-inner"><div><p className="eyebrow eyebrow-light">BE PART OF THE CIRCLE</p><h2>Good research is a <em>collective effort.</em></h2><p>Contribute your work, explore opportunities or connect with researchers working toward better health knowledge.</p></div><div className="cta-actions"><Link href="/membership" className="button button-gold">Explore membership <ArrowRight size={17}/></Link><Link href="/submit" className="cta-text-link">Submit research <ArrowUpRight size={16}/></Link></div></div></section>
  </main>;
}

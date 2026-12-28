import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Microscope, Users, ShieldCheck, FileText, Network, Dna, Stethoscope, Activity, Database, CheckCircle2, Globe2 } from "lucide-react";

const focusAreas = [
  { icon: Microscope, number: "01", title: "Biomedical sciences", detail: "Molecular, cellular and translational research." },
  { icon: Stethoscope, number: "02", title: "Clinical & health research", detail: "Evidence that informs healthcare and practice." },
  { icon: Activity, number: "03", title: "Public health", detail: "Population health, prevention and health systems." },
  { icon: Dna, number: "04", title: "Life sciences", detail: "Interdisciplinary discovery across related fields." }
];

const pathways = [
  { number: "01", title: "Discover research", text: "Search the repository and explore records with clear descriptions of their current status." },
  { number: "02", title: "Develop an idea", text: "Use learning resources and connect with people interested in collaborative research." },
  { number: "03", title: "Contribute work", text: "Prepare a scholarly record with accurate authorship, declarations and sharing permissions." }
];

export default function HomePage() {
  return <main>
    <section className="hero">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-rule"/> AN OPEN RESEARCH INITIATIVE <span className="kicker-index">EST. 2026</span></div>
          <h1>Better science<br/>begins with <em>shared purpose.</em></h1>
          <p className="hero-lead">The Open BioMedical Research Circle brings researchers, learners and collaborators together to advance biomedical knowledge through openness, responsible scholarship and meaningful scientific exchange.</p>
          <div className="hero-actions"><Link href="/research" className="button button-primary">Explore the repository <ArrowRight size={17}/></Link><Link href="/about" className="hero-secondary">About OBRC <ArrowUpRight size={16}/></Link></div>
          <div className="hero-footnote"><span className="status-light"/> Independent · Collaborative · Research integrity first</div>
        </div>
        <div className="hero-visual" aria-label="Abstract scientific network illustration">
          <div className="visual-topline"><span>RESEARCH / CONNECTION / IMPACT</span><span>01 — 04</span></div>
          <div className="science-field">
            <div className="field-grid"/>
            <div className="field-ring ring-a"/><div className="field-ring ring-b"/><div className="field-ring ring-c"/>
            <div className="field-node node-a"><Dna size={22}/></div><div className="field-node node-b"><Microscope size={21}/></div><div className="field-node node-c"><Activity size={21}/></div>
            <div className="field-core"><img src="/OBRC/IMG_7220.jpeg" alt="" className="field-core-logo" /></div>
            <div className="field-connector connector-a"/><div className="field-connector connector-b"/>
            <span className="field-coordinate coord-a">BIOMEDICAL<br/>KNOWLEDGE</span><span className="field-coordinate coord-b">SHARED<br/>DISCOVERY</span>
          </div>
          <div className="visual-bottomline"><span>CONNECTING PEOPLE & EVIDENCE</span><span>OBRC / 2026</span></div>
        </div>
      </div>
    </section>

    <section className="principle-band"><div className="container principle-inner"><span className="principle-label">OUR COMMITMENT</span><div><b>01</b> Open access to knowledge</div><div><b>02</b> Collaborative research</div><div><b>03</b> Transparent records</div><div><b>04</b> Scientific integrity</div></div></section>

    <section className="section about-preview"><div className="container about-grid"><div className="section-index"><span>01 / THE CIRCLE</span><div className="index-line"/></div><div className="about-heading"><p className="eyebrow">A PLACE FOR RESEARCH TO CONNECT</p><h2>Knowledge grows<br/>when it is <em>shared.</em></h2></div><div className="about-description"><p>OBRC is an independent collaborative initiative focused on biomedical, health and related life sciences. We aim to make research participation, scholarly exchange and responsible knowledge sharing more accessible.</p><p>We are building a space where work can be discovered, ideas can find collaborators and emerging researchers can strengthen their research practice.</p><Link href="/about" className="underlined-link">Understand our purpose <ArrowRight size={16}/></Link></div></div></section>

    <section className="section focus-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">RESEARCH LANDSCAPE</p><h2>Across disciplines.<br/><em>United by evidence.</em></h2></div><p>OBRC welcomes eligible scholarly work and collaboration across a broad biomedical and health research landscape.</p></div><div className="focus-grid">{focusAreas.map((area)=><article className="focus-card" key={area.number}><div className="focus-card-top"><span>{area.number}</span><area.icon size={22} strokeWidth={1.5}/></div><h3>{area.title}</h3><p>{area.detail}</p><span className="focus-arrow"><ArrowUpRight size={17}/></span></article>)}</div></div></section>

    <section className="section repository-section"><div className="container repository-layout"><div className="repository-copy"><p className="eyebrow">02 / RESEARCH REPOSITORY</p><h2>Make research<br/><em>discoverable.</em></h2><p>Explore scholarly records across biomedical and health sciences. Each record is presented with transparent information about its type, identifier and current status.</p><div className="repo-points"><span><CheckCircle2 size={16}/> Clear record descriptions</span><span><CheckCircle2 size={16}/> Searchable research collection</span><span><CheckCircle2 size={16}/> Transparent status labels</span></div><Link href="/research" className="button button-dark">Browse research records <ArrowRight size={17}/></Link></div><div className="repository-feature"><div className="feature-top"><span>FEATURED RESEARCH RECORD</span><span className="feature-open">PUBLIC RECORD</span></div><div className="feature-symbol"><FileText size={25}/></div><span className="feature-type">SCOPING REVIEW · REGISTERED PROTOCOL</span><h3>Research Engagement Among Undergraduate Medical Students in Pakistan</h3><p>A registered scoping review protocol examining research engagement among undergraduate medical students in Pakistan.</p><div className="feature-meta"><span>OSF REGISTRATION</span><strong>10.17605/OSF.IO/78XHP</strong></div><Link href="/research/research-engagement-undergraduate-medical-students-pakistan" className="feature-link">View research record <ArrowUpRight size={16}/></Link><div className="feature-watermark">OBRC</div></div></div></section>

    <section className="section pathways-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">HOW TO ENGAGE</p><h2>From curiosity<br/>to <em>contribution.</em></h2></div><p>Whether you are exploring a topic, developing a project or preparing a scholarly output, there is a place to begin.</p></div><div className="pathway-grid">{pathways.map((item)=><article className="pathway-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p><Link href={item.number==="01"?"/research":item.number==="02"?"/learning":"/submit"} aria-label={item.title}><ArrowUpRight size={18}/></Link></article>)}</div></div></section>

    <section className="section network-section"><div className="container network-layout"><div className="network-emblem"><div className="network-orbit orbit-one"/><div className="network-orbit orbit-two"/><div className="network-center"><Network size={34}/><span>ONE CIRCLE</span></div><div className="network-point point-one"/><div className="network-point point-two"/><div className="network-point point-three"/></div><div className="network-copy"><p className="eyebrow">03 / THE RESEARCH COMMUNITY</p><h2>Science is a<br/><em>shared endeavour.</em></h2><p>Research advances through thoughtful collaboration. OBRC aims to connect students, graduates, researchers and professionals around responsible research activities and the exchange of knowledge.</p><div className="network-actions"><Link href="/membership" className="button button-primary">Explore membership <ArrowRight size={17}/></Link><Link href="/projects" className="underlined-link">Discover collaborative projects <ArrowUpRight size={16}/></Link></div></div></div></section>

    <section className="closing-cta"><div className="container closing-inner"><div><p className="eyebrow eyebrow-light">TAKE PART IN THE CIRCLE</p><h2>Bring your questions.<br/><em>Share what you discover.</em></h2><p>Explore the repository, learn with the community or enquire about contributing research.</p></div><div className="closing-actions"><Link href="/submit" className="button button-gold">Submission information <ArrowRight size={17}/></Link><Link href="/contact" className="closing-link">Connect with OBRC <ArrowUpRight size={16}/></Link></div></div></section>
  </main>;
}

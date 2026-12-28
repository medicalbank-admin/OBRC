import Link from "next/link";

const disciplines = [
  { number: "01", title: "Biomedical sciences", text: "Molecular, cellular, translational and laboratory-based research." },
  { number: "02", title: "Clinical and health research", text: "Research addressing clinical questions, care delivery and health outcomes." },
  { number: "03", title: "Public health", text: "Population health, prevention, health systems and community wellbeing." },
  { number: "04", title: "Related life sciences", text: "Interdisciplinary work contributing to biological and health knowledge." }
];

export default function HomePage() {
  return <main>
    <section className="home-intro">
      <div className="container home-intro-grid">
        <div className="home-intro-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT · COLLABORATIVE · OPEN</p>
          <h1>Research moves<br/>forward <em>together.</em></h1>
          <p className="home-lead">A collaborative biomedical research initiative connecting people, ideas and scholarly work through responsible research practice and open knowledge exchange.</p>
          <div className="home-actions">
            <Link href="/research" className="button button-solid">Explore the repository <span aria-hidden="true">→</span></Link>
            <Link href="/about" className="text-link">Discover OBRC <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="home-note">Open BioMedical Research Circle · Established 2026</p>
        </div>
        <aside className="intro-aside">
          <div className="aside-heading"><span>THE OBRC APPROACH</span><span>01 / 03</span></div>
          <div className="aside-statement"><span className="aside-index">01</span><div><h2>Make knowledge accessible.</h2><p>Support responsible discovery and the sharing of scholarly work.</p></div></div>
          <div className="aside-statement"><span className="aside-index">02</span><div><h2>Connect research communities.</h2><p>Create pathways for learners, researchers and collaborators.</p></div></div>
          <div className="aside-statement"><span className="aside-index">03</span><div><h2>Value scientific integrity.</h2><p>Present research with clear status, attribution and context.</p></div></div>
          <div className="aside-footer">BIOMEDICAL · HEALTH · LIFE SCIENCES</div>
        </aside>
      </div>
    </section>

    <section className="principles-strip">
      <div className="container principles-strip-inner">
        <span>OUR PRINCIPLES</span><p>Open knowledge</p><p>Responsible scholarship</p><p>Collaborative research</p><p>Transparent records</p>
      </div>
    </section>

    <section className="section-block">
      <div className="container two-column-section">
        <div className="section-label"><span>01</span><span>ABOUT THE CIRCLE</span></div>
        <div className="section-main">
          <div className="section-heading-row"><h2>A place for research<br/>to <em>connect.</em></h2><p>OBRC is an independent initiative focused on biomedical, health and related life sciences. We aim to make research participation, scholarly exchange and responsible knowledge sharing more accessible.</p></div>
          <div className="editorial-link-row"><span>Learn about our purpose, principles and approach.</span><Link href="/about" className="text-link">About OBRC <span aria-hidden="true">↗</span></Link></div>
        </div>
      </div>
    </section>

    <section className="discipline-section">
      <div className="container">
        <div className="section-topline"><div><p className="eyebrow">RESEARCH SCOPE</p><h2>Across disciplines.<br/><em>Grounded in evidence.</em></h2></div><p>We welcome eligible scholarly work and collaboration across a broad biomedical and health research landscape.</p></div>
        <div className="discipline-list">{disciplines.map(item=><article className="discipline-item" key={item.number}><span className="discipline-number">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p><span className="discipline-mark" aria-hidden="true">↗</span></article>)}</div>
      </div>
    </section>

    <section className="repository-highlight">
      <div className="container repository-highlight-grid">
        <div className="repository-intro">
          <p className="eyebrow">02 / RESEARCH REPOSITORY</p>
          <h2>Discover work.<br/><em>Understand its status.</em></h2>
          <p>Explore scholarly records across biomedical and health sciences. OBRC distinguishes registered protocols, repository deposits and journal-published work so that every record is understood in its proper context.</p>
          <Link href="/research" className="button button-outline">Browse the repository <span aria-hidden="true">→</span></Link>
        </div>
        <article className="featured-record">
          <div className="record-topline"><span>FEATURED RESEARCH RECORD</span><span>2026</span></div>
          <p className="record-kind">SCOPING REVIEW · REGISTERED PROTOCOL</p>
          <h3>Research Engagement Among Undergraduate Medical Students in Pakistan</h3>
          <p className="record-summary">A registered scoping review protocol examining research engagement among undergraduate medical students in Pakistan.</p>
          <dl className="record-facts"><div><dt>Record status</dt><dd>Registered protocol</dd></div><div><dt>Persistent identifier</dt><dd>10.17605/OSF.IO/78XHP</dd></div></dl>
          <Link href="/research/research-engagement-undergraduate-medical-students-pakistan" className="record-open">View research record <span aria-hidden="true">↗</span></Link>
        </article>
      </div>
    </section>

    <section className="section-block engagement-section">
      <div className="container">
        <div className="section-topline"><div><p className="eyebrow">WAYS TO ENGAGE</p><h2>Find your place<br/>in the <em>research process.</em></h2></div><p>Whether you are learning research methods, developing a project or sharing scholarly work, begin with the pathway that fits your purpose.</p></div>
        <div className="engagement-grid">
          <article><span>01 / EXPLORE</span><h3>Discover research</h3><p>Search the repository and explore records with clear descriptions of their type and current status.</p><Link href="/research">Explore records <span aria-hidden="true">↗</span></Link></article>
          <article><span>02 / DEVELOP</span><h3>Build research skills</h3><p>Use learning pathways to strengthen research questions, methods, critical appraisal and writing.</p><Link href="/learning">Visit the learning centre <span aria-hidden="true">↗</span></Link></article>
          <article><span>03 / CONTRIBUTE</span><h3>Share scholarly work</h3><p>Review the submission guidance and prepare a responsible, complete research record.</p><Link href="/submit">Submission information <span aria-hidden="true">↗</span></Link></article>
        </div>
      </div>
    </section>

    <section className="closing-section">
      <div className="container closing-section-inner"><div><p className="eyebrow">THE OPEN BIOMEDICAL RESEARCH CIRCLE</p><h2>Better research is<br/>a <em>shared endeavour.</em></h2></div><div className="closing-copy"><p>Join a growing community committed to responsible research, meaningful collaboration and accessible scientific knowledge.</p><Link href="/membership" className="button button-solid">Explore membership <span aria-hidden="true">→</span></Link></div></div>
    </section>
  </main>;
}

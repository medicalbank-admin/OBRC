import Link from "next/link";
import { HomeRepository } from "@/components/home-repository";
import { researchRecords, recordStates } from "@/data/research";

export default function HomePage() {
  const counts = recordStates.map(state => ({ state, count: researchRecords.filter(record => record.state === state).length }));
  return <main>
    <div className="site-layout">
      <HomeRepository />
    </div>
    <div className="home-lower">
      <section aria-labelledby="statistics-heading">
        <h2 id="statistics-heading">Record counts</h2>
        <table className="stats-table">
          <tbody>
            <tr><th scope="row">Total records</th><td>{researchRecords.length}</td></tr>
            {counts.map(item => <tr key={item.state}><th scope="row">{item.state === "Registered Protocol" ? "Registered Protocols" : item.state === "Manuscript" ? "Manuscripts" : "Journal Publications"}</th><td>{item.count}</td></tr>)}
          </tbody>
        </table>
      </section>
      <section aria-labelledby="participate-heading">
        <h2 id="participate-heading">How to participate</h2>
        <ol>
          <li><Link href="/submit">Register a protocol and receive an OBRC unique ID.</Link> Protocol registration is intended for users; the registration portal is not yet open.</li>
          <li>Read manuscripts and journal publications published by OBRC administrators.</li>
          <li><Link href="/contact">Contact OBRC</Link> for publication and other enquiries.</li>
        </ol>
      </section>
      <section aria-labelledby="not-open-heading">
        <h2 id="not-open-heading">Not yet open</h2>
        <p>The protocol registration portal is not yet open. Learning resources and membership information are in development. Contact details will be published on the <Link href="/contact">contact page</Link>.</p>
        <p>Manuscripts and journal publications are published by OBRC administrators. Public submission is not available.</p>
      </section>
    </div>
  </main>;
}

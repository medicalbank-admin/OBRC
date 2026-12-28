import Link from "next/link";
import { HomeRepository } from "@/components/home-repository";

export default function HomePage() {
  return <>
    <main>
      <div className="site-layout">
        <HomeRepository />
      </div>
      <div className="home-lower">
        <section aria-labelledby="statistics-heading">
          <h2 id="statistics-heading">Record counts</h2>
          <table className="stats-table">
            <tbody>
              <tr><th scope="row">Total records</th><td>1</td></tr>
              <tr><th scope="row">Registration Protocol</th><td>1</td></tr>
              <tr><th scope="row">Repository Archive</th><td>0</td></tr>
              <tr><th scope="row">Journal Publication</th><td>0</td></tr>
            </tbody>
          </table>
        </section>
        <section aria-labelledby="participate-heading">
          <h2 id="participate-heading">How to participate</h2>
          <ol>
            <li><Link href="/research">Search and review existing records.</Link></li>
            <li><Link href="/submit">Read the submission process and requirements.</Link></li>
            <li><Link href="/about">Review OBRC&apos;s scope and principles.</Link></li>
          </ol>
        </section>
        <section aria-labelledby="not-open-heading">
          <h2 id="not-open-heading">Not yet open</h2>
          <p>The submission portal, learning centre and membership programme are in development. Contact email: not yet published.</p>
        </section>
      </div>
    </main>
  </>;
}

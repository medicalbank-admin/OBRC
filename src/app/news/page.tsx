import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
export const metadata: Metadata = { title: "News and Updates" };
export default function NewsPage(){return <main><PageHero eyebrow="FROM THE CIRCLE" title="News, updates and opportunities." description="Follow OBRC announcements, research activities, learning events and community developments."/><section className="content-section"><div className="container content-narrow"><div className="empty-state"><h3>Updates will be published here</h3><p>Institutional announcements and opportunities will be added as activities are confirmed. Only verified events and achievements will be listed.</p></div></div></section></main>}

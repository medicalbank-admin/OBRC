import type { Metadata } from "next";
import { Mail, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
export const metadata: Metadata = { title: "Contact OBRC" };
export default function ContactPage(){return <main><PageHero eyebrow="CONNECT WITH OBRC" title="Start a conversation." description="For research collaboration, repository enquiries, membership questions or institutional communication, contact the OBRC team."/><section className="content-section"><div className="container content-narrow"><div className="info-card"><Mail size={24}/><h3>Institutional enquiries</h3><p>For general enquiries, write to the OBRC team. Please do not send confidential patient information or identifiable research-participant data by email.</p><a className="underlined-link" href="mailto:openbiomedicalresearchcircle@gmail.com">openbiomedicalresearchcircle@gmail.com <ArrowUpRight size={16}/></a></div></div></section></main>}

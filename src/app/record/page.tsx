import type { Metadata } from "next";
import { RecordView } from "@/components/record-view";

export const metadata: Metadata = { title: "Research record" };

export default function RecordPage() {
  return <main className="page-main"><RecordView /></main>;
}

import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://medicalbank-admin.github.io/OBRC/"),
  title: { default: "OBRC | Open BioMedical Research Circle", template: "%s | OBRC" },
  description: "OBRC registers research protocols and publishes manuscripts and journal articles in biomedical, health and related life sciences.",
  applicationName: "OBRC",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/OBRC/IMG_7220.jpeg", type: "image/jpeg" }],
    shortcut: "/OBRC/IMG_7220.jpeg",
    apple: "/OBRC/IMG_7220.jpeg"
  },
  openGraph: {
    title: "Open BioMedical Research Circle",
    description: "OBRC registers research protocols and publishes manuscripts and journal articles in biomedical, health and related life sciences.",
    type: "website",
    siteName: "OBRC",
    images: ["/IMG_7220.jpeg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}

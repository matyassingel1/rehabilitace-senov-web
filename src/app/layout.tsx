import type { Metadata } from "next";
import { display, body, mono } from "./fonts";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://matyassingel1.github.io/rehabilitace-senov-web"),
  title: {
    default: `${site.name} — ${site.doctor}`,
    template: `%s — ${site.shortName}`,
  },
  description:
    "Rehabilitační centrum Šenov, MUDr. Kateřina Šochová — fyzioterapie, rázová vlna, TR-Therapy, masáže a lymfodrenáže. Smluvní partner 5 zdravotních pojišťoven. Šenov u Ostravy.",
  keywords: [
    "rehabilitace",
    "fyzioterapie",
    "rázová vlna",
    "masáže",
    "Šenov",
    "Ostrava",
    "Havířov",
    "TR-Therapy",
  ],
  openGraph: {
    title: `${site.name} — ${site.doctor}`,
    description:
      "Fyzioterapie, rázová vlna, masáže a moderní rehabilitační přístroje. Smluvní partner 5 pojišťoven.",
    locale: "cs_CZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="bg-snow font-body text-med-deep">
        <div className="grain" aria-hidden />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { pricing } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Ceník",
  description:
    "Ceník komerčních procedur — rázová vlna od 550 Kč, TR-Therapy, masáže od 390 Kč, kryoterapie, zábaly CO2 a další.",
};

export default function Cenik() {
  return (
    <>
      <PageHeader
        eyebrow="Ceník"
        title="Přímo hrazené procedury"
        intro="Vybrané ceny komerčních terapií. Procedury na poukaz hradí smluvní zdravotní pojišťovny."
      />

      <section className="bg-snow py-24">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border border-linec bg-white">
              {pricing.map((p, i) => (
                <div
                  key={p.name}
                  className={`flex items-center justify-between gap-6 px-6 py-4.5 md:px-8 ${
                    i % 2 ? "bg-snow" : "bg-white"
                  } ${i > 0 ? "border-t border-linec" : ""}`}
                >
                  <span className="py-1 text-sm font-semibold text-med-deep md:text-base">
                    {p.name}
                  </span>
                  <span className="shrink-0 font-display text-lg font-bold text-aqua md:text-xl">
                    {p.price}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex items-start gap-4 rounded-[20px] border border-linec bg-aqua-soft/60 p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-aqua" />
              <div className="text-sm leading-relaxed text-slate">
                <p>
                  Kompletní a aktuální ceník vám rádi sdělíme na recepci nebo
                  telefonicky na {site.phone1}. Paušální rezervační poplatek pro
                  pojišťovací pacienty činí 600 Kč. Přijímáme dárkové poukazy i
                  poukázky Sodexo.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

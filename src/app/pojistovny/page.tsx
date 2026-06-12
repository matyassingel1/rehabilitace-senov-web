import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { insurances } from "@/data/content";

export const metadata: Metadata = {
  title: "Smluvní pojišťovny",
  description:
    "Smluvní zdravotní pojišťovny — VZP 111, VoZP 201, ČPZP 205, ZPMV 211 a RBP 213.",
};

export default function Pojistovny() {
  return (
    <>
      <PageHeader
        eyebrow="Pojišťovny"
        title="Smluvní zdravotní pojišťovny"
        intro="Rehabilitaci na poukaz hradí těchto 5 smluvních pojišťoven. Pro ostatní pojištěnce nabízíme přímo hrazené terapie."
      />

      <section className="bg-snow py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {insurances.map((p, i) => (
              <Reveal key={p.code} delay={(i % 3) * 0.07}>
                <div className="flex h-full items-start gap-5 rounded-[24px] border border-linec bg-white p-7">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-med font-display text-lg font-bold text-white">
                    {p.code}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold leading-tight text-med-deep">
                      {p.name}
                    </h2>
                    {p.note && (
                      <p className="mt-1.5 font-mono text-xs text-aqua">{p.note}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="flex h-full items-start gap-5 rounded-[24px] border-2 border-dashed border-linec bg-snow p-7">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-aqua-soft text-aqua">
                  <ShieldCheck className="h-7 w-7" />
                </span>
                <p className="text-sm leading-relaxed text-slate">
                  Jste pojištěni jinde? Nevadí — komerční terapie (masáže, rázová
                  vlna, TR-Therapy…) jsou dostupné všem za přímou platbu.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

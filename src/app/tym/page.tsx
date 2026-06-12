import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { team } from "@/data/content";

export const metadata: Metadata = {
  title: "Náš tým",
  description:
    "Tým rehabilitačního centra Šenov — MUDr. Kateřina Šochová a 7 registrovaných fyzioterapeutů a specialistů.",
};

export default function Tym() {
  return (
    <>
      <PageHeader
        eyebrow="Náš tým"
        title="Lidé, kteří vám pomohou"
        intro="Vedoucí lékařka, registrovaní fyzioterapeuti a odborný masér — tým, který se vám věnuje individuálně."
      />

      <section className="bg-snow py-24">
        <Container>
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {team.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.06}>
                <article>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] border border-linec bg-white">
                    <Image
                      src={p.photo}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover photo-clinic transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold leading-tight text-med-deep">
                    {p.name}
                  </h2>
                  <p className="mt-1 text-sm leading-snug text-mutedc">{p.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

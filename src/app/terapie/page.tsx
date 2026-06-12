import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { therapyGroups } from "@/data/content";

export const metadata: Metadata = {
  title: "Terapie a procedury",
  description:
    "Přes 30 rehabilitačních procedur — rázová vlna, TR-Therapy, fyzioterapie, McKenzie, masáže, lymfodrenáže, zábaly, kryoterapie a estetická medicína.",
};

export default function Terapie() {
  return (
    <>
      <PageHeader
        eyebrow="Naše terapie"
        title="Terapie a procedury"
        intro="Od fyzioterapie a moderních přístrojů BTL přes masáže a vodoléčbu až po estetickou medicínu. Část na pojišťovnu, část za přímou platbu."
      />

      <section className="bg-snow py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {therapyGroups.map((g, i) => {
              const Icon = g.icon;
              return (
                <Reveal key={g.title} delay={(i % 2) * 0.07}>
                  <div className="flex h-full flex-col rounded-[24px] border border-linec bg-white p-8">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua-soft text-aqua">
                        <Icon className="h-6 w-6" strokeWidth={1.7} />
                      </span>
                      <h2 className="font-display text-xl font-bold text-med-deep">
                        {g.title}
                      </h2>
                    </div>
                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {g.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5 text-sm text-slate">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Doporučení */}
      <section className="border-t border-linec bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-linec">
                <Image
                  src="/foto/tr-therapy.jpg"
                  alt="TR-Therapy — aplikace na záda"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover photo-clinic"
                />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <Eyebrow>Moderní přístroje BTL</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-tight mt-4 font-display text-[clamp(26px,3.5vw,44px)] font-bold text-med-deep">
                  TR-Therapy doporučuje i prof. Pavel Kolář
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 leading-relaxed text-slate">
                  Cílená radiofrekvenční terapie BTL-6000 přináší okamžitou úlevu
                  od bolesti svalů a kloubů, uvolnění spasmů a podporu hojení.
                  Společně se Super Inductive System patří k nejmodernějšímu
                  vybavení v regionu.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Nevíte, která terapie je pro vás?"
        text="Zavolejte — poradíme s výběrem, nebo vás objednáme k lékařce na vstupní vyšetření."
      />
    </>
  );
}

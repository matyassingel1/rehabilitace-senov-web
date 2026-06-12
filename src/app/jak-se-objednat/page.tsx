import type { Metadata } from "next";
import { Phone, FileText, CreditCard, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { CTASection } from "@/components/sections/CTASection";
import { bookingSteps } from "@/data/content";
import { site, hoursLekar } from "@/data/site";

export const metadata: Metadata = {
  title: "Jak se objednat",
  description:
    "Objednání telefonicky na 596 811 289 nebo 602 544 939. Na pojišťovnu s poukazem K nebo FT, komerční terapie bez doporučení.",
};

const icons = [Phone, FileText, CreditCard];

export default function JakSeObjednat() {
  return (
    <>
      <PageHeader
        eyebrow="Jak se objednat"
        title="Tři jednoduché cesty"
        intro="Objednání upřednostňujeme telefonicky — dostupnost termínů se mění podle obsazenosti, e-mailem proto neobjednáváme."
      />

      <section className="bg-snow py-24">
        <Container>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {bookingSteps.map((s, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div className="flex h-full flex-col rounded-[24px] border border-linec bg-white p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-soft text-aqua">
                        <Icon className="h-6 w-6" strokeWidth={1.7} />
                      </span>
                      <span className="font-display text-3xl font-bold text-linec">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold text-med-deep">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Poukazy info */}
          <Reveal delay={0.15}>
            <div className="mt-8 flex items-start gap-4 rounded-[20px] border border-linec bg-white p-6">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-aqua" />
              <p className="text-sm leading-relaxed text-slate">
                <strong className="text-med-deep">Poukaz K</strong> — nejprve vás
                vyšetří naše lékařka a sestaví léčebný plán.{" "}
                <strong className="text-med-deep">Poukaz FT</strong> — máte-li
                diagnózu potvrzenou, jdete rovnou na fyzioterapii. K návštěvě si
                vezměte kartičku pojišťovny, poukaz a lékařské zprávy.
              </p>
            </div>
          </Reveal>

          {/* Ordinační hodiny lékaře */}
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-[24px] bg-med-deep p-8 text-white">
                <h2 className="font-display text-xl font-bold">
                  Ordinační hodiny — {site.doctor}
                </h2>
                <dl className="mt-6 space-y-2.5">
                  {hoursLekar.map((d) => (
                    <div
                      key={d.day}
                      className="flex justify-between gap-4 border-b border-white/10 pb-2.5"
                    >
                      <dt className="text-sm text-white/70">{d.day}</dt>
                      <dd className="font-mono text-sm text-white">{d.h}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-center rounded-[24px] border border-linec bg-white p-8">
                <h2 className="font-display text-xl font-bold text-med-deep">
                  Objednávejte telefonicky
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  Polední pauza 11:30–12:00 (čtvrtek 12:00–12:30) — v tu dobu
                  hovory nepřijímáme.
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={`tel:${site.phone1Intl}`}
                    className="flex items-center gap-4 rounded-2xl bg-aqua px-5 py-4 font-display text-2xl font-bold text-white transition-colors hover:bg-[#279387]"
                  >
                    <Phone className="h-6 w-6" />
                    {site.phone1}
                  </a>
                  <a
                    href={`tel:${site.phone2Intl}`}
                    className="flex items-center gap-4 rounded-2xl bg-med px-5 py-4 font-display text-2xl font-bold text-white transition-colors hover:bg-med-2"
                  >
                    <Phone className="h-6 w-6" />
                    {site.phone2}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

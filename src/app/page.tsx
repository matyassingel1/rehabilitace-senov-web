import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ReliefWave } from "@/components/sections/ReliefWave";
import { CTASection } from "@/components/sections/CTASection";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { therapyGroups, team, insurances } from "@/data/content";

export default function Home() {
  const featuredTherapies = therapyGroups.slice(0, 4);
  const featuredTeam = team.slice(0, 4);
  return (
    <>
      <Hero />

      {/* ⭐ Celoobrazovková scroll animace — vlna bolesti se vyhlazuje */}
      <ReliefWave />

      {/* Terapie přehled */}
      <section className="bg-snow py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <Eyebrow>Naše terapie</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-tight mt-4 font-display text-[clamp(28px,4vw,52px)] font-bold text-med-deep">
                  Přes 30 procedur pod jednou střechou
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href="/terapie"
                className="group inline-flex items-center gap-2 rounded-xl border-2 border-med px-6 py-3 text-sm font-bold text-med transition-colors hover:bg-med hover:text-white"
              >
                Všechny terapie
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTherapies.map((g, i) => {
              const Icon = g.icon;
              return (
                <Reveal key={g.title} delay={(i % 4) * 0.07}>
                  <Link
                    href="/terapie"
                    className="group flex h-full flex-col rounded-[22px] border border-linec bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-aqua hover:shadow-[0_20px_45px_-20px_rgba(47,181,168,0.4)]"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-soft text-aqua">
                      <Icon className="h-6 w-6" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold leading-tight text-med-deep">
                      {g.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {g.items.slice(0, 3).join(" · ")}
                      {g.items.length > 3 ? " …" : ""}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Pojišťovny pás */}
      <section className="border-y border-linec bg-white py-12">
        <Container>
          <Reveal>
            <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-aqua" />
                <p className="font-display text-lg font-bold text-med-deep">
                  Smluvní partner 5 zdravotních pojišťoven
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {insurances.map((p) => (
                  <span
                    key={p.code}
                    className="rounded-full border border-linec bg-snow px-4 py-2 font-mono text-xs font-semibold text-med"
                  >
                    {p.code} · {p.name.match(/\(([^)]+)\)/)?.[1] ?? p.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Tým */}
      <section className="bg-snow-2 py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Reveal>
                <Eyebrow>Kdo se o vás stará</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display-tight mt-4 font-display text-[clamp(28px,4vw,52px)] font-bold text-med-deep">
                  Lékařka a 7 specialistů
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                href="/tym"
                className="group inline-flex items-center gap-2 rounded-xl border-2 border-med px-6 py-3 text-sm font-bold text-med transition-colors hover:bg-med hover:text-white"
              >
                Celý tým
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featuredTeam.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.07}>
                <Link href="/tym" className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] border border-linec bg-white">
                    <Image
                      src={p.photo}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover photo-clinic transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold leading-tight text-med-deep">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-mutedc">{p.role}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

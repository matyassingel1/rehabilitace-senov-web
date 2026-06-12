"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container, PulseIcon } from "@/components/ui/primitives";
import { site } from "@/data/site";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.65,
    delay,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-snow pt-32 pb-16 md:pt-36">
      <div className="absolute inset-0 waves-light" aria-hidden />
      {/* jemný aqua glow */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[640px] rounded-full bg-aqua/10 blur-[120px]" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.span
              {...fade(0.1)}
              className="inline-flex items-center gap-2.5 rounded-full border border-linec bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-med"
            >
              <PulseIcon className="h-3.5 w-7 text-aqua" />
              {site.tagline}
            </motion.span>

            <motion.h1
              {...fade(0.25)}
              className="display-tight mt-7 font-display text-[clamp(40px,6.2vw,88px)] font-bold text-med-deep"
            >
              Vrátíme vás
              <br />
              do <span className="text-aqua">pohybu.</span>
            </motion.h1>

            <motion.p
              {...fade(0.45)}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate"
            >
              Rehabilitační centrum {site.doctor} v Šenově u Ostravy — fyzioterapie,
              rázová vlna, TR-Therapy, masáže a přes 30 dalších procedur. Na
              pojišťovnu i přímo.
            </motion.p>

            <motion.div {...fade(0.6)} className="mt-9 flex flex-wrap gap-3">
              <Button href={`tel:${site.phone1Intl}`} variant="aqua" size="lg" icon={false}>
                <Phone className="h-4 w-4" />
                {site.phone1}
              </Button>
              <Button href="/terapie" variant="outline" size="lg">
                Naše terapie
              </Button>
            </motion.div>

            <motion.div
              {...fade(0.75)}
              className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-linec pt-7"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-aqua" />
                <div>
                  <p className="font-display text-base font-bold text-med-deep">
                    5 pojišťoven
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mutedc">
                    VZP · VoZP · ČPZP · ZPMV · RBP
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-aqua" />
                <div>
                  <p className="font-display text-base font-bold text-med-deep">
                    Út–Čt do 19:00
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mutedc">
                    prodloužená provozní doba
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-linec shadow-[0_30px_70px_-28px_rgba(15,44,84,0.4)]">
                <Image
                  src="/foto/cvicebna-tym.jpg"
                  alt="Cvičebna LTV a tým rehabilitačního centra"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover photo-clinic"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-med px-5 py-4 text-white shadow-xl">
                <span className="flex h-10 w-12 items-center justify-center rounded-xl bg-aqua">
                  <PulseIcon className="h-4 w-8" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-none">
                    {site.doctor}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-blue">
                    rehabilitační &amp; sportovní medicína
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Container, PulseIcon } from "@/components/ui/primitives";
import { site } from "@/data/site";

// 4 kroky pacientovy cesty (reálný proces z webu)
const stages = [
  {
    n: "01",
    title: "Objednání",
    tag: "Začínáme",
    text: "Zavoláte na 596 811 289 — domluvíme termín. Na pojišťovnu s poukazem od lékaře, komerční terapie rovnou bez doporučení.",
    img: "/foto/budova.jpg",
    cta: { label: "Jak se objednat", href: "/jak-se-objednat" },
  },
  {
    n: "02",
    title: "Vyšetření lékařem",
    tag: "Diagnóza",
    text: "MUDr. Kateřina Šochová, specialistka rehabilitační a sportovní medicíny, sestaví léčebný plán přesně pro vás.",
    img: "/foto/sochova-pristroje.jpg",
    cta: { label: "Náš tým", href: "/tym" },
  },
  {
    n: "03",
    title: "Terapie na míru",
    tag: "Léčíme",
    text: "Fyzioterapie, rázová vlna, TR-Therapy, masáže, lymfodrenáže, zábaly i kryoterapie — přes 30 procedur pod jednou střechou.",
    img: "/foto/btl-zada.jpg",
    cta: { label: "Všechny terapie", href: "/terapie" },
  },
  {
    n: "04",
    title: "Pohyb bez bolesti",
    tag: "Úleva",
    text: "Cílem není jen potlačit bolest, ale vrátit vám volný pohyb a kvalitu života — dlouhodobě.",
    img: "/foto/rodina.jpg",
    cta: { label: "Objednat se", href: "/kontakt" },
  },
];

/* Vlna bolesti → klid. Stejná struktura bodů → plynulá interpolace mezi stavy.
   viewBox 1440×600, vlna vede středem. */
const W1 =
  "M-20,300 C70,80 160,520 270,140 C380,560 470,60 560,480 C650,100 740,540 830,160 C920,520 1010,80 1100,460 C1190,120 1280,500 1370,200 C1420,360 1450,280 1470,300";
const W2 =
  "M-20,300 C70,170 160,430 270,210 C380,440 470,180 560,400 C650,190 740,420 830,230 C920,420 1010,190 1100,390 C1190,210 1280,400 1370,250 C1420,330 1450,290 1470,300";
const W3 =
  "M-20,300 C70,245 160,355 270,265 C380,350 470,255 560,340 C650,260 740,345 830,275 C920,345 1010,265 1100,330 C1190,270 1280,335 1370,285 C1420,310 1450,295 1470,300";
const W4 =
  "M-20,300 C70,298 160,302 270,299 C380,302 470,298 560,301 C650,299 740,301 830,300 C920,301 1010,299 1100,300 C1190,300 1280,300 1370,300 C1420,300 1450,300 1470,300";

export function ReliefWave() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const total = stages.length;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.max(0, Math.min(total - 1, Math.floor(v * total))));
  });

  // Vlna se postupně vyhlazuje (interpolace mezi 4 stavy křivky)
  const waveD = useTransform(scrollYProgress, [0, 0.33, 0.66, 0.95], [W1, W2, W3, W4]);
  // Barva vlny: napjatá modrá → uklidňující aqua
  const waveColor = useTransform(
    scrollYProgress,
    [0, 0.95],
    ["#1c4b89", "#2fb5a8"],
  );

  return (
    <section
      ref={ref}
      aria-label="Jak probíhá léčba"
      className="relative bg-snow-2"
      style={{ height: `${total * 115}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 waves-light" aria-hidden />

        {/* ===== Celoobrazovková vlna (pozadí) ===== */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          {/* stín vlny */}
          <motion.path
            d={reduce ? W4 : waveD}
            fill="none"
            stroke="rgba(28,75,137,0.08)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* hlavní vlna */}
          <motion.path
            d={reduce ? W4 : waveD}
            fill="none"
            stroke={reduce ? "#2fb5a8" : waveColor}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        {/* ===== Obsah ===== */}
        <Container className="relative z-10 w-full">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-aqua">
                <PulseIcon className="h-3.5 w-7" />
                Jak to u nás probíhá
              </span>
              <h2 className="display-tight mt-3 font-display text-[clamp(30px,4.5vw,56px)] font-bold text-med-deep">
                Cesta k úlevě
              </h2>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              {stages.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all duration-400 ${
                    i === active ? "w-8 bg-aqua" : "w-2 bg-linec"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            {/* text panely */}
            <div className="relative order-2 h-[320px] sm:h-[280px] lg:order-1">
              {stages.map((s, i) => (
                <motion.div
                  key={s.n}
                  className="absolute inset-0"
                  animate={{
                    opacity: active === i ? 1 : 0,
                    y: reduce ? 0 : active === i ? 0 : 16,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ pointerEvents: active === i ? "auto" : "none" }}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-med font-display text-lg font-bold text-white">
                      {s.n}
                    </span>
                    <span className="rounded-full bg-aqua-soft px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-aqua">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="display-tight mt-5 font-display text-[clamp(34px,4.5vw,60px)] font-bold text-med-deep">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-slate">{s.text}</p>
                  <Link
                    href={s.cta.href}
                    className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-med px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-med-2"
                  >
                    {s.cta.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* foto panely */}
            <div className="relative order-1 aspect-[4/3] w-full lg:order-2">
              {stages.map((s, i) => (
                <motion.div
                  key={s.n}
                  className="absolute inset-0 overflow-hidden rounded-[26px] border border-linec bg-white shadow-[0_28px_60px_-26px_rgba(15,44,84,0.35)]"
                  animate={{
                    opacity: active === i ? 1 : 0,
                    scale: reduce ? 1 : active === i ? 1 : 0.965,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover photo-clinic"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* trvalý telefon */}
          <div className="mt-10 hidden items-center gap-3 font-mono text-xs text-mutedc lg:flex">
            <Phone className="h-3.5 w-3.5 text-aqua" />
            Objednání: {site.phone1} · {site.phone2}
          </div>
        </Container>
      </div>
    </section>
  );
}

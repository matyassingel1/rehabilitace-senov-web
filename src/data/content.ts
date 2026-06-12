// Reálný obsah z rehabilitace-senov.cz
import type { LucideIcon } from "lucide-react";
import {
  Zap,
  Waves,
  HandHeart,
  Snowflake,
  Activity,
  Sparkles,
  Droplets,
  HeartPulse,
} from "lucide-react";

export interface TherapyGroup {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export const therapyGroups: TherapyGroup[] = [
  {
    icon: Zap,
    title: "Rázová vlna a moderní přístroje",
    items: [
      "Rázová vlna",
      "BTL-6000 Super Inductive System",
      "BTL-6000 TR-Therapy (radiofrekvence)",
      "BTL 4000 Premium",
      "Krátkovlnná diatermie",
      "Laserová sprcha",
    ],
  },
  {
    icon: Activity,
    title: "Fyzioterapie a cvičení",
    items: [
      "Individuální fyzioterapie a LTV",
      "McKenzie diagnostika a terapie",
      "Dornova metoda",
      "SM systém",
      "Kinezio tejpování",
      "VibroGym",
    ],
  },
  {
    icon: HandHeart,
    title: "Masáže",
    items: [
      "Sportovní a léčebné masáže",
      "Thajské masáže",
      "Bowenova tlaková masáž",
      "Reflexní terapie",
      "Indická masáž hlavy a šíje",
      "Lávové kameny, baňkování s aromaterapií",
    ],
  },
  {
    icon: Droplets,
    title: "Vodoléčba a zábaly",
    items: [
      "Rašelinové zábaly",
      "Suché uhličité koupele (CO2)",
      "Suchá masážní vana Aqua ThermoJet",
      "Hydrogalvanická končetinová vana",
    ],
  },
  {
    icon: Waves,
    title: "Lymfodrenáž a elektroléčba",
    items: [
      "Manuální i přístrojová lymfodrenáž",
      "Elektroléčba a elektrostimulace",
      "Ultrazvuk",
      "Plynové injekce CO2",
    ],
  },
  {
    icon: Snowflake,
    title: "Kryoterapie",
    items: ["Lokální kryoterapie −160 °C"],
  },
  {
    icon: HeartPulse,
    title: "Lékařská péče",
    items: [
      "Vyšetření lékařem RFM",
      "Konzultace sportovní medicíny",
      "Fyziologická regulační medicína — kolagenové injekce",
    ],
  },
  {
    icon: Sparkles,
    title: "Estetická medicína",
    items: [
      "Estetická rázová vlna X-Wave",
      "Injekční mezoterapie / lipolýza",
      "Estetické ošetření v rehabilitaci",
    ],
  },
];

// Ceník — vybrané položky (z webu)
export const pricing = [
  { name: "Rázová vlna — 1 aplikace (akce)", price: "550 Kč" },
  { name: "Rázová vlna — balíček 4 aplikací + vstupní vyšetření", price: "1 700 Kč" },
  { name: "TR-Therapy — 1 ošetření", price: "1 250 Kč" },
  { name: "TR-Therapy — balíček 3 ošetření", price: "3 300 Kč" },
  { name: "TR-Therapy — balíček 4 ošetření", price: "4 200 Kč" },
  { name: "Masáže", price: "od 390 Kč" },
  { name: "Lokální kryoterapie — 1 aplikace (max 5 min)", price: "200 Kč" },
  { name: "Zábaly CO2 — 5 aplikací", price: "1 600 Kč" },
  { name: "Suchá masážní vana — 15 min", price: "250 Kč" },
  { name: "Suchá masážní vana — 20 min", price: "280 Kč" },
];

export const insurances = [
  { code: "111", name: "Všeobecná zdravotní pojišťovna (VZP)", note: "od 1. 1. 2023" },
  { code: "201", name: "Vojenská zdravotní pojišťovna ČR (VoZP)" },
  { code: "205", name: "Česká průmyslová zdravotní pojišťovna (ČPZP)" },
  { code: "211", name: "ZP Ministerstva vnitra ČR (ZPMV)" },
  { code: "213", name: "RBP, zdravotní pojišťovna" },
];

export interface Person {
  name: string;
  role: string;
  photo: string;
}

export const team: Person[] = [
  {
    name: "MUDr. Kateřina Šochová",
    role: "Vedoucí odborný lékař NZZ · rehabilitační a sportovní medicína",
    photo: "/foto/tym/sochova.jpg",
  },
  {
    name: "Bc. Alice Švábová Kempná",
    role: "Vedoucí odborný fyzioterapeut",
    photo: "/foto/tym/svabova.jpg",
  },
  {
    name: "Mgr. Monika Kypúsová",
    role: "Registrovaný odborný fyzioterapeut",
    photo: "/foto/tym/kypusova.jpg",
  },
  {
    name: "Bc. Natálie Vartecká",
    role: "Registrovaný odborný fyzioterapeut",
    photo: "/foto/tym/vartecka.jpg",
  },
  {
    name: "Mgr. Jana Hajdučková",
    role: "Registrovaný odborný fyzioterapeut",
    photo: "/foto/tym/hajduckova.jpg",
  },
  {
    name: "Mgr. Irena Švandová",
    role: "Registrovaný odborný fyzioterapeut",
    photo: "/foto/tym/svandova.jpg",
  },
  {
    name: "Daniel Jureček",
    role: "Odborný zdravotní a sportovní masér",
    photo: "/foto/tym/jurecek.jpg",
  },
  {
    name: "Daniel Krupa",
    role: "Ekonomický provozní ředitel NZZ",
    photo: "/foto/tym/krupa.jpg",
  },
];

// Jak se objednat — kroky (z webu)
export const bookingSteps = [
  {
    title: "Zavolejte nám",
    text: "Objednání upřednostňujeme telefonicky na 596 811 289 nebo 602 544 939 — dostupnost termínů se mění podle obsazenosti. Polední pauza 11:30–12:00 (čt 12:00–12:30).",
  },
  {
    title: "Péče na pojišťovnu",
    text: "Potřebujete platnou kartičku smluvní pojišťovny a poukaz od lékaře: Poukaz K (nejprve vyšetření naším lékařem) nebo Poukaz FT (rovnou na fyzioterapii).",
  },
  {
    title: "Přímá platba bez poukazu",
    text: "Masáže, rázová vlna, TR-Therapy, kryoterapie a estetické procedury — bez doporučení, stačí zavolat. Komerční terapie lze objednat i online.",
  },
];

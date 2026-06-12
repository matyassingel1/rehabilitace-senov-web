// Reálná data z rehabilitace-senov.cz — nikdy neměnit na vymyšlené hodnoty.
export const site = {
  name: "Rehabilitační centrum Šenov",
  shortName: "Rehabilitace Šenov",
  doctor: "MUDr. Kateřina Šochová",
  tagline: "Nestátní zdravotnické zařízení ambulantního typu",
  claim: "Cesta k úlevě začíná tady.",
  phone1: "596 811 289",
  phone1Intl: "+420596811289",
  phone2: "602 544 939",
  phone2Intl: "+420602544939",
  emailRecepce: "recepce@rehabilitace-senov.cz",
  emailInfo: "info@rehabilitace-senov.cz",
  ico: "87287528",
  dic: "CZ7751145226",
  address: {
    street: "Vráclavská 1601",
    city: "Šenov u Ostravy",
    zip: "739 34",
    full: "Vráclavská 1601, 739 34 Šenov u Ostravy",
    note: "Pravá část zdravotního střediska, vchod vedle veterinární ordinace",
  },
  area: "Šenov · Havířov · Ostrava · Frýdek-Místek · Petřvald · Vratimov · Orlová · Karviná",
  facebook: "https://www.facebook.com/Centrum.Rehabilitace.Senov",
  instagram: "https://www.instagram.com/rehabilitacni.centrum.senov/",
  youtube: "https://www.youtube.com/channel/UCVOa-3j2lW_2PqpDAwufQzw",
  bookingUrl: "https://agenda.clickdoc.be/short/Yx4LgoYknyz98YNn",
  origin: "https://www.rehabilitace-senov.cz",
  mapsQuery: "Vráclavská 1601, Šenov u Ostravy",
} as const;

export const nav = [
  { label: "Úvod", href: "/" },
  { label: "Terapie", href: "/terapie" },
  { label: "Ceník", href: "/cenik" },
  { label: "Náš tým", href: "/tym" },
  { label: "Jak se objednat", href: "/jak-se-objednat" },
  { label: "Pojišťovny", href: "/pojistovny" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export const hoursProvoz = [
  { day: "Pondělí", h: "07:00 – 15:30" },
  { day: "Úterý", h: "07:00 – 19:00" },
  { day: "Středa", h: "07:00 – 19:00" },
  { day: "Čtvrtek", h: "07:00 – 19:00" },
  { day: "Pátek", h: "07:00 – 15:30" },
];

export const hoursLekar = [
  { day: "Pondělí", h: "07:00 – 15:30" },
  { day: "Úterý", h: "12:00 – 19:00" },
  { day: "Středa", h: "07:00 – 15:30" },
  { day: "Čtvrtek", h: "09:00 – 17:00" },
  { day: "Pátek", h: "07:00 – 15:00" },
];

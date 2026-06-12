import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone, Building } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { site, hoursProvoz } from "@/data/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Rehabilitační centrum Šenov — Vráclavská 1601, Šenov u Ostravy. Telefon 596 811 289, 602 544 939.",
};

const mapSrc =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(site.mapsQuery) +
  "&z=15&output=embed";

export default function Kontakt() {
  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Najdete nás v Šenově"
        intro={`${site.address.full} — ${site.address.note?.toLowerCase()}.`}
      />

      <section className="bg-snow py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <Reveal>
                <div className="rounded-[26px] bg-med-deep p-8 text-white md:p-10">
                  <h2 className="font-display text-2xl font-bold">{site.name}</h2>
                  <p className="mt-1 text-sm text-muted-blue">{site.doctor}</p>
                  <div className="mt-7 space-y-3">
                    <a
                      href={`tel:${site.phone1Intl}`}
                      className="flex items-center gap-4 rounded-2xl bg-aqua px-5 py-4 font-display text-2xl font-bold text-white transition-colors hover:bg-[#279387]"
                    >
                      <Phone className="h-6 w-6" />
                      {site.phone1}
                    </a>
                    <a
                      href={`tel:${site.phone2Intl}`}
                      className="flex items-center gap-3 text-white/85 transition-colors hover:text-aqua"
                    >
                      <Phone className="h-4 w-4 text-aqua" />
                      {site.phone2}
                    </a>
                    <a
                      href={`mailto:${site.emailRecepce}`}
                      className="flex items-center gap-3 text-white/85 transition-colors hover:text-aqua"
                    >
                      <Mail className="h-4 w-4 text-aqua" />
                      {site.emailRecepce}
                    </a>
                    <p className="flex items-start gap-3 text-white/85">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
                      {site.address.full}
                    </p>
                    <div className="flex items-start gap-3 text-white/85">
                      <Building className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
                      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-xs">
                        <dt className="text-muted-blue">IČO</dt>
                        <dd>{site.ico}</dd>
                        <dt className="text-muted-blue">DIČ</dt>
                        <dd>{site.dic}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-[26px] border border-linec bg-white p-8">
                  <h3 className="font-display text-lg font-bold text-med-deep">
                    Provozní doba
                  </h3>
                  <dl className="mt-4 space-y-2">
                    {hoursProvoz.map((d) => (
                      <div
                        key={d.day}
                        className="flex justify-between gap-4 border-b border-linec pb-2"
                      >
                        <dt className="text-sm text-slate">{d.day}</dt>
                        <dd className="font-mono text-sm font-semibold text-med">
                          {d.h}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6">
              <Reveal delay={0.1}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] border border-linec">
                  <Image
                    src="/foto/budova-leto.jpg"
                    alt="Budova rehabilitačního centra Šenov"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover photo-clinic"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="overflow-hidden rounded-[26px] border border-linec">
                  <iframe
                    title="Mapa — Rehabilitační centrum Šenov"
                    src={mapSrc}
                    width="100%"
                    height="300"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

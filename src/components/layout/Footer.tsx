import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { nav, site, hoursProvoz } from "@/data/site";
import { Container, PulseIcon } from "@/components/ui/primitives";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-med-deep text-white">
      <div className="h-1 w-full bg-aqua" />
      <div className="absolute inset-0 dots-on-dark opacity-40" aria-hidden />

      <Container className="relative z-10 py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-12 items-center justify-center rounded-xl bg-aqua text-white">
                <PulseIcon className="h-4 w-8" />
              </span>
              <span className="font-display text-xl font-bold">
                Rehabilitace Šenov
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-blue">
              {site.tagline}. Vedoucí lékařka {site.doctor}. Smluvní partner 5
              zdravotních pojišťoven.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`tel:${site.phone1Intl}`}
                className="flex items-center gap-3 text-white/85 transition-colors hover:text-aqua"
              >
                <Phone className="h-4 w-4 text-aqua" />
                {site.phone1} · {site.phone2}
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
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-aqua">
              Navigace
            </h3>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-1.5 text-sm text-white/60 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-aqua">
              <Clock className="h-3.5 w-3.5" />
              Provozní doba
            </h3>
            <dl className="space-y-1.5 text-sm">
              {hoursProvoz.map((d) => (
                <div key={d.day} className="flex justify-between gap-3">
                  <dt className="text-white/60">{d.day}</dt>
                  <dd className="font-mono text-xs text-white/85">{d.h}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-aqua">
              Fakturační údaje
            </h3>
            <dl className="space-y-2 font-mono text-xs text-white/60">
              <div className="flex justify-between gap-4">
                <dt>IČO</dt>
                <dd className="text-white">{site.ico}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>DIČ</dt>
                <dd className="text-white">{site.dic}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-muted-blue">
              Spádová oblast: {site.area}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 font-mono text-[11px] uppercase tracking-[0.1em] text-white/40 md:flex-row md:items-center">
          <p>© {year} {site.name} · {site.doctor}</p>
          <p>Fyzioterapie · Rehabilitace · Masáže</p>
        </div>
      </Container>
    </footer>
  );
}

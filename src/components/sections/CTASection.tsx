import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container, PulseIcon } from "@/components/ui/primitives";
import { Reveal } from "@/components/animations/Reveal";
import { site } from "@/data/site";

interface Props {
  title?: string;
  text?: string;
}

export function CTASection({ title, text }: Props) {
  return (
    <section className="bg-snow py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-med-deep p-10 text-white md:p-16">
            <div className="absolute inset-0 dots-on-dark opacity-50" aria-hidden />
            <PulseIcon className="pointer-events-none absolute -right-8 bottom-6 h-40 w-80 text-white/5" />
            <div className="relative z-10 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-aqua">
                  <PulseIcon className="h-3.5 w-7" />
                  Objednejte se
                </span>
                <h2 className="display-tight mt-4 max-w-xl font-display text-[clamp(28px,4vw,48px)] font-bold">
                  {title ?? "Bolest nepočká. Zavolejte nám ještě dnes."}
                </h2>
                <p className="mt-4 max-w-md text-muted-blue">
                  {text ??
                    "Objednání upřednostňujeme telefonicky — termíny se mění podle obsazenosti. Komerční terapie lze objednat i online."}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button href={`tel:${site.phone1Intl}`} variant="aqua" icon={false}>
                  <Phone className="h-4 w-4" />
                  {site.phone1}
                </Button>
                <Button href={site.bookingUrl} variant="outlineLight">
                  Online objednání
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

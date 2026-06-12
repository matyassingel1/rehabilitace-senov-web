import { Reveal } from "@/components/animations/Reveal";
import { Container, Eyebrow } from "./primitives";

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
}

export function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-linec bg-snow pt-36 pb-14 md:pt-44 md:pb-20">
      <div className="absolute inset-0 waves-light" aria-hidden />
      <div className="pointer-events-none absolute -top-32 right-0 h-[380px] w-[520px] rounded-full bg-aqua/10 blur-[110px]" />
      <Container className="relative z-10">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="display-tight mt-5 max-w-4xl font-display text-[clamp(38px,6vw,84px)] font-bold text-med-deep">
            {title}
          </h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">{intro}</p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}

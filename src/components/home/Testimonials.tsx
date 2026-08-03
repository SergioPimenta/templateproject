import { useEffect, useState } from 'react';
import { Eyebrow, Heading, Reveal } from './harmonizeUi';
import { cn } from '../../lib/cn';

const testimonials = [
  {
    quote:
      'Troquei o home office pelo harmonizeoser depois de três meses. Rendo mais em menos tempo — e ainda fiz amigos.',
    name: 'Marina Kowalski',
    role: 'Designer de produto',
    initials: 'MK',
  },
  {
    quote:
      'A sala privativa deu identidade pro nosso time sem o custo de um escritório tradicional. Melhor decisão do ano.',
    name: 'Rafael Duarte',
    role: 'Fundador, estúdio de branding',
    initials: 'RD',
  },
  {
    quote:
      'O que mais gosto é o clima: gente aberta a trocar ideia, muita luz natural, ninguém grita reunião pelo corredor.',
    name: 'Ana Beatriz Lima',
    role: 'Consultora financeira',
    initials: 'AL',
  },
];

export const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((v) => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, [paused]);

  const current = testimonials[active];

  return (
    <section className="page-px py-24 lg:py-28">
      <div className="mx-auto max-w-[820px] text-center">
        <Reveal>
          <Eyebrow center>Quem trabalha por aqui</Eyebrow>
          <Heading className="mx-auto">Não é só sobre o espaço.</Heading>
        </Reveal>

        <Reveal
          delay={100}
          className="mt-12 rounded-[28px] border border-ink/8 bg-cream p-10 lg:p-14"
        >
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <p
              key={active}
              className="animate-fade-up font-display text-[clamp(1.2rem,2.4vw,1.6rem)] leading-[1.5] font-normal text-ink italic"
            >
              “{current.quote}”
            </p>
            <div key={`${active}-meta`} className="animate-fade-up mt-8 flex items-center justify-center gap-3 [animation-delay:80ms]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-dim font-display text-[13px] font-semibold text-sage-700">
                {current.initials}
              </span>
              <div className="text-left">
                <strong className="block text-[13.5px] font-semibold text-ink">{current.name}</strong>
                <span className="text-xs text-stone-light">{current.role}</span>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Ver depoimento de ${t.name}`}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    i === active ? 'w-6 bg-sage-700' : 'w-1.5 bg-ink/15 hover:bg-ink/30',
                  )}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

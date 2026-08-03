import { BtnGhost, BtnSage, CanopyMotif, IconTile } from './harmonizeUi';
import { ArrowIcon, CoffeeIcon, SunIcon, UsersIcon, WifiIcon } from './icons';

const badges = [
  { title: 'Wi-Fi de 500 Mbps', desc: 'Fibra dedicada, sem quedas', icon: <WifiIcon /> },
  { title: 'Café especial à vontade', desc: 'Torra local, sempre fresco', icon: <CoffeeIcon /> },
  { title: 'Comunidade de verdade', desc: '180+ pessoas conectadas', icon: <UsersIcon /> },
];

export const Hero = () => (
  <section className="relative overflow-hidden pt-[150px] pb-24 page-px lg:pt-[190px] lg:pb-32">
    <CanopyMotif className="-top-24 -left-40 h-[520px] w-[520px] opacity-70" />
    <CanopyMotif className="-right-32 bottom-0 h-[420px] w-[420px] opacity-50" muted />

    <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
      <div>
        <div className="animate-fade-up mb-6 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-sage-700 uppercase before:block before:h-px before:w-7 before:bg-sage-700 before:content-['']">
          Coworking em Curitiba
        </div>

        <h1 className="animate-fade-up mb-7 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.05] font-medium tracking-[-0.02em] text-ink [animation-delay:80ms]">
          Um espaço para <em className="font-normal text-sage-700 italic">harmonizar</em> trabalho, pessoas e propósito.
        </h1>

        <p className="animate-fade-up mb-10 max-w-[440px] text-[17px] leading-[1.75] font-light text-stone [animation-delay:160ms]">
          Estações compartilhadas, salas privativas e uma comunidade real — cercados por luz natural e muito
          verde, no coração de Curitiba, a cidade mais arborizada do Brasil.
        </p>

        <div className="animate-fade-up flex flex-wrap items-center gap-4 [animation-delay:240ms]">
          <BtnSage href="#contato">
            Agendar visita
            <ArrowIcon />
          </BtnSage>
          <BtnGhost href="#planos">Ver planos</BtnGhost>
        </div>

        <div className="animate-fade-up mt-14 grid grid-cols-1 gap-6 border-t border-ink/8 pt-9 sm:grid-cols-3 [animation-delay:320ms]">
          {badges.map((badge) => (
            <div key={badge.title} className="flex items-start gap-3">
              <IconTile size="sm">{badge.icon}</IconTile>
              <div>
                <strong className="block text-[13px] font-semibold text-ink">{badge.title}</strong>
                <p className="mt-0.5 text-xs leading-snug text-stone-light">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-fade-up relative [animation-delay:280ms] [animation-duration:0.9s]">
        <div className="overflow-hidden rounded-[28px] border border-ink/8 bg-cream shadow-[0_50px_90px_-30px_rgba(44,54,39,0.35)]">
          <div className="flex items-center justify-between border-b border-ink/8 px-6 py-4">
            <span className="font-display text-[14px] font-medium text-ink">harmonizeoser · agora</span>
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-sage-700">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-sage" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage-700" />
              </span>
              aberto até 20h
            </span>
          </div>

          <div className="p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-[0.1em] text-stone-light uppercase">
                Estações livres agora
              </span>
              <span className="font-display text-[15px] font-semibold text-ink">8 / 12</span>
            </div>
            <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-sage-dim">
              <div className="h-full w-2/3 rounded-full bg-sage-700" />
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-2xl border border-ink/8 bg-sand px-4 py-3.5">
                <div>
                  <strong className="block text-[13.5px] font-medium text-ink">Sala Brisa</strong>
                  <span className="text-xs text-stone-light">Sala de atendimento · 2 lugares</span>
                </div>
                <span className="rounded-full bg-sage-dim px-3 py-1 text-[11px] font-semibold text-sage-700">
                  livre agora
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-ink/8 bg-sand px-4 py-3.5">
                <div>
                  <strong className="block text-[13.5px] font-medium text-ink">Sala Cachoeira</strong>
                  <span className="text-xs text-stone-light">Sala de atendimento · 4 lugares</span>
                </div>
                <span className="rounded-full bg-mist-light px-3 py-1 text-[11px] font-medium text-stone">
                  até 15h
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-7 -left-6 flex items-center gap-3 rounded-2xl border border-ink/8 bg-cream px-5 py-4 shadow-[0_24px_50px_-20px_rgba(44,54,39,0.35)] sm:-left-10">
          <IconTile size="md" className="bg-sage-700 text-cream">
            <SunIcon />
          </IconTile>
          <div className="text-xs">
            <strong className="block font-display text-[15px] font-medium text-ink">100% luz natural</strong>
            <span className="text-stone-light">em todos os ambientes</span>
          </div>
        </div>

        <div className="absolute -top-6 -right-4 rounded-2xl border border-ink/8 bg-cream px-4 py-3 text-center shadow-[0_20px_40px_-18px_rgba(44,54,39,0.3)]">
          <strong className="block font-display text-[17px] font-semibold text-ink">4.9 ★</strong>
          <span className="text-[10px] text-stone-light">avaliação dos membros</span>
        </div>
      </div>
    </div>
  </section>
);

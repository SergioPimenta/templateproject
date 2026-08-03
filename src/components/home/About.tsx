import { CanopyMotif, Eyebrow, Heading, Lead, Reveal } from './harmonizeUi';
import { LeafIcon, SunIcon, UsersIcon } from './icons';

const values = [
  { icon: <SunIcon />, title: 'Equilíbrio', desc: 'Ambientes pensados para render mais sem esgotar você.' },
  { icon: <UsersIcon />, title: 'Comunidade', desc: 'Pessoas de áreas diferentes, trocando ideia de verdade.' },
  { icon: <LeafIcon />, title: 'Natureza', desc: 'Luz natural e a Curitiba mais verde do dia a dia.' },
];

export const About = () => (
  <section id="sobre" className="relative overflow-hidden bg-sage-900 page-px py-24 text-cream lg:py-32">
    <CanopyMotif className="-top-20 -right-20 h-[420px] w-[420px] opacity-30" muted />

    <div className="relative z-10 mx-auto grid max-w-[1320px] items-start gap-16 lg:grid-cols-[1fr_1fr]">
      <Reveal>
        <Eyebrow tone="cream">Sobre o harmonizeoser</Eyebrow>
        <Heading tone="cream">
          Nascemos na cidade mais arborizada do Brasil — e isso mudou nosso jeito de trabalhar.
        </Heading>
        <Lead tone="cream" className="mt-6 max-w-none">
          Curitiba tem mais de 50 parques e bosques e uma relação com o verde que poucas cidades têm.
          Trouxemos isso para dentro do coworking: menos estímulo, mais foco, e uma comunidade que se
          apoia — não só compartilha uma mesa.
        </Lead>
        <Lead tone="cream" className="mt-4 max-w-none">
          O harmonizeoser existe para provar que produtividade e bem-estar não competem entre si. Eles se
          complementam, quando o espaço é desenhado para isso.
        </Lead>
      </Reveal>

      <div className="grid gap-5">
        {values.map((value, i) => (
          <Reveal key={value.title} delay={i * 110}>
            <div className="flex items-start gap-4 rounded-2xl border border-cream/12 bg-cream/[0.04] p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream/10 text-sage-light [&_svg]:h-5 [&_svg]:w-5">
                {value.icon}
              </span>
              <div>
                <h3 className="font-display text-[17px] font-medium text-cream">{value.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-cream/60">{value.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

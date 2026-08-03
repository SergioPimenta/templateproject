import { Eyebrow, Heading, Reveal } from './harmonizeUi';

const steps = [
  { n: '01', title: 'Escolha seu plano', desc: 'Day pass, flex ou sala privativa — o que fizer sentido para o seu momento.' },
  { n: '02', title: 'Agende uma visita', desc: 'Conheça o espaço, sinta o ambiente e converse com o time antes de decidir.' },
  { n: '03', title: 'Comece no seu ritmo', desc: 'Sem burocracia: entre quando quiser e use o espaço como for melhor pra você.' },
  { n: '04', title: 'Faça parte da comunidade', desc: 'Eventos, trocas e conexões reais entre pessoas que também trabalham por aqui.' },
];

export const HowItWorks = () => (
  <section className="page-px py-24 lg:py-32">
    <div className="mx-auto max-w-[1320px]">
      <Reveal className="mb-16 max-w-xl">
        <Eyebrow>Como funciona</Eyebrow>
        <Heading>Entrar é simples. Ficar é o melhor.</Heading>
      </Reveal>

      <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute top-6 right-0 left-0 hidden h-px bg-ink/10 lg:block" aria-hidden />
        {steps.map((step, i) => (
          <Reveal key={step.n} delay={i * 110} className="relative">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-sage-700/30 bg-sand font-display text-[15px] font-semibold text-sage-700">
              {step.n}
            </div>
            <h3 className="font-display text-[18px] font-medium text-ink">{step.title}</h3>
            <p className="mt-2 text-[14px] leading-[1.7] text-stone">{step.desc}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

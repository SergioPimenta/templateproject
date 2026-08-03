import { useState } from 'react';
import { BtnGhost, BtnSage, Eyebrow, Heading, Lead, Reveal } from './harmonizeUi';
import { CheckIcon } from './icons';
import { cn } from '../../lib/cn';

type Cycle = 'mensal' | 'anual';

const plans = [
  {
    name: 'Day Pass',
    desc: 'Para experimentar ou usar quando precisar, sem compromisso.',
    price: { mensal: 65, anual: 65 },
    unit: '/dia',
    highlight: false,
    features: ['Acesso das 8h às 20h', 'Wi-Fi de fibra 500 Mbps', 'Café especial incluso', '1h de sala de reunião'],
  },
  {
    name: 'Flex',
    desc: 'O plano mais escolhido por quem trabalha aqui todos os dias.',
    price: { mensal: 349, anual: 299 },
    unit: '/mês',
    highlight: true,
    features: [
      'Estação compartilhada ilimitada',
      'Endereço fiscal incluso',
      '3h de sala de reunião por mês',
      'Café especial à vontade',
      'Acesso 24 horas, 7 dias por semana',
    ],
  },
  {
    name: 'Sala Privativa',
    desc: 'Escritório fechado e dedicado ao seu time, do seu jeito.',
    price: { mensal: 1490, anual: 1290 },
    unit: '/mês',
    highlight: false,
    features: [
      'Escritório fechado para até 4 pessoas',
      'Endereço fiscal incluso',
      'Salas de reunião ilimitadas',
      'Acesso 24 horas, 7 dias por semana',
      'Personalização do espaço',
    ],
  },
];

const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

export const Plans = () => {
  const [cycle, setCycle] = useState<Cycle>('mensal');

  return (
    <section id="planos" className="bg-sand-deep page-px py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="mb-12 text-center">
          <Eyebrow center>Planos</Eyebrow>
          <Heading className="mx-auto">Escolha o ritmo que combina com você.</Heading>
          <Lead className="mx-auto mt-5">
            Sem fidelidade, sem letras miúdas. Mude de plano quando sua rotina mudar.
          </Lead>
        </Reveal>

        <Reveal className="mb-14 flex justify-center">
          <div className="inline-flex rounded-full border border-ink/10 bg-cream p-1">
            {(['mensal', 'anual'] as Cycle[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCycle(option)}
                className={cn(
                  'flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-semibold capitalize transition-colors duration-300',
                  cycle === option ? 'bg-sage-700 text-cream' : 'text-stone hover:text-ink',
                )}
              >
                {option}
                {option === 'anual' && (
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-[10px] font-bold',
                      cycle === option ? 'bg-cream/20 text-cream' : 'bg-sage-dim text-sage-700',
                    )}
                  >
                    -15%
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <article
                className={cn(
                  'flex h-full flex-col rounded-[26px] p-8 transition-transform duration-400 hover:-translate-y-1.5',
                  plan.highlight
                    ? 'border border-sage-700 bg-sage-700 text-cream shadow-[0_36px_70px_-28px_rgba(44,54,39,0.5)]'
                    : 'border border-ink/8 bg-cream text-ink',
                )}
              >
                {plan.highlight && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-cream/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-cream uppercase">
                    Mais popular
                  </span>
                )}
                <h3 className="font-display text-[22px] font-medium">{plan.name}</h3>
                <p className={cn('mt-2 text-[13.5px] leading-relaxed', plan.highlight ? 'text-cream/75' : 'text-stone')}>
                  {plan.desc}
                </p>

                <div className="mt-7 flex items-baseline gap-1.5">
                  <span className="font-display text-[15px]">R$</span>
                  <span className="font-display text-[42px] leading-none font-semibold">
                    {formatPrice(plan.price[cycle])}
                  </span>
                  <span className={cn('text-[13px]', plan.highlight ? 'text-cream/70' : 'text-stone-light')}>
                    {plan.unit}
                  </span>
                </div>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13.5px] leading-snug">
                      <span
                        className={cn(
                          'mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full [&_svg]:h-3 [&_svg]:w-3',
                          plan.highlight ? 'bg-cream/20 text-cream' : 'bg-sage-dim text-sage-700',
                        )}
                      >
                        <CheckIcon />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {plan.highlight ? (
                  <BtnSage href="#contato" tone="light" className="mt-8 w-full">
                    Quero esse plano
                  </BtnSage>
                ) : (
                  <BtnGhost href="#contato" className="mt-8 w-full">
                    Quero esse plano
                  </BtnGhost>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

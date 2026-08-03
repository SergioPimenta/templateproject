import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCountUp } from '../../hooks/useCountUp';

const stats = [
  { target: 180, suffix: '+', label: 'Membros ativos', decimals: 0 },
  { target: 14, suffix: '', label: 'Salas & estações', decimals: 0 },
  { target: 8, suffix: '', label: 'Eventos por mês', decimals: 0 },
  { target: 4.9, suffix: '', label: 'Avaliação média', decimals: 1 },
];

const StatItem = ({ target, suffix, label, decimals }: (typeof stats)[number]) => {
  const { ref, visible } = useScrollReveal(0.4);
  const value = useCountUp(target, visible);

  return (
    <div ref={ref as never} className="text-center">
      <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-medium text-cream">
        {value.toFixed(decimals)}
        <span className="text-sage-light">{suffix}</span>
      </div>
      <p className="mt-2 text-[13px] tracking-[0.04em] text-cream/55 uppercase">{label}</p>
    </div>
  );
};

export const Stats = () => (
  <section className="bg-sage-900 page-px py-20">
    <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-y-12 md:grid-cols-4">
      {stats.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  </section>
);

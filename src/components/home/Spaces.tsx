import { CanopyMotif, Eyebrow, Heading, IconTile, Lead, Reveal } from './harmonizeUi';
import { DoorIcon, MeetingIcon, MicIcon, UsersIcon } from './icons';

const spaces = [
  {
    icon: <UsersIcon />,
    title: 'Estações compartilhadas',
    desc: 'Mesas flexíveis num salão amplo e iluminado por luz natural — ideal para o dia a dia leve e criativo.',
  },
  {
    icon: <DoorIcon />,
    title: 'Salas privativas',
    desc: 'Escritórios fechados para times que precisam de foco e identidade própria, com contrato flexível.',
  },
  {
    icon: <MeetingIcon />,
    title: 'Salas de reunião e atendimento',
    desc: 'Ambientes privativos para calls, consultas e atendimentos — Brisa, Flor, Cachoeira, Terra, Árvore e Sol.',
  },
  {
    icon: <MicIcon />,
    title: 'Eventos & auditório',
    desc: 'Espaço para palestras, lançamentos e encontros da comunidade, com capacidade para até 60 pessoas.',
  },
];

export const Spaces = () => (
  <section id="espacos" className="relative overflow-hidden page-px py-24 lg:py-32">
    <CanopyMotif className="top-10 -right-40 h-[440px] w-[440px] opacity-40" muted />

    <div className="relative z-10 mx-auto max-w-[1320px]">
      <Reveal className="mb-16 max-w-xl">
        <Eyebrow>Espaços</Eyebrow>
        <Heading>Um lugar para cada jeito de trabalhar.</Heading>
        <Lead className="mt-5">
          Do dia solo à reunião de equipe, cada ambiente do harmonizeoser foi pensado para equilibrar
          produtividade e bem-estar.
        </Lead>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {spaces.map((space, i) => (
          <Reveal key={space.title} delay={i * 90}>
            <article className="group h-full rounded-[22px] border border-ink/8 bg-cream p-7 transition-all duration-400 hover:-translate-y-1.5 hover:border-sage-700/30 hover:shadow-[0_28px_50px_-24px_rgba(44,54,39,0.35)]">
              <IconTile size="lg" className="transition-colors duration-300 group-hover:bg-sage-700 group-hover:text-cream">
                {space.icon}
              </IconTile>
              <h3 className="mt-6 font-display text-[19px] font-medium text-ink">{space.title}</h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-stone">{space.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

import { Eyebrow, Heading, Lead, Reveal } from './harmonizeUi';
import { CoffeeIcon, PawIcon, SunIcon, UsersIcon, WifiIcon } from './icons';

const rooms = [
  { name: 'Sala Brisa', tagline: 'Diálogo, escuta, fluidez', file: 'sala-brisa' },
  { name: 'Sala Flor', tagline: 'Foco, organização, produtividade', file: 'sala-flor' },
  { name: 'Sala Cachoeira', tagline: 'Conforto, escuta, presença', file: 'sala-cachoeira' },
  { name: 'Sala Terra', tagline: 'Silêncio, conforto, concentração', file: 'sala-terra' },
  { name: 'Sala Árvore', tagline: 'Calma, acolhimento, conexão', file: 'sala-arvore' },
  { name: 'Sala Sol', tagline: 'Clareza, leveza, bem-estar', file: 'sala-sol' },
];

const chips = [
  { icon: <SunIcon />, label: 'Luz natural' },
  { icon: <CoffeeIcon />, label: 'Café especial' },
  { icon: <UsersIcon />, label: 'Eventos mensais' },
  { icon: <PawIcon />, label: 'Pet friendly' },
  { icon: <WifiIcon />, label: 'Fibra 500 Mbps' },
];

export const Amenities = () => (
  <section id="comunidade" className="page-px py-24 lg:py-32">
    <div className="mx-auto max-w-[1320px]">
      <Reveal className="mb-14 max-w-xl">
        <Eyebrow>Comunidade & ambiente</Eyebrow>
        <Heading>Cada sala tem o seu próprio clima.</Heading>
        <Lead className="mt-5">
          Do encontro rápido ao atendimento que pede privacidade total — conheça alguns dos ambientes do
          harmonizeoser.
        </Lead>
      </Reveal>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
        {rooms.map((room, i) => (
          <Reveal key={room.name} delay={i * 80}>
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] border border-ink/8 bg-sand-deep">
              <img
                src={`/assets/salas/${room.file}.webp`}
                alt={`${room.name} no harmonizeoser`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-display text-[17px] font-medium text-cream">{room.name}</span>
                <p className="mt-0.5 text-[12.5px] text-cream/75">{room.tagline}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={150} className="mt-10 flex flex-wrap gap-3">
        {chips.map((chip) => (
          <span
            key={chip.label}
            className="flex items-center gap-2 rounded-full border border-ink/8 bg-cream px-4 py-2.5 text-[13px] font-medium text-ink [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-sage-700"
          >
            {chip.icon}
            {chip.label}
          </span>
        ))}
      </Reveal>
    </div>
  </section>
);

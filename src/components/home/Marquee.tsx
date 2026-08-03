const items = [
  'luz natural',
  'café especial',
  'comunidade real',
  'salas privativas',
  'eventos mensais',
  'pet friendly',
  'fibra 500 mbps',
  'perto do parque',
];

export const Marquee = () => (
  <div className="overflow-hidden border-y border-ink/8 bg-sage-700 py-4">
    <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
      {[...items, ...items].map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-[15px] font-medium tracking-wide text-cream/90 capitalize">
            {item}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-cream/40" aria-hidden />
        </span>
      ))}
    </div>
  </div>
);

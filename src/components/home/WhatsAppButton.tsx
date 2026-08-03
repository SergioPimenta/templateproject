import { useState } from 'react';
import { cn } from '../../lib/cn';
import { WhatsAppIcon } from './icons';

const WHATSAPP_URL = `https://wa.me/5541000000000?text=${encodeURIComponent(
  'Olá! Gostaria de agendar uma visita ao harmonizeoser.',
)}`;

export const WhatsAppButton = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Falar no WhatsApp"
      className="fixed right-5 bottom-5 z-[90] flex items-center gap-3 no-underline sm:right-7 sm:bottom-7"
    >
      <span
        className={cn(
          'overflow-hidden rounded-full bg-ink py-2.5 text-[13px] font-medium whitespace-nowrap text-cream shadow-[0_12px_28px_-10px_rgba(0,0,0,0.4)] transition-all duration-300',
          hovered ? 'max-w-[170px] px-4 opacity-100' : 'max-w-0 px-0 opacity-0',
        )}
      >
        Fale no WhatsApp
      </span>

      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sage-700 text-cream shadow-[0_16px_32px_-10px_rgba(44,54,39,0.55)] transition-transform duration-300 hover:scale-105 [&_svg]:h-6 [&_svg]:w-6">
        <span className="absolute inline-flex h-full w-full animate-pulse-soft rounded-full bg-sage-700" />
        <WhatsAppIcon />
      </span>
    </a>
  );
};

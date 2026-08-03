import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './brand';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../lib/cn';

const links = [
  { href: '/#espacos', label: 'Espaços' },
  { href: '/#planos', label: 'Planos' },
  { href: '/#comunidade', label: 'Comunidade' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#contato', label: 'Contato' },
];

export const Nav = () => {
  const scrolled = useScrolled(20);
  const [open, setOpen] = useState(false);

  return (
    <nav
      className={cn(
        'fixed top-0 right-0 left-0 z-[100] transition-all duration-300 page-px',
        scrolled ? 'border-b border-ink/8 bg-sand/90 py-3 backdrop-blur-xl' : 'border-b border-transparent py-6',
      )}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between">
        <BrandLogo />

        <ul className="hidden list-none items-center gap-9 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className="text-[13px] font-medium tracking-[0.03em] text-stone no-underline transition-colors duration-200 hover:text-sage-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="https://wa.me/554199999999"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-stone no-underline transition-colors duration-200 hover:text-sage-700"
          >
            (41) 99999-9999
          </a>
          <Link
            to="/#contato"
            className="rounded-full bg-sage-700 px-6 py-2.5 text-[13px] font-semibold whitespace-nowrap text-cream no-underline transition-all duration-200 hover:-translate-y-px hover:bg-sage-900"
          >
            Agendar visita
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-ink/10 lg:hidden"
        >
          <span className={cn('block h-px w-4 bg-ink transition-transform duration-300', open && 'translate-y-[3px] rotate-45')} />
          <span className={cn('block h-px w-4 bg-ink transition-opacity duration-300', open && 'opacity-0')} />
          <span className={cn('block h-px w-4 bg-ink transition-transform duration-300', open && '-translate-y-[3px] -rotate-45')} />
        </button>
      </div>

      <div
        className={cn(
          'grid overflow-hidden transition-all duration-300 lg:hidden',
          open ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="flex flex-col gap-1 overflow-hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink no-underline transition-colors duration-200 hover:bg-sage-dim"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/#contato"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-sage-700 px-6 py-3 text-center text-[14px] font-semibold text-cream no-underline"
          >
            Agendar visita
          </Link>
        </div>
      </div>
    </nav>
  );
};

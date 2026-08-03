import { Link } from 'react-router-dom';
import { BrandLogo } from './brand';

const footerCols = [
  {
    title: 'Explorar',
    links: [
      { label: 'Espaços', href: '/#espacos' },
      { label: 'Planos', href: '/#planos' },
      { label: 'Comunidade', href: '/#comunidade' },
      { label: 'Sobre', href: '/#sobre' },
    ],
  },
  {
    title: 'Visite',
    links: [
      { label: 'R. Visc. do Rio Branco, 1358', href: '/#contato' },
      { label: 'Batel, Curitiba — PR', href: '/#contato' },
      { label: 'Seg–Sex · 8h às 20h', href: '/#contato' },
      { label: 'Sáb · 9h às 13h', href: '/#contato' },
    ],
  },
  {
    title: 'Fale conosco',
    links: [
      { label: '(41) 99999-9999', href: 'https://wa.me/5541000000000' },
      { label: 'ola@harmonizeoser.com.br', href: 'mailto:ola@harmonizeoser.com.br' },
    ],
  },
];

const socials = [
  {
    label: 'Instagram',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: 'WhatsApp',
    icon: (
      <path d="M3 21l1.4-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.4-1.2L3 21zM8.5 8.6c-.1-.3-.3-.3-.5-.3h-.4a.9.9 0 00-.6.3 2.6 2.6 0 00-.8 1.9c0 1.1.8 2.2.9 2.4.1.1 1.6 2.6 4 3.5 2 .8 2.4.6 2.8.6.4 0 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.6-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.1-.3.2-.5.1-.4-.1-1.3-.5-2.2-1.4-.7-.7-1.2-1.5-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.1-.5l-.6-1.5z" />
    ),
  },
  {
    label: 'LinkedIn',
    icon: (
      <>
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

export const Footer = () => (
  <footer className="bg-sage-900 page-px pt-16 pb-8 text-cream/85">
    <div className="mx-auto max-w-[1320px]">
      <div className="mb-14 grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <BrandLogo dark />
          <p className="mt-4 max-w-[280px] text-[13.5px] leading-[1.75] text-cream/60">
            Um coworking em Curitiba para trabalhar em harmonia com pessoas, natureza e propósito.
          </p>
        </div>
        {footerCols.map((col) => (
          <div key={col.title}>
            <h4 className="font-display mb-4 text-[13px] font-medium text-cream/90">{col.title}</h4>
            <ul className="flex list-none flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('/#') ? (
                    <Link
                      to={link.href}
                      className="text-[13px] text-cream/60 no-underline transition-colors duration-200 hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-[13px] text-cream/60 no-underline transition-colors duration-200 hover:text-cream"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-4 border-t border-cream/10 pt-7 sm:flex-row sm:justify-between">
        <p className="text-xs text-cream/50">© 2026 harmonizeoser. Coworking em Curitiba, PR.</p>
        <div className="flex gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href="#"
              aria-label={social.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 no-underline transition-all duration-200 hover:border-cream/40 hover:bg-cream/10 [&_svg]:h-[15px] [&_svg]:w-[15px] [&_svg]:text-cream/70 hover:[&_svg]:text-cream"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {social.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

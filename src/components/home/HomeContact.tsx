import { useState } from 'react';
import { BtnSage, Eyebrow, Heading, Lead, Reveal } from './harmonizeUi';
import { ArrowIcon, CheckIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from './icons';

const info = [
  {
    icon: <PinIcon />,
    title: 'R. Visc. do Rio Branco, 1358 — Conj 604/605',
    desc: 'Batel, Curitiba - PR, 80420-210',
  },
  { icon: <ClockIcon />, title: 'Seg–Sex · 8h às 20h', desc: 'Sáb · 9h às 13h' },
  { icon: <PhoneIcon />, title: '(41) 99999-9999', desc: 'WhatsApp disponível' },
  { icon: <MailIcon />, title: 'ola@harmonizeoser.com.br', desc: 'Resposta em até 24h' },
];

const mapAddress = 'R. Visc. do Rio Branco, 1358 - Batel, Curitiba - PR, 80420-210';
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`;

const inputClass =
  'w-full rounded-xl border border-ink/12 bg-sand px-4 py-3 text-[14px] text-ink outline-none transition-colors duration-200 placeholder:text-stone-light focus:border-sage-700';

export const HomeContact = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contato" className="page-px py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="mx-auto mb-16 max-w-xl text-center">
          <Eyebrow center>Contato</Eyebrow>
          <Heading className="mx-auto">Vamos marcar sua visita?</Heading>
          <Lead className="mx-auto mt-5">
            Conte um pouco sobre você e a gente te mostra o espaço com calma, sem pressa e sem venda forçada.
          </Lead>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-4">
            {info.map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-2xl border border-ink/8 bg-cream p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-dim text-sage-700 [&_svg]:h-[18px] [&_svg]:w-[18px]">
                  {item.icon}
                </span>
                <div>
                  <strong className="block text-[14px] font-medium text-ink">{item.title}</strong>
                  <span className="text-[12.5px] text-stone-light">{item.desc}</span>
                </div>
              </div>
            ))}

            <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-2xl border border-ink/8">
              <iframe
                src={mapSrc}
                title="Localização do harmonizeoser no mapa"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[220px] w-full grayscale-[15%]"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            {sent ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-[26px] border border-ink/8 bg-cream p-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-dim text-sage-700 [&_svg]:h-6 [&_svg]:w-6">
                  <CheckIcon />
                </span>
                <h3 className="mt-5 font-display text-[20px] font-medium text-ink">Mensagem enviada!</h3>
                <p className="mt-2 max-w-xs text-[14px] text-stone">
                  Recebemos seu contato e vamos responder em breve para combinar sua visita.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-[13px] font-medium text-sage-700 underline underline-offset-4"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => e.preventDefault()} className="rounded-[26px] border border-ink/8 bg-cream p-8 lg:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-medium tracking-wide text-stone-light uppercase">Nome</span>
                    <input type="text" name="name" required placeholder="Seu nome" className={inputClass} />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-[11px] font-medium tracking-wide text-stone-light uppercase">Telefone</span>
                    <input type="tel" name="phone" placeholder="(41) 99999-9999" className={inputClass} />
                  </label>
                </div>
                <label className="mt-5 flex flex-col gap-2">
                  <span className="text-[11px] font-medium tracking-wide text-stone-light uppercase">Email</span>
                  <input type="email" name="email" required placeholder="seu@email.com" className={inputClass} />
                </label>
                <label className="mt-5 flex flex-col gap-2">
                  <span className="text-[11px] font-medium tracking-wide text-stone-light uppercase">Mensagem</span>
                  <textarea
                    name="message"
                    required
                    placeholder="Conte um pouco sobre o que você procura..."
                    className={`${inputClass} min-h-[130px] resize-y`}
                  />
                </label>
                <BtnSage type="button" onClick={() => setSent(true)} className="mt-6 w-full sm:w-auto">
                  Enviar mensagem
                  <ArrowIcon />
                </BtnSage>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

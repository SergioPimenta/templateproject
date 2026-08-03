import { BtnSage, CanopyMotif } from './harmonizeUi';
import { ArrowIcon, PhoneIcon } from './icons';

export const HomeCta = () => (
  <section className="relative overflow-hidden bg-sage-700 page-px py-20">
    <CanopyMotif className="-top-24 -right-24 h-[380px] w-[380px] opacity-25" muted />

    <div className="relative z-10 mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
      <div>
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight font-medium text-cream">
          Vem harmonizar o seu trabalho com a gente.
        </h2>
        <p className="mt-3 max-w-md text-[15px] font-light text-cream/75">
          Agende uma visita sem compromisso e sinta o espaço antes de decidir.
        </p>
      </div>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 text-cream [&_svg]:h-[18px] [&_svg]:w-[18px]">
            <PhoneIcon />
          </span>
          <div>
            <strong className="block text-[14px] font-medium text-cream">(41) 99999-9999</strong>
            <p className="text-xs text-cream/70">WhatsApp disponível</p>
          </div>
        </div>
        <BtnSage href="#contato" tone="light">
          Agendar visita
          <ArrowIcon />
        </BtnSage>
      </div>
    </div>
  </section>
);

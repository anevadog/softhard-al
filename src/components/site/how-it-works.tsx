import type { ComponentType } from "react";

import { MapPinIcon, ShieldIcon, type IconProps } from "@/components/site/icons";
import { HIGHLIGHTS, STEPS, type Feature } from "@/lib/site-content";

const ICONS: Record<Feature["icon"], ComponentType<IconProps>> = {
  shield: ShieldIcon,
  "map-pin": MapPinIcon,
};

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="scroll-mt-24 bg-[#e5e0d5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.22em] text-[#ba4b34]">02 / Cómo funciona</p>
            <h2 id="como-funciona-title" className="mt-5 text-balance text-4xl font-semibold leading-[.96] tracking-[-.055em] text-[#20251f] sm:text-6xl">Tú decides.<br />Siempre.</h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-[#62675f]">Nada de sorpresas al recogerlo. Primero entendemos la avería, después ponemos las opciones sobre la mesa.</p>
            <div className="mt-8 inline-flex items-center gap-3 border-y border-[#20251f]/20 py-3 font-mono text-[10px] uppercase tracking-[.15em] text-[#555a52]"><span className="text-[#ba4b34]">→</span> Sin tu aprobación, no empezamos</div>
          </div>

          <ol className="relative border-l border-[#b7b1a5] pl-6 sm:pl-9">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative grid gap-2 border-b border-[#cbc5b9] py-6 first:pt-0 last:border-0 sm:grid-cols-[70px_1fr] sm:gap-5 sm:py-8">
                <span className="absolute -left-[31px] top-7 flex size-3 items-center justify-center rounded-full border-[3px] border-[#e5e0d5] bg-[#ff7757] sm:-left-[44px] sm:top-9 sm:size-4" />
                <span className="font-mono text-xs font-semibold tracking-[.16em] text-[#ba4b34]">0{index + 1}</span>
                <div><h3 className="text-xl font-semibold tracking-[-.03em] text-[#20251f] sm:text-2xl">{step.title}</h3><p className="mt-2 max-w-lg text-sm leading-6 text-[#62675f] sm:text-base sm:leading-7">{step.description}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-2">
          {HIGHLIGHTS.map((highlight) => {
            const Icon = ICONS[highlight.icon];

            return (
              <div
                key={highlight.title}
                className="flex min-h-[190px] gap-5 border border-[#20251f]/15 bg-[#f0ede4] p-6 sm:p-8"
              >
                <span className="flex size-11 shrink-0 items-center justify-center border border-[#ba4b34]/35 text-[#ba4b34]">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#20251f]">{highlight.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-[#62675f]">
                    {highlight.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

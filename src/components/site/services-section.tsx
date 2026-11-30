import type { ComponentType } from "react";

import {
  BoxIcon,
  LaptopIcon,
  MonitorIcon,
  PrinterIcon,
  type IconProps,
} from "@/components/site/icons";
import { SERVICES, type ServiceIcon } from "@/lib/site-content";

const ICONS: Record<ServiceIcon, ComponentType<IconProps>> = {
  monitor: MonitorIcon,
  laptop: LaptopIcon,
  printer: PrinterIcon,
  box: BoxIcon,
};

export function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-title"
      className="scroll-mt-24 bg-[#f0ede4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#d6d1c6] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.22em] text-[#ba4b34]">01 / Lo que hacemos</p>
            <h2 id="servicios-title" className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[.98] tracking-[-.055em] text-[#20251f] sm:text-6xl">Tecnología útil.<br />Arreglada para durar.</h2>
          </div>
          <p className="max-w-sm text-pretty text-sm leading-6 text-[#62675f] sm:text-base sm:leading-7">Servicio técnico para particulares y pequeños negocios: de un portátil que no arranca a la impresora de toda la oficina.</p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-12">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            const isWide = service.id === "ordenadores" || service.id === "venta";

            return (
              <article
                key={service.id}
                className={`group relative isolate flex min-h-[320px] flex-col overflow-hidden border border-[#d9d5cb] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#20251f] hover:shadow-[0_20px_45px_rgba(32,37,31,.1)] sm:p-8 ${isWide ? "md:col-span-7" : "md:col-span-5"} ${service.id === "venta" ? "bg-[#e7d5bd]" : "bg-[#faf8f2]"}`}
              >
                <span aria-hidden="true" className="absolute -right-8 -top-9 -z-10 flex size-52 items-center justify-center rounded-full border border-[#20251f]/10 text-[#20251f]/[.07] transition duration-500 group-hover:rotate-12 group-hover:scale-110 sm:size-64"><Icon className="size-28 stroke-[.7] sm:size-36" /></span>
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[.16em] text-[#ba4b34]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex size-10 items-center justify-center border border-[#d9d5cb] text-[#20251f] transition group-hover:border-[#ff7757] group-hover:bg-[#ff7757]"><Icon className="size-5" /></span>
                </div>
                <div className="mt-auto max-w-[430px] pt-12">
                  <h3 className="text-2xl font-semibold leading-tight tracking-[-.04em] text-[#20251f] sm:text-3xl">{service.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#62675f]">{service.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.features.map((feature) => <li key={feature} className="border border-[#20251f]/15 px-2.5 py-1.5 text-[10px] font-medium text-[#4c524b] sm:text-[11px]">{feature}</li>)}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

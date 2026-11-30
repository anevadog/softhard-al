import Link from "next/link";

import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/site/icons";
import { CONTACT } from "@/lib/site-content";

const CONTACT_METHODS = [
  { label: "Llámanos", value: CONTACT.phone, href: CONTACT.phoneHref, icon: PhoneIcon },
  { label: "Escríbenos", value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: MailIcon },
] as const;

export function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-24 overflow-hidden bg-[#171e1a] text-[#f4f0e6]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.22em] text-[#ff9b7f]">03 / Aquí empieza</p>
            <h2 id="contacto-title" className="mt-6 max-w-3xl text-balance text-5xl font-semibold leading-[.9] tracking-[-.065em] sm:text-7xl lg:text-[6.5rem]">Cuéntanos <span className="text-[#ff7757]">qué</span> le pasa.</h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#c1c4b9] sm:text-lg sm:leading-8">Registra el equipo y explícanos la avería. Te guiamos desde el primer diagnóstico hasta que vuelva a estar contigo.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="group inline-flex min-h-13 items-center justify-center gap-3 bg-[#ff7757] px-6 text-sm font-bold text-[#211f19] transition hover:bg-[#ff9279] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff7757]">Empezar solicitud <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span></Link>
              <Link href="/login" className="inline-flex min-h-13 items-center justify-center border border-white/25 px-6 text-sm font-semibold text-[#f4f0e6] transition hover:bg-white/[.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Ya tengo cuenta</Link>
            </div>
          </div>

          <div className="border-t border-white/20 lg:border-l lg:border-t-0 lg:pl-9">
            <p className="mb-6 pt-6 font-mono text-[10px] uppercase tracking-[.2em] text-[#aeb4aa] lg:pt-0">O si prefieres, hablamos</p>
            <div className="grid gap-1">
              {CONTACT_METHODS.map(({ label, value, href, icon: Icon }) => <a key={label} href={href} className="group flex items-center gap-4 border-b border-white/15 py-4 transition hover:border-[#ff7757]">
                <span className="flex size-10 items-center justify-center border border-white/20 text-[#ff7757] transition group-hover:border-[#ff7757] group-hover:bg-[#ff7757] group-hover:text-[#211f19]"><Icon className="size-4" /></span>
                <span className="min-w-0 flex-1"><span className="block font-mono text-[9px] uppercase tracking-[.16em] text-[#aeb4aa]">{label}</span><span className="mt-1 block truncate text-sm font-medium text-[#f4f0e6] sm:text-base">{value}</span></span>
                <span aria-hidden="true" className="text-lg text-[#aeb4aa] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff7757]">↗</span>
              </a>)}
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="flex gap-3"><MapPinIcon className="mt-0.5 size-4 shrink-0 text-[#ff7757]" /><div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#aeb4aa]">Taller</p><p className="mt-1 text-xs leading-5 text-[#d3d4c9]">{CONTACT.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</p></div></div>
              <div className="flex gap-3"><ClockIcon className="mt-0.5 size-4 shrink-0 text-[#ff7757]" /><div><p className="font-mono text-[9px] uppercase tracking-[.16em] text-[#aeb4aa]">Horario</p><p className="mt-1 text-xs leading-5 text-[#d3d4c9]">{CONTACT.hours.map((line) => <span key={line} className="block">{line}</span>)}</p></div></div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="border-t border-white/10 px-5 py-3 font-mono text-[8px] uppercase tracking-[.18em] text-[#788078] sm:px-8 lg:px-14">SoftHard A&amp;L · Taller informático · Madrid</div>
    </section>
  );
}

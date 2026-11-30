import Link from "next/link";

import { ArrowRightIcon, CheckIcon } from "@/components/site/icons";
import { TRUST_POINTS } from "@/lib/site-content";

const REPAIR_STEPS = ["Recepción", "Diagnóstico", "Reparación", "Entrega"];

function WorkbenchIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]" aria-label="Ilustración del proceso de reparación">
      <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-[#fb704f]/15 blur-[90px]" />
      <svg viewBox="0 0 740 620" role="img" aria-labelledby="workbench-title" className="relative w-full overflow-visible">
        <title id="workbench-title">Un portátil en diagnóstico sobre la mesa de reparación</title>
        <defs>
          <linearGradient id="screen" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#293b36" />
            <stop offset="1" stopColor="#111b19" />
          </linearGradient>
          <linearGradient id="metal" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f7f3e9" />
            <stop offset="1" stopColor="#aab5ac" />
          </linearGradient>
          <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="18" />
            <feOffset dy="18" />
            <feComponentTransfer><feFuncA type="linear" slope=".28" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g fill="none" stroke="#56635d" strokeOpacity=".45">
          <path d="M63 95h100v52M674 117h-72v61M92 472h94v-41M656 466h-92v-42" />
          <circle cx="63" cy="95" r="4" fill="#ff7757" stroke="none" />
          <circle cx="674" cy="117" r="4" fill="#ff7757" stroke="none" />
          <circle cx="92" cy="472" r="4" fill="#ff7757" stroke="none" />
          <circle cx="656" cy="466" r="4" fill="#ff7757" stroke="none" />
          <path d="M90 182h110M570 90h56M45 390h87M601 520h71" strokeDasharray="3 8" />
        </g>

        <g filter="url(#shadow)">
          <path d="M201 104q0-20 20-20h302q20 0 20 20v290H201z" fill="#dce1d9" />
          <path d="M216 106q0-15 15-15h282q15 0 15 15v271H216z" fill="url(#screen)" />
          <circle cx="372" cy="101" r="2.5" fill="#89958d" />

          <g transform="translate(244 128)">
            <rect width="256" height="27" rx="7" fill="#26352e" />
            <circle cx="14" cy="13.5" r="4" fill="#ff7757" />
            <text x="27" y="18" fill="#dce6dd" fontSize="9" fontFamily="monospace" letterSpacing="1.2">SOFTHARD / DIAGNÓSTICO</text>
            <rect x="0" y="42" width="256" height="163" rx="11" fill="#192622" stroke="#3d5047" />
            <text x="18" y="68" fill="#89998e" fontSize="9" fontFamily="monospace" letterSpacing="1.4">ESTADO DEL EQUIPO</text>
            <text x="18" y="99" fill="#f4f2e9" fontSize="21" fontFamily="Arial, sans-serif" fontWeight="600">Revisión en curso</text>
            <rect x="18" y="115" width="220" height="1" fill="#3b4b42" />
            <circle cx="22" cy="143" r="5" fill="#ff7757" />
            <text x="37" y="147" fill="#e0e5dc" fontSize="10" fontFamily="Arial, sans-serif">Comprobación de componentes</text>
            <rect x="18" y="163" width="220" height="5" rx="2.5" fill="#35453c" />
            <rect x="18" y="163" width="139" height="5" rx="2.5" fill="#ff7757" />
            <text x="18" y="192" fill="#93a097" fontSize="8" fontFamily="monospace" letterSpacing="1.2">PRESUPUESTO ANTES DE REPARAR</text>
            <rect x="0" y="217" width="256" height="37" rx="8" fill="#22312a" />
            <path d="M15 236h14m-7-7v14" stroke="#ff7757" strokeWidth="1.5" />
            <text x="40" y="240" fill="#e6ebe2" fontSize="9" fontFamily="Arial, sans-serif">Cada paso, explicado con claridad.</text>
          </g>

          <path d="M188 393h367l42 98q3 9-9 10H154q-12-1-9-10z" fill="url(#metal)" />
          <path d="M205 405h331l27 70H179z" fill="#87948b" />
          <g stroke="#c5cec5" strokeWidth="2" strokeLinecap="round" opacity=".75">
            {Array.from({ length: 5 }, (_, row) => Array.from({ length: 11 }, (_, col) => <path key={`${row}-${col}`} d={`M${210 + col * 28 + row * 3} ${417 + row * 10}h15`} />))}
          </g>
          <path d="M325 484h98l-13 9h-72z" fill="#aab5ac" />
          <path d="M143 501q3-7 12-7h421q9 0 12 7l-8 10H151z" fill="#f8f5ec" />
        </g>

        <g transform="translate(68 263) rotate(-9)">
          <rect width="130" height="92" rx="12" fill="#f4f0e6" />
          <rect x="12" y="13" width="106" height="6" rx="3" fill="#d4d9ce" />
          <rect x="12" y="30" width="70" height="5" rx="2.5" fill="#d4d9ce" />
          <rect x="12" y="47" width="106" height="31" rx="5" fill="#e8e4d9" />
          <path d="m23 64 11-8 10 10 13-13 12 12" fill="none" stroke="#ff7757" strokeWidth="2" />
          <circle cx="101" cy="62" r="7" fill="#ff7757" opacity=".8" />
        </g>

        <g transform="translate(552 288) rotate(8)">
          <rect width="108" height="108" rx="54" fill="#ff7757" />
          <circle cx="54" cy="54" r="39" fill="none" stroke="#281f1a" strokeOpacity=".28" strokeWidth="1" />
          <path d="M46 30 68 50 53 50 63 77 40 55 54 55z" fill="#211f19" />
          <text x="54" y="98" textAnchor="middle" fill="#251d18" fontSize="7" fontFamily="monospace" letterSpacing="1.4">TALLER</text>
        </g>
      </svg>

      <div className="absolute bottom-[8%] left-[2%] hidden -rotate-3 border border-[#d8d2c7] bg-[#f4f0e6] px-4 py-3 text-[#20251f] shadow-xl sm:block">
        <p className="font-mono text-[9px] uppercase tracking-[.18em] text-[#77786e]">Tu equipo merece</p>
        <p className="mt-1 text-sm font-semibold">una segunda vida.</p>
      </div>
      <div className="absolute right-[2%] top-[8%] flex items-center gap-2 border border-white/15 bg-[#1d2924]/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[#e9e9df] backdrop-blur">
        <span className="size-2 rounded-full bg-[#ff7757]" /> Diagnóstico, sin letra pequeña
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#171e1a] text-[#f4f0e6]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.08] [background-image:linear-gradient(rgba(244,240,230,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(244,240,230,.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_right,black,transparent_80%)]" />
      <div className="mx-auto grid min-h-[660px] max-w-[1440px] items-center gap-3 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-[.92fr_1.08fr] md:gap-5 lg:px-14 lg:py-16">
        <div className="relative z-10 max-w-[590px] py-5 lg:py-12">
          <p className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[.25em] text-[#ff9b7f] sm:text-xs">
            <span className="h-px w-9 bg-[#ff7757]" /> Servicio técnico · Madrid
          </p>
          <h1 id="hero-title" className="mt-7 text-balance text-[clamp(3.8rem,7vw,7.25rem)] font-semibold leading-[.86] tracking-[-.075em]">
            A veces, <span className="block">solo hace</span><span className="relative inline-block">falta <span className="relative z-10 text-[#ff7757]">arreglarlo.</span><svg aria-hidden="true" viewBox="0 0 340 18" className="absolute -bottom-2 left-0 w-full"><path d="M4 12C83 2 235 3 334 9" fill="none" stroke="#ff7757" strokeWidth="3" /></svg></span>
          </h1>
          <p className="mt-8 max-w-[420px] text-pretty text-base leading-7 text-[#c1c4b9] sm:text-lg sm:leading-8">
            Tu ordenador vuelve a ser parte de tu día. Te explicamos qué le pasa, cuánto cuesta y esperamos tu visto bueno antes de tocar nada.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className="group inline-flex min-h-13 items-center justify-center gap-3 bg-[#ff7757] px-6 text-sm font-bold text-[#211f19] transition hover:bg-[#ff9279] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff7757]">
              Cuéntanos qué le pasa <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/productos" className="inline-flex min-h-13 items-center justify-center border border-white/25 px-6 text-sm font-semibold text-[#f4f0e6] transition hover:border-white/60 hover:bg-white/[.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Ver tienda
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-[#c1c4b9] sm:text-xs">
            {TRUST_POINTS.map((point) => <li key={point} className="flex items-center gap-2"><CheckIcon className="size-3.5 text-[#ff7757]" />{point}</li>)}
          </ul>
        </div>
        <div className="relative md:-mr-4 lg:-mr-10">
          <WorkbenchIllustration />
          <div className="mx-auto mt-1 flex max-w-[570px] items-center justify-between gap-2 border-t border-white/15 pt-4 font-mono text-[8px] uppercase tracking-[.12em] text-[#9ca49b] sm:text-[9px]">
            <span>El proceso, a la vista</span><span className="hidden h-px flex-1 bg-white/15 sm:block" /><span>Sin sorpresas</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-white/15 font-mono text-[9px] uppercase tracking-[.14em] text-[#aeb4aa] sm:grid-cols-4 sm:text-[10px]">
        {REPAIR_STEPS.map((step, index) => <div key={step} className="flex items-center gap-3 border-r border-white/10 px-5 py-4 last:border-r-0 sm:justify-center sm:py-5"><span className="text-[#ff7757]">0{index + 1}</span>{step}</div>)}
      </div>
    </section>
  );
}

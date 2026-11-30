import Link from "next/link";
import type { ReactNode } from "react";

import { CheckIcon, CpuIcon } from "@/components/site/icons";

type AuthFrameProps = {
  mode: "login" | "register";
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
  notice?: ReactNode;
};

const FLOW = ["Solicitud", "Diagnóstico", "Presupuesto", "Reparación"];

export function AuthFrame({
  mode,
  title,
  description,
  footer,
  children,
  notice,
}: AuthFrameProps) {
  const isLogin = mode === "login";

  return (
    <main className="min-h-dvh bg-[#f4f0e6] text-[#20251f] lg:grid lg:grid-cols-[minmax(390px,.92fr)_1.08fr]">
      <aside className="relative isolate flex min-h-[270px] flex-col overflow-hidden bg-[#171e1a] px-6 py-6 text-[#f4f0e6] sm:px-10 sm:py-8 lg:min-h-dvh lg:px-14 lg:py-10">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.09] [background-image:linear-gradient(rgba(244,240,230,.45)_1px,transparent_1px),linear-gradient(90deg,rgba(244,240,230,.45)_1px,transparent_1px)] [background-size:36px_36px]" />
        <Link href="/" className="inline-flex w-fit items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff7757]">
          <span className="flex size-10 items-center justify-center bg-[#ff7757] text-[#20251f]"><CpuIcon className="size-5" /></span>
          <span className="text-sm font-semibold tracking-tight">SoftHard <span className="text-[#ff9279]">A&amp;L</span></span>
        </Link>

        <div className="mx-auto my-8 w-full max-w-xl lg:my-auto lg:py-12">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[.24em] text-[#ff9b7f] sm:text-[10px]">Taller informático · Madrid</p>
          <h2 className="mt-4 max-w-lg text-balance text-3xl font-semibold leading-[.96] tracking-[-.055em] sm:text-5xl lg:mt-6 lg:text-6xl">
            {isLogin ? <>Tu equipo,<br />en buenas manos.</> : <>Empecemos por<br />escuchar el problema.</>}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#bfc4b9] sm:text-base sm:leading-7">
            {isLogin
              ? "Entra para revisar tus solicitudes, presupuestos y el estado de cada reparación."
              : "Crea tu cuenta y cuéntanos qué le ocurre a tu equipo. Te acompañamos en cada paso."}
          </p>

          <div className="mt-7 border border-white/15 bg-[#202923]/90 p-4 sm:mt-9 sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div><p className="font-mono text-[8px] uppercase tracking-[.2em] text-[#9ca69d]">{isLogin ? "Seguimiento claro" : "Tu proceso empieza aquí"}</p><p className="mt-1 text-sm font-semibold">{isLogin ? "Todo, en un solo sitio" : "De la consulta a la reparación"}</p></div>
              <span className="flex size-9 items-center justify-center border border-[#ff7757]/50 text-[#ff7757]"><CpuIcon className="size-4" /></span>
            </div>
        <ol className="mt-4 grid grid-cols-4 gap-2">
              {FLOW.map((step, index) => <li key={step} className="min-w-0">
                <span className={`mb-2 flex size-6 items-center justify-center rounded-full text-[10px] font-bold ${!isLogin && index === 0 ? "bg-[#ff7757] text-[#20251f]" : "border border-white/20 text-[#bdc3b9]"}`}>{!isLogin && index === 0 ? <CheckIcon className="size-3.5" /> : `0${index + 1}`}</span>
                <span className="block text-[9px] leading-4 text-[#c8ccc2] sm:text-[10px]">{step}</span>
              </li>)}
            </ol>
          </div>
        </div>

        <div className="hidden items-center justify-between border-t border-white/15 pt-4 font-mono text-[8px] uppercase tracking-[.16em] text-[#8d988f] sm:flex lg:mt-auto">
          <span>Diagnóstico · presupuesto · reparación</span><span>01—04</span>
        </div>
      </aside>

      <section className="flex items-start justify-center px-5 py-10 sm:px-10 sm:py-14 lg:items-center lg:px-14 lg:py-16">
        <div className="w-full max-w-[460px]">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[.17em] text-[#6b7068] transition hover:text-[#ba4b34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ba4b34]">
            <span aria-hidden="true">←</span> Volver al inicio
          </Link>
          <div className="mb-7 border-b border-[#d8d2c7] pb-5">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[.22em] text-[#ba4b34]">Cuenta de cliente</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">{title}</h1>
            <p className="mt-3 text-sm leading-6 text-[#62675f] sm:text-base">{description}</p>
          </div>

          {notice}
          {children}
          <div className="mt-7 border-t border-[#d8d2c7] pt-5 text-center text-sm text-[#686d65]">{footer}</div>
          <p className="mt-7 text-center font-mono text-[8px] uppercase tracking-[.16em] text-[#8a8b81]">Sitio de demostración · datos ficticios</p>
        </div>
      </section>
    </main>
  );
}

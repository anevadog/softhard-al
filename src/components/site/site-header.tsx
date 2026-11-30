import Link from "next/link";

import { CartLink } from "@/components/cart/cart-link";
import { CpuIcon } from "@/components/site/icons";
import { MobileNav } from "@/components/site/mobile-nav";
import { NAV_LINKS } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#d8d2c7] bg-[#f4f0e6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ba4b34]"
        >
          <span className="flex size-10 items-center justify-center bg-[#20251f] text-[#ff7757]">
            <CpuIcon className="size-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-slate-950">
              SoftHard A&amp;L
            </span>
            <span className="mt-1 hidden text-[11px] text-slate-500 sm:block">
              Servicio técnico
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slate-600 transition-colors hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <CartLink />

          <div className="hidden items-center gap-1.5 lg:flex">
            <Link
              href="/login"
              className="rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 sm:text-sm"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="bg-[#20251f] px-4 py-2.5 text-[13px] font-semibold text-[#f4f0e6] transition-colors hover:bg-[#ba4b34] sm:text-sm"
            >
              Registrarse
            </Link>
          </div>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}

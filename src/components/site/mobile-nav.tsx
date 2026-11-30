"use client";

import type { MouseEvent } from "react";
import Link from "next/link";

import { MenuIcon } from "@/components/site/icons";
import { NAV_LINKS } from "@/lib/site-content";

export function MobileNav() {
  function cerrarMenu(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.closest("details")?.removeAttribute("open");
  }

  return (
    <details className="group relative lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-center rounded-lg p-2 text-[#20251f] transition-colors hover:bg-[#e9e4d9] [&::-webkit-details-marker]:hidden">
        <MenuIcon className="size-5" />
        <span className="sr-only">Abrir menú</span>
      </summary>

      <div className="absolute right-0 z-50 mt-2 w-60 overflow-hidden border border-[#d8d2c7] bg-[#f4f0e6] p-2 shadow-xl shadow-slate-900/10">
        <nav aria-label="Navegación móvil">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={cerrarMenu}
                  className="block px-3 py-2 text-sm text-[#3e443d] transition-colors hover:bg-[#e9e4d9] hover:text-[#20251f]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-2 border-t border-[#d8d2c7] pt-2">
          <Link
            href="/login"
            onClick={cerrarMenu}
            className="block px-3 py-2 text-sm font-medium text-[#3e443d] transition-colors hover:bg-[#e9e4d9] hover:text-[#20251f]"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/register"
            onClick={cerrarMenu}
            className="mt-1 block bg-[#ff7757] px-3 py-2 text-center text-sm font-bold text-[#211f19] transition-colors hover:bg-[#ff9279]"
          >
            Registrarse
          </Link>
        </div>
      </div>
    </details>
  );
}

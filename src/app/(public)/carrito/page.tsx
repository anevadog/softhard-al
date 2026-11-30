import type { Metadata } from "next";

import { CartView } from "@/components/cart/cart-view";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Carrito",
  description:
    "Revisa los productos de tu carrito, ajusta cantidades y consulta el total antes de finalizar la compra.",
};

export default async function CarritoPage() {
  const session = await auth();

  return (
    <div className="min-h-[70vh] bg-[#f0ede4]">
      <section className="relative isolate overflow-hidden border-b border-[#d8d2c7] bg-[#e5e0d5]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.07] [background-image:linear-gradient(#20251f_1px,transparent_1px),linear-gradient(90deg,#20251f_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(to_right,black,transparent_80%)]" />
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:px-14">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[.22em] text-[#ba4b34]">Tienda / Tu selección</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-.06em] text-[#20251f] sm:text-7xl">Carrito<span className="text-[#ba4b34]">.</span></h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#62675f] sm:text-base">Revisa las cantidades y el total. El pedido se crea al finalizar la compra.</p>
          </div>
          <div className="flex max-w-md items-center gap-3 border-t border-[#bdb7aa] pt-4 font-mono text-[9px] uppercase tracking-[.16em] text-[#6b7068] lg:pb-1 lg:pt-0">
            <span className="flex size-7 items-center justify-center bg-[#ff7757] font-semibold text-[#20251f]">01</span><span className="text-[#20251f]">Selección</span><span className="h-px min-w-5 flex-1 bg-[#bdb7aa]" /><span>Pedido</span><span className="h-px min-w-5 flex-1 bg-[#bdb7aa]" /><span>Pago</span>
          </div>
        </div>
      </section>

      <section aria-label="Productos del carrito" className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-14">
        <CartView autenticado={Boolean(session?.user)} />
      </section>
    </div>
  );
}

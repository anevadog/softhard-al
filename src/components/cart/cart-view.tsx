"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { useCart } from "@/components/cart/cart-provider";
import {
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  TrashIcon,
} from "@/components/site/icons";
import {
  calcularSubtotalCentimos,
  calcularTotalCentimos,
  type CartItem,
} from "@/lib/cart";
import { formatEuros } from "@/lib/format";
import {
  PRODUCT_CATEGORY_LABELS,
  type ProductoPublico,
} from "@/lib/products";
import { obtenerProductosCarritoAction } from "@/server/actions/cart";
import { finalizarCompraAction } from "@/server/actions/orders";

const PLACEHOLDER = "/productos/placeholder.svg";

type ProductosPorId = Record<string, ProductoPublico>;

function esRedireccionDeNext(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}

export function CartView({ autenticado }: { autenticado: boolean }) {
  const {
    items,
    totalUnidades,
    hidratado,
    actualizarCantidad,
    eliminar,
    vaciar,
  } = useCart();
  const router = useRouter();
  const [productos, setProductos] = useState<ProductosPorId>({});
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [errorCheckout, setErrorCheckout] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [reintento, setReintento] = useState(0);
  const itemsRef = useRef(items);
  const enviandoRef = useRef(false);
  const idempotencyKeyRef = useRef<string | null>(null);

  const idsKey = useMemo(
    () => items.map((item) => item.productId).sort().join("|"),
    [items],
  );

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    if (!hidratado) {
      return;
    }

    const ids = idsKey === "" ? [] : idsKey.split("|");

    if (ids.length === 0) {
      setProductos({});
      setCargando(false);
      setError(null);
      return;
    }

    let cancelado = false;

    setCargando(true);
    setError(null);

    obtenerProductosCarritoAction(ids)
      .then((data) => {
        if (cancelado) {
          return;
        }

        const mapa: ProductosPorId = Object.fromEntries(
          data.map((producto) => [producto.id, producto]),
        );

        setProductos(mapa);
        setCargando(false);

        const actuales = itemsRef.current;
        const noDisponibles = actuales.filter((item) => {
          const producto = mapa[item.productId];

          return !producto || producto.stock <= 0;
        });
        const ajustados = actuales.filter((item) => {
          const producto = mapa[item.productId];

          return Boolean(
            producto && producto.stock > 0 && item.quantity > producto.stock,
          );
        });

        if (noDisponibles.length > 0) {
          noDisponibles.forEach((item) => eliminar(item.productId));
        }

        ajustados.forEach((item) => {
          const producto = mapa[item.productId];

          if (producto) {
            actualizarCantidad(
              item.productId,
              producto.stock,
              producto.stock,
            );
          }
        });

        if (noDisponibles.length > 0 && ajustados.length > 0) {
          setAviso(
            "Algunos productos ya no están disponibles y hemos ajustado las cantidades al stock actual.",
          );
        } else if (noDisponibles.length > 0) {
          setAviso(
            "Algunos productos ya no están disponibles y se han quitado del carrito.",
          );
        } else if (ajustados.length > 0) {
          setAviso(
            "Hemos ajustado las cantidades de algunos productos al stock disponible.",
          );
        }
      })
      .catch(() => {
        if (!cancelado) {
          setCargando(false);
          setError(
            "No se pudieron cargar los productos del carrito. Inténtalo de nuevo.",
          );
        }
      });

    return () => {
      cancelado = true;
    };
  }, [actualizarCantidad, eliminar, hidratado, idsKey, reintento]);

  const lineas = items.flatMap((item) => {
    const producto = productos[item.productId];

    return producto ? [{ item, producto }] : [];
  });

  const totalCentimos = calcularTotalCentimos(
    items,
    Object.values(productos),
  );

  async function finalizarCompra() {
    if (enviandoRef.current || itemsRef.current.length === 0) {
      return;
    }

    enviandoRef.current = true;
    setEnviando(true);
    setErrorCheckout(null);

    try {
      if (!idempotencyKeyRef.current) {
        idempotencyKeyRef.current = crypto.randomUUID();
      }

      const resultado = await finalizarCompraAction({
        items: itemsRef.current.map(({ productId, quantity }) => ({
          productId,
          quantity,
        })),
        idempotencyKey: idempotencyKeyRef.current,
      });

      if (!resultado.ok) {
        setErrorCheckout(resultado.message);

        if (
          resultado.motivo === "stock-insuficiente" ||
          resultado.motivo === "producto-no-disponible"
        ) {
          setReintento((valor) => valor + 1);
        }

        return;
      }

      vaciar();
      router.push(`/app/pedidos/${resultado.pedidoId}?creado=1`);
    } catch (error) {
      if (esRedireccionDeNext(error)) {
        throw error;
      }

      setErrorCheckout(
        "No se pudo crear el pedido. Comprueba tu conexión e inténtalo de nuevo.",
      );
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  }

  if (!hidratado) {
    return <CargandoCarrito />;
  }

  return (
    <div>
      {aviso ? (
        <p
          role="status"
          className="mb-5 border border-[#d3a346]/40 bg-[#f5eddb] px-4 py-3 text-sm text-[#66501f]"
        >
          {aviso}
        </p>
      ) : null}

      {items.length === 0 ? (
        <CarritoVacio />
      ) : error ? (
        <ErrorCarrito
          mensaje={error}
          alReintentar={() => setReintento((valor) => valor + 1)}
        />
      ) : cargando || lineas.length === 0 ? (
        <CargandoCarrito />
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-8">
          <ul className="space-y-3">
            {lineas.map(({ item, producto }) => (
              <LineaCarrito
                key={producto.id}
                item={item}
                producto={producto}
                alCambiarCantidad={actualizarCantidad}
                alEliminar={eliminar}
              />
            ))}
          </ul>

          <aside className="bg-[#20251f] p-5 text-[#f4f0e6] sm:p-7 lg:sticky lg:top-24">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-[#ff9279]">Tu compra</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-.04em]">Resumen</h2>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#c1c4b9]">Unidades</dt>
                <dd className="font-medium text-[#f4f0e6]">{totalUnidades}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#c1c4b9]">Subtotal</dt>
                <dd className="font-medium text-[#f4f0e6]">
                  {formatEuros(totalCentimos / 100)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-white/20 pt-4 text-lg font-semibold">
                <dt className="text-[#f4f0e6]">Total</dt>
                <dd className="text-2xl tracking-[-.04em] text-[#ff9279]">
                  {formatEuros(totalCentimos / 100)}
                </dd>
              </div>
            </dl>

            {errorCheckout ? (
              <p
                role="alert"
                className="mt-5 border border-rose-300/50 bg-rose-950/40 px-3 py-2 text-sm text-rose-100"
              >
                {errorCheckout}
              </p>
            ) : null}

            {autenticado ? (
              <>
                <button
                  type="button"
                  onClick={finalizarCompra}
                  disabled={enviando}
                  className="mt-6 min-h-12 w-full bg-[#ff7757] px-4 text-sm font-bold text-[#20251f] transition-colors hover:bg-[#ff9279] disabled:cursor-wait disabled:opacity-60"
                >
                  {enviando ? "Creando pedido…" : "Finalizar compra"}
                </button>
                <p className="mt-3 border-l-2 border-[#ff7757] pl-3 text-xs leading-relaxed text-[#b8bdb3]">
                  El pedido pendiente reserva el stock y caduca a las 48 horas si no se paga.
                </p>
              </>
            ) : (
              <>
                <Link
                  href="/login?callbackUrl=%2Fcarrito"
                  className="mt-6 flex min-h-12 w-full items-center justify-center bg-[#ff7757] px-4 text-sm font-bold text-[#20251f] transition-colors hover:bg-[#ff9279]"
                >
                  Finalizar compra
                </Link>
                <p className="mt-3 border-l-2 border-[#ff7757] pl-3 text-xs leading-relaxed text-[#b8bdb3]">
                  Inicia sesión o crea una cuenta. Te devolveremos al carrito con
                  tus productos intactos.
                </p>
              </>
            )}

            <Link
              href="/productos"
              className="mt-5 inline-flex text-xs font-semibold text-[#dbded4] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#ff9279]"
            >
              Seguir comprando
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

function LineaCarrito({
  item,
  producto,
  alCambiarCantidad,
  alEliminar,
}: {
  item: CartItem;
  producto: ProductoPublico;
  alCambiarCantidad: (
    productId: string,
    cantidad: number,
    stock: number,
  ) => void;
  alEliminar: (productId: string) => void;
}) {
  const subtotalCentimos = calcularSubtotalCentimos(
    producto.price,
    item.quantity,
  );
  const maximoAlcanzado = item.quantity >= producto.stock;

  return (
    <li className="border border-[#d8d2c7] bg-[#faf8f2] p-3 transition-colors hover:border-[#b9b1a3] sm:p-5">
      <div className="flex gap-4">
        <img
          src={producto.imageUrl ?? PLACEHOLDER}
          alt={producto.name}
          loading="lazy"
          className="size-24 shrink-0 border border-[#ded8cc] bg-[#e8e4d9] object-cover sm:size-32"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[.16em] text-[#ba4b34]">
                {PRODUCT_CATEGORY_LABELS[producto.category]}
              </p>
              <h2 className="mt-1 text-base font-semibold tracking-tight text-[#20251f] sm:text-lg">
                {producto.name}
              </h2>
              <p className="mt-1 text-sm text-[#73766d]">
                {formatEuros(producto.price)} / unidad
              </p>
            </div>

            <button
              type="button"
              onClick={() => alEliminar(producto.id)}
              aria-label={`Eliminar ${producto.name} del carrito`}
              className="flex size-9 shrink-0 items-center justify-center text-[#77796f] transition-colors hover:bg-rose-100 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              <TrashIcon className="size-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center border border-[#cfc9bd] bg-[#f4f0e6]">
                <button
                  type="button"
                  onClick={() =>
                    alCambiarCantidad(
                      producto.id,
                      item.quantity - 1,
                      producto.stock,
                    )
                  }
                  disabled={item.quantity <= 1}
                  aria-label={`Quitar una unidad de ${producto.name}`}
                  className="flex size-9 items-center justify-center text-[#454a43] transition-colors hover:bg-[#e8e4d9] disabled:cursor-not-allowed disabled:text-[#c5c0b5]"
                >
                  <MinusIcon className="size-4" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-10 border-x border-[#cfc9bd] px-2 text-center text-sm font-semibold text-[#20251f]"
                >
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    alCambiarCantidad(
                      producto.id,
                      item.quantity + 1,
                      producto.stock,
                    )
                  }
                  disabled={maximoAlcanzado}
                  aria-label={`Añadir una unidad de ${producto.name}`}
                  className="flex size-9 items-center justify-center text-[#454a43] transition-colors hover:bg-[#e8e4d9] disabled:cursor-not-allowed disabled:text-[#c5c0b5]"
                >
                  <PlusIcon className="size-4" />
                </button>
              </div>
              {maximoAlcanzado ? (
                <p className="mt-1.5 text-xs text-[#956b22]">
                  Máximo disponible: {producto.stock}
                </p>
              ) : null}
            </div>

            <div className="text-right">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[.16em] text-[#77796f]">
                Subtotal
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[#20251f]">
                {formatEuros(subtotalCentimos / 100)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function CarritoVacio() {
  return (
    <div className="relative isolate overflow-hidden border border-[#d8d2c7] bg-[#faf8f2] px-6 py-14 text-center sm:py-20">
      <span aria-hidden="true" className="absolute -right-8 -top-12 -z-10 select-none font-mono text-[240px] font-bold leading-none tracking-[-.12em] text-[#e9e4d9]">0</span>
      <span className="mx-auto flex size-16 items-center justify-center bg-[#20251f] text-[#ff7757]">
        <ShoppingCartIcon className="size-7" />
      </span>
      <p className="mt-6 font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-[#ba4b34]">Aún no has elegido</p>
      <p className="mt-2 text-2xl font-semibold tracking-[-.04em] text-[#20251f] sm:text-3xl">
        Tu carrito está vacío
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#62675f]">
        Explora el catálogo y añade los productos que necesites.
      </p>
      <Link
        href="/productos"
        className="mt-7 inline-flex min-h-12 items-center bg-[#ff7757] px-6 text-sm font-bold text-[#20251f] transition-colors hover:bg-[#ff9279]"
      >
        Ver productos
      </Link>
    </div>
  );
}

function CargandoCarrito() {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando carrito"
      className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]"
    >
      <div className="space-y-4">
        {[0, 1].map((indice) => (
          <div
            key={indice}
            className="h-40 animate-pulse border border-[#d8d2c7] bg-[#faf8f2]"
          />
        ))}
      </div>
      <div className="h-64 animate-pulse border border-[#d8d2c7] bg-[#faf8f2]" />
    </div>
  );
}

function ErrorCarrito({
  mensaje,
  alReintentar,
}: {
  mensaje: string;
  alReintentar: () => void;
}) {
  return (
    <div
      role="alert"
      className="border border-rose-300 bg-rose-50 px-6 py-10 text-center"
    >
      <p className="font-semibold text-rose-900">{mensaje}</p>
      <p className="mt-2 text-sm text-rose-700">
        Tus productos siguen guardados en este navegador.
      </p>
      <button
        type="button"
        onClick={alReintentar}
        className="mt-5 min-h-11 bg-[#20251f] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#ba4b34]"
      >
        Reintentar
      </button>
    </div>
  );
}

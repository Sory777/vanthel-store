"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck } from "lucide-react";
import { useCart } from "@/lib/store";
import { formatMXN } from "@/lib/utils";

export default function CartPage() {
  const cart = useCart();
  const [mounted, setMounted] = useState(false);
  const [code, setCode] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="container-x py-32 text-center text-ash">Cargando carrito...</div>;

  const subtotal = cart.subtotal();
  const discount = cart.discount();
  const shipping = subtotal === 0 ? 0 : subtotal - discount >= 1499 ? 0 : 149;
  const total = Math.max(0, subtotal - discount + shipping);

  if (cart.lines.length === 0) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center text-center">
        <ShoppingBag className="h-16 w-16 text-ink-600" />
        <h1 className="mt-6 font-display text-3xl text-bone">Tu carrito está vacío</h1>
        <p className="mt-2 text-bone-dim">El bosque espera. Encuentra tu próxima prenda.</p>
        <Link href="/tienda" className="btn-primary mt-8">Ir a la tienda</Link>
      </div>
    );
  }

  const applyCoupon = () => {
    const ok = cart.applyCoupon(code);
    setCouponMsg(ok ? { ok: true, text: "Cupón aplicado. El bosque te recompensa." } : { ok: false, text: "Ese conjuro no existe." });
  };

  return (
    <div className="container-x py-12">
      <h1 className="mb-10 font-display text-4xl text-bone">Tu carrito</h1>
      <div className="grid gap-10 lg:grid-cols-3">
        {/* Líneas */}
        <div className="space-y-4 lg:col-span-2">
          {cart.lines.map((l) => (
            <div key={`${l.productId}-${l.size}-${l.color}`} className="card-dark flex gap-4 p-4">
              <Link href={`/producto/${l.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-sm bg-ink-900">
                <Image src={l.image} alt={l.name} fill className="object-cover" sizes="96px" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/producto/${l.slug}`} className="font-display text-bone hover:text-forest-glow">{l.name}</Link>
                    <p className="mt-1 text-xs uppercase tracking-wide text-ash">Talla {l.size} · {l.color}</p>
                  </div>
                  <button onClick={() => cart.remove(l.productId, l.size, l.color)} aria-label="Eliminar" className="text-ash hover:text-blood-glow">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-sm border border-ink-600">
                    <button onClick={() => cart.setQty(l.productId, l.size, l.color, l.qty - 1)} className="p-2 text-bone-dim hover:text-bone" aria-label="Menos"><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-8 text-center text-sm text-bone">{l.qty}</span>
                    <button onClick={() => cart.setQty(l.productId, l.size, l.color, l.qty + 1)} className="p-2 text-bone-dim hover:text-bone" aria-label="Más"><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <span className="text-bone">{formatMXN(l.price * l.qty)}</span>
                </div>
              </div>
            </div>
          ))}
          <button onClick={cart.clear} className="text-sm text-ash hover:text-blood-glow">Vaciar carrito</button>
        </div>

        {/* Resumen */}
        <aside className="h-fit space-y-5 card-dark p-6">
          <h2 className="font-display text-xl text-bone">Resumen</h2>

          <div>
            <label className="label-rune mb-2 flex items-center gap-2"><Tag className="h-3.5 w-3.5" /> Cupón</label>
            <div className="flex gap-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="VANTHEL10" className="input-dark" />
              <button onClick={applyCoupon} className="btn-ghost px-4 text-xs">Aplicar</button>
            </div>
            {couponMsg && <p className={`mt-2 text-xs ${couponMsg.ok ? "text-forest-glow" : "text-blood-glow"}`}>{couponMsg.text}</p>}
            <p className="mt-2 text-[0.7rem] text-ash">Prueba: VANTHEL10, BOSQUE20, RUNA15</p>
          </div>

          <div className="space-y-2 border-t border-ink-600 pt-4 text-sm">
            <Row label="Subtotal" value={formatMXN(subtotal)} />
            {discount > 0 && <Row label={`Descuento (${cart.coupon})`} value={`- ${formatMXN(discount)}`} accent />}
            <Row label="Envío" value={shipping === 0 ? "Gratis" : formatMXN(shipping)} />
            {shipping > 0 && (
              <p className="flex items-center gap-2 text-xs text-ash">
                <Truck className="h-3.5 w-3.5" /> Te faltan {formatMXN(1499 - (subtotal - discount))} para envío gratis
              </p>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-ink-600 pt-4">
            <span className="font-display text-lg text-bone">Total</span>
            <span className="font-display text-2xl text-forest-glow text-glow">{formatMXN(total)}</span>
          </div>

          <Link href="/checkout" className="btn-primary w-full">Proceder al pago</Link>
          <Link href="/tienda" className="block text-center text-sm text-ash hover:text-bone">Seguir explorando</Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-bone-dim">{label}</span>
      <span className={accent ? "text-forest-glow" : "text-bone"}>{value}</span>
    </div>
  );
}

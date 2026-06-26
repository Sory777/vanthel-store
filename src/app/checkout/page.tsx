"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, CreditCard, Lock, MapPin, Package, User } from "lucide-react";
import { useCart } from "@/lib/store";
import { formatMXN, cx } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

const shippingOptions = [
  { id: "std", label: "Estándar (3-5 días)", price: 149 },
  { id: "exp", label: "Express (1-2 días)", price: 299 },
  { id: "claro", label: "Recoge en el claro (gratis)", price: 0 }
];

export default function CheckoutPage() {
  const cart = useCart();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [ship, setShip] = useState("std");
  const [orderId, setOrderId] = useState("");

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="container-x py-32 text-center text-ash">Preparando el ritual de compra...</div>;

  const subtotal = cart.subtotal();
  const discount = cart.discount();
  const shipPrice = shippingOptions.find((s) => s.id === ship)?.price ?? 0;
  const freeShip = subtotal - discount >= 1499;
  const finalShip = freeShip ? 0 : shipPrice;
  const total = Math.max(0, subtotal - discount + finalShip);

  if (cart.lines.length === 0 && step < 4) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Package className="h-16 w-16 text-ink-600" />
        <h1 className="mt-6 font-display text-3xl text-bone">No hay nada que pagar</h1>
        <Link href="/tienda" className="btn-primary mt-8">Ir a la tienda</Link>
      </div>
    );
  }

  const placeOrder = () => {
    setOrderId("VTH-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    cart.clear();
    setStep(4);
  };

  const steps = [
    { n: 1, label: "Datos", icon: User },
    { n: 2, label: "Envío", icon: MapPin },
    { n: 3, label: "Pago", icon: CreditCard },
    { n: 4, label: "Confirmación", icon: Check }
  ];

  return (
    <div className="container-x py-12">
      <h1 className="mb-8 font-display text-4xl text-bone">Checkout</h1>

      {/* Stepper */}
      <div className="mb-12 flex items-center justify-between">
        {steps.map((s, i) => (
          <div key={s.n} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <div className={cx("flex h-11 w-11 items-center justify-center rounded-full border transition", step >= s.n ? "border-forest-glow bg-forest text-bone shadow-glow" : "border-ink-600 text-ash")}>
                <s.icon className="h-5 w-5" />
              </div>
              <span className={cx("text-xs uppercase tracking-wide", step >= s.n ? "text-bone" : "text-ash")}>{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className={cx("mx-2 h-px flex-1", step > s.n ? "bg-forest-glow" : "bg-ink-600")} />}
          </div>
        ))}
      </div>

      {step === 4 ? (
        <div className="card-dark mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest shadow-glow">
            <Check className="h-8 w-8 text-bone" />
          </div>
          <h2 className="mt-6 font-display text-2xl text-bone">¡Pedido confirmado!</h2>
          <p className="mt-2 text-bone-dim">Tu pedido <span className="text-forest-glow">{orderId}</span> ha sido sellado con runa. Recibirás un correo con los detalles.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/cuenta" className="btn-ghost">Ver mis pedidos</Link>
            <Link href="/tienda" className="btn-primary">Seguir comprando</Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {step === 1 && (
              <Section title="Datos del cliente">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nombre(s)" placeholder="Tu nombre" />
                  <Field label="Apellidos" placeholder="Tus apellidos" />
                  <Field label="Correo" type="email" placeholder="tu@correo.com" />
                  <Field label="Teléfono" placeholder="55 0000 0000" />
                </div>
                <button onClick={() => setStep(2)} className="btn-primary mt-6">Continuar al envío</button>
              </Section>
            )}

            {step === 2 && (
              <Section title="Dirección y método de envío">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Calle y número" placeholder="Av. del Bosque 13" full />
                  <Field label="Ciudad" placeholder="Ciudad de México" />
                  <Field label="Estado" placeholder="CDMX" />
                  <Field label="Código postal" placeholder="00000" />
                  <Field label="País" placeholder="México" />
                </div>
                <div className="mt-6 space-y-3">
                  {shippingOptions.map((o) => (
                    <label key={o.id} className={cx("flex cursor-pointer items-center justify-between rounded-sm border p-4 transition", ship === o.id ? "border-forest-glow bg-ink-700" : "border-ink-600")}>
                      <span className="flex items-center gap-3">
                        <input type="radio" name="ship" checked={ship === o.id} onChange={() => setShip(o.id)} className="accent-forest-glow" />
                        <span className="text-bone">{o.label}</span>
                      </span>
                      <span className="text-bone-dim">{freeShip || o.price === 0 ? "Gratis" : formatMXN(o.price)}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost">Atrás</button>
                  <button onClick={() => setStep(3)} className="btn-primary">Continuar al pago</button>
                </div>
              </Section>
            )}

            {step === 3 && (
              <Section title="Pago seguro">
                <div className="mb-4 flex items-center gap-2 text-sm text-forest-glow"><Lock className="h-4 w-4" /> Conexión cifrada SSL · Demo (no se realizan cargos reales)</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Titular de la tarjeta" placeholder="Nombre como aparece" full />
                  <Field label="Número de tarjeta" placeholder="4242 4242 4242 4242" full />
                  <Field label="Expiración" placeholder="MM/AA" />
                  <Field label="CVV" placeholder="123" />
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-ghost">Atrás</button>
                  <button onClick={placeOrder} className="btn-primary">Pagar {formatMXN(total)}</button>
                </div>
              </Section>
            )}
          </div>

          {/* Resumen lateral */}
          <aside className="h-fit space-y-4 card-dark p-6">
            <h2 className="font-display text-lg text-bone">Tu pedido</h2>
            <div className="space-y-3">
              {cart.lines.map((l) => (
                <div key={`${l.productId}-${l.size}-${l.color}`} className="flex gap-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-sm bg-ink-900">
                    <Image src={l.image} alt={l.name} fill className="object-cover" sizes="56px" />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blood text-[0.65rem] text-bone">{l.qty}</span>
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="text-bone">{l.name}</p>
                    <p className="text-xs text-ash">{l.size} · {l.color}</p>
                  </div>
                  <span className="text-sm text-bone">{formatMXN(l.price * l.qty)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-ink-600 pt-4 text-sm">
              <div className="flex justify-between"><span className="text-bone-dim">Subtotal</span><span className="text-bone">{formatMXN(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between"><span className="text-bone-dim">Descuento</span><span className="text-forest-glow">- {formatMXN(discount)}</span></div>}
              <div className="flex justify-between"><span className="text-bone-dim">Envío</span><span className="text-bone">{finalShip === 0 ? "Gratis" : formatMXN(finalShip)}</span></div>
            </div>
            <div className="flex items-center justify-between border-t border-ink-600 pt-4">
              <span className="font-display text-bone">Total</span>
              <span className="font-display text-xl text-forest-glow text-glow">{formatMXN(total)}</span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card-dark p-7">
      <h2 className="mb-6 font-display text-xl text-bone">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, placeholder, type = "text", full }: { label: string; placeholder?: string; type?: string; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="label-rune mb-2 block">{label}</label>
      <input type={type} placeholder={placeholder} className="input-dark" />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Heart, LogOut, MapPin, Package, Settings, User } from "lucide-react";
import Link from "next/link";
import { useAuth, useFavorites } from "@/lib/store";
import { cx } from "@/lib/utils";

const mockOrders = [
  { id: "VTH-8F2A1C", date: "2026-06-12", total: "$1,448", status: "Entregado", items: 2 },
  { id: "VTH-3B9E7D", date: "2026-05-28", total: "$749", status: "En camino", items: 1 }
];

export default function AccountPage() {
  const auth = useAuth();
  const favCount = useFavorites((s) => s.ids.length);
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [tab, setTab] = useState<"pedidos" | "favoritos" | "direcciones" | "config">("pedidos");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="container-x py-32 text-center text-ash">Cargando...</div>;

  // ---------- No autenticado: login / registro ----------
  if (!auth.user) {
    return (
      <div className="container-x flex min-h-[70vh] items-center justify-center py-12">
        <div className="card-dark w-full max-w-md p-8">
          <p className="label-rune mb-2 text-center">{mode === "login" ? "Bienvenido de vuelta" : "Únete al bosque"}</p>
          <h1 className="mb-7 text-center font-display text-3xl text-bone">
            {mode === "login" ? "Iniciar sesión" : "Crear cuenta"}
          </h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (mode === "login") auth.login(form.email, form.password);
              else auth.register(form.name, form.email, form.password);
            }}
            className="space-y-4"
          >
            {mode === "register" && (
              <div>
                <label className="label-rune mb-2 block">Nombre</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-dark" placeholder="Tu nombre" />
              </div>
            )}
            <div>
              <label className="label-rune mb-2 block">Correo</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-dark" placeholder="tu@correo.com" />
            </div>
            <div>
              <label className="label-rune mb-2 block">Contraseña</label>
              <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-dark" placeholder="••••••••" />
            </div>
            <button className="btn-primary w-full">{mode === "login" ? "Entrar" : "Registrarme"}</button>
          </form>

          <p className="mt-6 text-center text-sm text-bone-dim">
            {mode === "login" ? "¿Aún no tienes cuenta?" : "¿Ya eres parte del bosque?"}{" "}
            <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-forest-glow hover:underline">
              {mode === "login" ? "Crear cuenta" : "Iniciar sesión"}
            </button>
          </p>
        </div>
      </div>
    );
  }

  // ---------- Autenticado: dashboard ----------
  const tabs = [
    { key: "pedidos", label: "Pedidos", icon: Package },
    { key: "favoritos", label: "Favoritos", icon: Heart },
    { key: "direcciones", label: "Direcciones", icon: MapPin },
    { key: "config", label: "Configuración", icon: Settings }
  ] as const;

  return (
    <div className="container-x py-12">
      <div className="mb-10 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest shadow-glow">
          <User className="h-7 w-7 text-bone" />
        </div>
        <div>
          <h1 className="font-display text-2xl text-bone">Hola, {auth.user.name}</h1>
          <p className="text-sm text-ash">{auth.user.email}</p>
        </div>
        <button onClick={auth.logout} className="btn-ghost ml-auto px-4 py-2 text-xs">
          <LogOut className="h-4 w-4" /> Cerrar sesión
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        <aside className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cx("flex w-full items-center gap-3 rounded-sm px-4 py-3 text-left text-sm transition", tab === t.key ? "bg-forest text-bone" : "text-bone-dim hover:bg-ink-700")}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </aside>

        <div className="lg:col-span-3">
          {tab === "pedidos" && (
            <div className="space-y-4">
              {mockOrders.map((o) => (
                <div key={o.id} className="card-dark flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <p className="font-display text-bone">{o.id}</p>
                    <p className="text-xs text-ash">{o.date} · {o.items} artículo(s)</p>
                  </div>
                  <span className={cx("rounded-full px-3 py-1 text-xs", o.status === "Entregado" ? "bg-forest/30 text-forest-glow" : "bg-blood/30 text-blood-glow")}>{o.status}</span>
                  <span className="font-display text-bone">{o.total}</span>
                </div>
              ))}
            </div>
          )}

          {tab === "favoritos" && (
            <div className="card-dark p-8 text-center">
              <Heart className="mx-auto h-10 w-10 text-blood-glow" />
              <p className="mt-4 text-bone">Tienes {favCount} prenda(s) en favoritos.</p>
              <Link href="/favoritos" className="btn-ghost mt-6">Ver favoritos</Link>
            </div>
          )}

          {tab === "direcciones" && (
            <div className="card-dark p-6">
              <h3 className="font-display text-lg text-bone">Direcciones guardadas</h3>
              <div className="mt-4 rounded-sm border border-ink-600 p-4 text-sm text-bone-dim">
                <p className="text-bone">Casa</p>
                <p>Av. del Bosque 13, Claro de Niebla, CDMX, 00000</p>
              </div>
              <button className="btn-ghost mt-4 text-xs">Agregar dirección</button>
            </div>
          )}

          {tab === "config" && (
            <div className="card-dark space-y-4 p-6">
              <h3 className="font-display text-lg text-bone">Configuración de la cuenta</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label-rune mb-2 block">Nombre</label><input defaultValue={auth.user.name} className="input-dark" /></div>
                <div><label className="label-rune mb-2 block">Correo</label><input defaultValue={auth.user.email} className="input-dark" /></div>
              </div>
              <h4 className="pt-4 label-rune">Cambiar contraseña</h4>
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="password" placeholder="Contraseña actual" className="input-dark" />
                <input type="password" placeholder="Nueva contraseña" className="input-dark" />
              </div>
              <button className="btn-primary mt-2">Guardar cambios</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

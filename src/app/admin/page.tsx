"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BarChart3, Box, Image as ImageIcon, LayoutDashboard, LogOut, Newspaper, Package,
  Percent, Settings, ShoppingCart, Tag, Trash2, TrendingUp, Truck, Upload, Users
} from "lucide-react";
import { useAdmin } from "@/lib/adminStore";
import { products as seedProducts, blogPosts } from "@/lib/products";
import { formatMXN, cx } from "@/lib/utils";

type Tab =
  | "dashboard" | "productos" | "pedidos" | "usuarios" | "blog"
  | "descuentos" | "envios" | "media" | "config";

export default function AdminPage() {
  const admin = useAdmin();
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [creds, setCreds] = useState({ user: "", pass: "" });
  const [err, setErr] = useState("");

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="container-x py-32 text-center text-ash">Cargando panel...</div>;

  // ---------- LOGIN ----------
  if (!admin.authed) {
    return (
      <div className="container-x flex min-h-[70vh] items-center justify-center py-12">
        <div className="card-dark w-full max-w-md p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blood shadow-blood">
              <Settings className="h-5 w-5 text-bone" />
            </div>
            <div>
              <h1 className="font-display text-2xl text-bone">Panel VANTHEL</h1>
              <p className="text-xs text-ash">Acceso restringido</p>
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!admin.login(creds.user, creds.pass)) setErr("Credenciales incorrectas.");
              else setErr("");
            }}
            className="space-y-4"
          >
            <div>
              <label className="label-rune mb-2 block">Usuario</label>
              <input className="input-dark" value={creds.user} onChange={(e) => setCreds({ ...creds, user: e.target.value })} placeholder="admin" />
            </div>
            <div>
              <label className="label-rune mb-2 block">Contraseña</label>
              <input type="password" className="input-dark" value={creds.pass} onChange={(e) => setCreds({ ...creds, pass: e.target.value })} placeholder="••••••••" />
            </div>
            {err && <p className="text-sm text-blood-glow">{err}</p>}
            <button className="btn-blood w-full">Entrar al panel</button>
            <p className="text-center text-xs text-ash">Demo: usuario <span className="text-forest-glow">admin</span> · contraseña <span className="text-forest-glow">vanthel</span></p>
          </form>
        </div>
      </div>
    );
  }

  const nav: { key: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "productos", label: "Productos", icon: Box },
    { key: "pedidos", label: "Pedidos", icon: ShoppingCart },
    { key: "usuarios", label: "Usuarios", icon: Users },
    { key: "blog", label: "Blog", icon: Newspaper },
    { key: "descuentos", label: "Descuentos", icon: Percent },
    { key: "envios", label: "Envíos", icon: Truck },
    { key: "media", label: "Logo y banners", icon: ImageIcon },
    { key: "config", label: "Configuración", icon: Settings }
  ];

  return (
    <div className="container-x py-10">
      <div className="grid gap-8 lg:grid-cols-[15rem_1fr]">
        {/* Sidebar */}
        <aside className="h-fit">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="font-display text-xl text-bone">Admin</h1>
            <button onClick={admin.logout} className="text-ash hover:text-blood-glow" aria-label="Salir"><LogOut className="h-5 w-5" /></button>
          </div>
          <nav className="space-y-1">
            {nav.map((n) => (
              <button
                key={n.key}
                onClick={() => setTab(n.key)}
                className={cx("flex w-full items-center gap-3 rounded-sm px-4 py-2.5 text-left text-sm transition", tab === n.key ? "bg-forest text-bone" : "text-bone-dim hover:bg-ink-700")}
              >
                <n.icon className="h-4 w-4" /> {n.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Contenido */}
        <div>
          {tab === "dashboard" && <Dashboard />}
          {tab === "productos" && <ProductsAdmin />}
          {tab === "pedidos" && <OrdersAdmin />}
          {tab === "usuarios" && <UsersAdmin />}
          {tab === "blog" && <BlogAdmin />}
          {tab === "descuentos" && <CouponsAdmin />}
          {tab === "envios" && <ShippingAdmin />}
          {tab === "media" && <MediaAdmin />}
          {tab === "config" && <ConfigAdmin />}
        </div>
      </div>
    </div>
  );
}

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="card-dark p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-xl text-bone">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

// ---------- DASHBOARD ----------
function Dashboard() {
  const stats = [
    { label: "Ventas (mes)", value: "$184,320", icon: TrendingUp, trend: "+18%" },
    { label: "Pedidos", value: "342", icon: ShoppingCart, trend: "+9%" },
    { label: "Clientes", value: "1,287", icon: Users, trend: "+24%" },
    { label: "Inventario", value: `${seedProducts.length} SKU`, icon: Package, trend: "OK" }
  ];
  const top = [...seedProducts].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
  const maxPop = top[0].popularity;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card-dark p-5">
            <div className="flex items-center justify-between">
              <s.icon className="h-6 w-6 text-forest-glow" />
              <span className="text-xs text-forest-glow">{s.trend}</span>
            </div>
            <p className="mt-4 font-display text-2xl text-bone">{s.value}</p>
            <p className="text-xs uppercase tracking-wide text-ash">{s.label}</p>
          </div>
        ))}
      </div>

      <Panel title="Productos más vendidos">
        <div className="space-y-4">
          {top.map((p) => (
            <div key={p.id} className="flex items-center gap-4">
              <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm bg-ink-900">
                <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-sm">
                  <span className="text-bone">{p.name}</span>
                  <span className="text-ash">{p.popularity}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink-700">
                  <div className="h-full rounded-full bg-forest-glow" style={{ width: `${(p.popularity / maxPop) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Ventas por semana">
        <div className="flex h-40 items-end gap-2">
          {[42, 58, 35, 70, 64, 88, 76].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div className="w-full rounded-t-sm bg-gradient-to-t from-forest to-forest-glow" style={{ height: `${h}%` }} />
              <span className="text-[0.65rem] text-ash">{["L", "M", "M", "J", "V", "S", "D"][i]}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

// ---------- PRODUCTOS ----------
interface AdminProductRow {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: boolean;
  img: string;
}

function ProductsAdmin() {
  const [items, setItems] = useState<AdminProductRow[]>(
    seedProducts.map((p) => ({ id: p.id, name: p.name, price: p.price, category: p.category, stock: p.inStock, img: p.images[0] }))
  );
  const [form, setForm] = useState({ name: "", price: "", category: "playeras" });

  const add = () => {
    if (!form.name || !form.price) return;
    setItems([{ id: "new-" + Date.now(), name: form.name, price: Number(form.price), category: form.category, stock: true, img: "https://picsum.photos/seed/vanthel-new/200/250?grayscale" }, ...items]);
    setForm({ name: "", price: "", category: "playeras" });
  };

  return (
    <div className="space-y-6">
      <Panel title="Agregar producto">
        <div className="grid gap-3 sm:grid-cols-4">
          <input className="input-dark sm:col-span-2" placeholder="Nombre del producto" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input-dark" type="number" placeholder="Precio MXN" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <select className="input-dark" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="playeras">Playeras</option>
            <option value="sudaderas">Sudaderas</option>
            <option value="gorras">Gorras</option>
            <option value="accesorios">Accesorios</option>
          </select>
        </div>
        <button onClick={add} className="btn-primary mt-4">Crear producto</button>
      </Panel>

      <Panel title={`Productos (${items.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-600 text-left text-ash">
                <th className="pb-3">Producto</th><th className="pb-3">Categoría</th><th className="pb-3">Precio</th><th className="pb-3">Stock</th><th className="pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-b border-ink-700">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-8 overflow-hidden rounded-sm bg-ink-900"><Image src={p.img} alt="" fill className="object-cover" sizes="32px" /></div>
                      <span className="text-bone">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 capitalize text-bone-dim">{p.category}</td>
                  <td className="py-3 text-bone">{formatMXN(p.price)}</td>
                  <td className="py-3"><span className={cx("rounded-full px-2 py-0.5 text-xs", p.stock ? "bg-forest/30 text-forest-glow" : "bg-blood/30 text-blood-glow")}>{p.stock ? "En stock" : "Agotado"}</span></td>
                  <td className="py-3 text-right">
                    <button onClick={() => setItems(items.filter((x) => x.id !== p.id))} className="text-ash hover:text-blood-glow"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

// ---------- PEDIDOS ----------
function OrdersAdmin() {
  const orders = [
    { id: "VTH-8F2A1C", client: "Iván R.", total: "$1,448", status: "Entregado", date: "2026-06-12" },
    { id: "VTH-3B9E7D", client: "Dafne M.", total: "$749", status: "En camino", date: "2026-06-18" },
    { id: "VTH-91KD2L", client: "Leo C.", total: "$1,299", status: "Procesando", date: "2026-06-24" }
  ];
  return (
    <Panel title="Pedidos">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-ink-600 text-left text-ash"><th className="pb-3">Pedido</th><th className="pb-3">Cliente</th><th className="pb-3">Fecha</th><th className="pb-3">Total</th><th className="pb-3">Estado</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-ink-700">
                <td className="py-3 font-mono text-forest-glow">{o.id}</td>
                <td className="py-3 text-bone">{o.client}</td>
                <td className="py-3 text-bone-dim">{o.date}</td>
                <td className="py-3 text-bone">{o.total}</td>
                <td className="py-3 text-bone-dim">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

// ---------- USUARIOS ----------
function UsersAdmin() {
  const users = [
    { name: "Iván R.", email: "ivan@correo.com", orders: 4 },
    { name: "Dafne M.", email: "dafne@correo.com", orders: 2 },
    { name: "Leo C.", email: "leo@correo.com", orders: 1 }
  ];
  return (
    <Panel title="Usuarios registrados">
      <div className="space-y-3">
        {users.map((u) => (
          <div key={u.email} className="flex items-center justify-between rounded-sm border border-ink-600 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-bone"><Users className="h-4 w-4" /></div>
              <div><p className="text-bone">{u.name}</p><p className="text-xs text-ash">{u.email}</p></div>
            </div>
            <span className="text-sm text-bone-dim">{u.orders} pedidos</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ---------- BLOG ----------
function BlogAdmin() {
  const [posts, setPosts] = useState(blogPosts.map((p) => ({ id: p.id, title: p.title, tag: p.tag })));
  const [title, setTitle] = useState("");
  return (
    <Panel title="Administrar blog" action={null}>
      <div className="mb-5 flex gap-2">
        <input className="input-dark" placeholder="Título de la nueva entrada" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button onClick={() => { if (title) { setPosts([{ id: "b" + Date.now(), title, tag: "Nuevo" }, ...posts]); setTitle(""); } }} className="btn-primary px-5">Publicar</button>
      </div>
      <div className="space-y-2">
        {posts.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-sm border border-ink-600 p-3">
            <span className="text-bone">{p.title}</span>
            <div className="flex items-center gap-3">
              <span className="label-rune">{p.tag}</span>
              <button onClick={() => setPosts(posts.filter((x) => x.id !== p.id))} className="text-ash hover:text-blood-glow"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ---------- DESCUENTOS ----------
function CouponsAdmin() {
  const [coupons, setCoupons] = useState([
    { code: "VANTHEL10", off: 10 }, { code: "BOSQUE20", off: 20 }, { code: "RUNA15", off: 15 }
  ]);
  const [c, setC] = useState({ code: "", off: "" });
  return (
    <Panel title="Cupones y descuentos">
      <div className="mb-5 flex gap-2">
        <input className="input-dark" placeholder="CÓDIGO" value={c.code} onChange={(e) => setC({ ...c, code: e.target.value.toUpperCase() })} />
        <input className="input-dark w-32" type="number" placeholder="% off" value={c.off} onChange={(e) => setC({ ...c, off: e.target.value })} />
        <button onClick={() => { if (c.code && c.off) { setCoupons([...coupons, { code: c.code, off: Number(c.off) }]); setC({ code: "", off: "" }); } }} className="btn-primary px-5">Crear</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {coupons.map((co) => (
          <div key={co.code} className="flex items-center justify-between rounded-sm border border-dashed border-forest/50 p-4">
            <div className="flex items-center gap-2"><Tag className="h-4 w-4 text-forest-glow" /><span className="font-mono text-bone">{co.code}</span></div>
            <span className="text-forest-glow">-{co.off}%</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ---------- ENVIOS ----------
function ShippingAdmin() {
  const methods = [
    { name: "Estándar", time: "3-5 días", price: "$149" },
    { name: "Express", time: "1-2 días", price: "$299" },
    { name: "Recoge en el claro", time: "Inmediato", price: "Gratis" }
  ];
  return (
    <Panel title="Métodos de envío">
      <div className="space-y-3">
        {methods.map((m) => (
          <div key={m.name} className="flex items-center justify-between rounded-sm border border-ink-600 p-4">
            <div className="flex items-center gap-3"><Truck className="h-5 w-5 text-forest-glow" /><div><p className="text-bone">{m.name}</p><p className="text-xs text-ash">{m.time}</p></div></div>
            <span className="text-bone-dim">{m.price}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-ash">Envío gratis automático en pedidos superiores a {formatMXN(1499)}.</p>
    </Panel>
  );
}

// ---------- MEDIA (logo + banners) ----------
function MediaAdmin() {
  const admin = useAdmin();
  const logoRef = useRef<HTMLInputElement>(null);
  const bannerRef = useRef<HTMLInputElement>(null);

  const read = (file: File | undefined, cb: (d: string) => void) => {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => cb(r.result as string);
    r.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <Panel title="Logotipo de la marca">
        <p className="mb-4 text-sm text-bone-dim">Sube tu logo (PNG transparente recomendado). Se aplicará automáticamente en el encabezado y el pie de página.</p>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex h-24 w-48 items-center justify-center rounded-md border border-dashed border-ink-600 bg-ink-900">
            {admin.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={admin.logo} alt="Logo" className="max-h-20 max-w-44 object-contain" />
            ) : (
              <span className="text-xs text-ash">Sin logo</span>
            )}
          </div>
          <div className="flex gap-2">
            <button onClick={() => logoRef.current?.click()} className="btn-ghost text-xs"><Upload className="h-4 w-4" /> Subir logo</button>
            {admin.logo && <button onClick={() => admin.setLogo(null)} className="btn-ghost text-xs text-blood-glow">Quitar</button>}
          </div>
          <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={(e) => read(e.target.files?.[0], admin.setLogo)} />
        </div>
      </Panel>

      <Panel title="Banner principal">
        <p className="mb-4 text-sm text-bone-dim">Imagen del banner del inicio (1920×1200 recomendado).</p>
        <div className="space-y-4">
          <div className="relative aspect-[21/9] overflow-hidden rounded-md border border-dashed border-ink-600 bg-ink-900">
            {admin.banner ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={admin.banner} alt="Banner" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-ash">Sin banner personalizado</div>
            )}
          </div>
          <div className="flex gap-2">
            <button onClick={() => bannerRef.current?.click()} className="btn-ghost text-xs"><ImageIcon className="h-4 w-4" /> Subir banner</button>
            {admin.banner && <button onClick={() => admin.setBanner(null)} className="btn-ghost text-xs text-blood-glow">Quitar</button>}
          </div>
          <input ref={bannerRef} type="file" accept="image/*" className="hidden" onChange={(e) => read(e.target.files?.[0], admin.setBanner)} />
        </div>
      </Panel>
    </div>
  );
}

// ---------- CONFIG ----------
function ConfigAdmin() {
  return (
    <Panel title="Configuración general">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label-rune mb-2 block">Nombre de la tienda</label><input className="input-dark" defaultValue="VANTHEL: El Árbol de Sandías" /></div>
        <div><label className="label-rune mb-2 block">Moneda</label><select className="input-dark" defaultValue="MXN"><option>MXN</option><option>USD</option><option>EUR</option></select></div>
        <div><label className="label-rune mb-2 block">Correo de soporte</label><input className="input-dark" defaultValue="contacto@vanthel.store" /></div>
        <div><label className="label-rune mb-2 block">Umbral de envío gratis</label><input className="input-dark" type="number" defaultValue={1499} /></div>
        <div className="sm:col-span-2"><label className="label-rune mb-2 flex items-center gap-2"><BarChart3 className="h-3.5 w-3.5" /> Proveedor de IA (Probador Virtual)</label><select className="input-dark"><option>fal.ai (IDM-VTON)</option><option>Replicate</option><option>Stability AI</option><option>Google</option><option>OpenAI</option><option>Kling AI</option></select></div>
      </div>
      <button className="btn-primary mt-5">Guardar configuración</button>
    </Panel>
  );
}

"use client";

import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container-x py-12">
      <div className="mb-10 text-center">
        <p className="label-rune mb-3">Envíanos una señal</p>
        <h1 className="font-display text-4xl text-bone sm:text-6xl">Contacto</h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Formulario */}
        <div className="card-dark p-7">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <Send className="h-12 w-12 text-forest-glow" />
              <h2 className="mt-5 font-display text-2xl text-bone">Mensaje enviado</h2>
              <p className="mt-2 text-bone-dim">El bosque escuchó. Te responderemos pronto.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div>
                <label className="label-rune mb-2 block">Nombre</label>
                <input required className="input-dark" placeholder="Tu nombre" />
              </div>
              <div>
                <label className="label-rune mb-2 block">Correo</label>
                <input required type="email" className="input-dark" placeholder="tu@correo.com" />
              </div>
              <div>
                <label className="label-rune mb-2 block">Asunto</label>
                <input className="input-dark" placeholder="¿Sobre qué quieres hablar?" />
              </div>
              <div>
                <label className="label-rune mb-2 block">Mensaje</label>
                <textarea required rows={5} className="input-dark resize-none" placeholder="Cuéntanos..." />
              </div>
              <button className="btn-primary w-full"><Send className="h-4 w-4" /> Enviar mensaje</button>
            </form>
          )}
        </div>

        {/* Información + mapa */}
        <div className="space-y-6">
          <div className="card-dark space-y-5 p-7">
            <Info icon={Mail} label="Correo" value="contacto@vanthel.store" href="mailto:contacto@vanthel.store" />
            <Info icon={Phone} label="Teléfono" value="+52 55 0000 0000" href="tel:+525500000000" />
            <Info icon={MessageCircle} label="WhatsApp" value="Escríbenos por WhatsApp" href="https://wa.me/525500000000" accent />
            <Info icon={MapPin} label="Ubicación" value="Claro de Niebla, Ciudad de México" />
          </div>

          <div className="relative aspect-video overflow-hidden rounded-md border border-ink-600">
            <iframe
              title="Mapa VANTHEL"
              className="h-full w-full grayscale invert-[0.9]"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-99.20%2C19.40%2C-99.10%2C19.46&layer=mapnik"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ icon: Icon, label, value, href, accent }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string; accent?: boolean }) {
  const content = (
    <div className="flex items-center gap-4">
      <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${accent ? "border-forest-glow text-forest-glow" : "border-ink-600 text-bone-dim"}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="label-rune">{label}</p>
        <p className="text-bone">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer" className="block transition hover:opacity-80">{content}</a> : content;
}

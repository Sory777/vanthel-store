"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, Download, ImageUp, RefreshCw, Share2, Sparkles, Upload, X } from "lucide-react";
import { products } from "@/lib/products";
import { formatMXN, cx } from "@/lib/utils";

type Phase = "idle" | "ready" | "loading" | "done" | "error";

export default function VirtualTryOnPage() {
  const [person, setPerson] = useState<string | null>(null);
  const [garment, setGarment] = useState(products[0]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [msg, setMsg] = useState("");
  const [showCompare, setShowCompare] = useState(true);
  const [camOpen, setCamOpen] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const wearables = products.filter((p) => p.category !== "gorras" || true); // todas

  useEffect(() => {
    return () => streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  const onFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPerson(reader.result as string);
      setPhase("ready");
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      setCamOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }, 100);
    } catch {
      setMsg("No se pudo acceder a la cámara. Revisa los permisos del navegador.");
    }
  };

  const capture = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    setPerson(canvas.toDataURL("image/jpeg", 0.9));
    setPhase("ready");
    setResult(null);
    closeCamera();
  };

  const closeCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCamOpen(false);
  };

  const generate = async () => {
    if (!person) return;
    setPhase("loading");
    setMsg("");
    try {
      const res = await fetch("/api/tryon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personImage: person,
          garmentImage: garment.images[0],
          garmentName: garment.name,
          category: garment.category
        })
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Error en la generación");
      setResult(data.resultImage);
      setDemo(Boolean(data.demo));
      setMsg(data.message || "");
      setPhase("done");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Error inesperado");
      setPhase("error");
    }
  };

  const download = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result;
    a.download = `vanthel-tryon-${garment.slug}.jpg`;
    a.click();
  };

  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: `Me veo con ${garment.name} de VANTHEL`, url: window.location.href }); } catch { /* */ }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setMsg("Enlace copiado.");
    }
  };

  const reset = () => {
    setPerson(null);
    setResult(null);
    setPhase("idle");
    setMsg("");
  };

  return (
    <div className="container-x py-12">
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <p className="label-rune mb-3 flex items-center justify-center gap-2"><Sparkles className="h-4 w-4" /> Tecnología de IA</p>
        <h1 className="font-display text-4xl text-bone sm:text-6xl">Probador Virtual</h1>
        <p className="mx-auto mt-4 max-w-2xl text-bone-dim">
          Sube una selfie o usa tu cámara, elige una prenda y deja que la IA te muestre cómo se vería sobre ti,
          respetando tu postura, complexión e iluminación.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* PANEL 1: Tu foto */}
        <div className="card-dark p-6">
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl text-bone"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-sm">1</span> Tu foto</h2>

          {!person ? (
            <div className="flex aspect-[3/4] flex-col items-center justify-center gap-5 rounded-md border border-dashed border-ink-600 bg-ink-900/50 p-6 text-center">
              <ImageUp className="h-12 w-12 text-ash" />
              <p className="text-sm text-bone-dim">Arrastra una imagen, súbela o toma una foto con tu cámara.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={() => fileRef.current?.click()} className="btn-ghost text-xs"><Upload className="h-4 w-4" /> Subir foto</button>
                <button onClick={openCamera} className="btn-ghost text-xs"><Camera className="h-4 w-4" /> Usar cámara</button>
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
            </div>
          ) : (
            <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-ink-600">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={person} alt="Tu foto" className="h-full w-full object-cover" />
              <button onClick={reset} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink-900/80 text-bone-dim backdrop-blur hover:text-blood-glow" aria-label="Quitar foto">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* PANEL 2: Prenda */}
        <div className="card-dark p-6">
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl text-bone"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-sm">2</span> Elige la prenda</h2>
          <div className="grid max-h-[28rem] grid-cols-3 gap-3 overflow-y-auto pr-1 sm:grid-cols-4">
            {wearables.map((p) => (
              <button
                key={p.id}
                onClick={() => { setGarment(p); setResult(null); if (phase === "done") setPhase("ready"); }}
                className={cx("group relative aspect-[4/5] overflow-hidden rounded-sm border transition", garment.id === p.id ? "border-forest-glow shadow-glow" : "border-ink-600 hover:border-forest-glow/50")}
                title={p.name}
              >
                <Image src={p.images[0]} alt={p.name} fill sizes="120px" className="object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-ink-900/80 px-1 py-0.5 text-[0.6rem] text-bone">{formatMXN(p.price)}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-bone-dim">Seleccionada: <span className="text-forest-glow">{garment.name}</span></p>
        </div>
      </div>

      {/* Acción */}
      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          onClick={generate}
          disabled={!person || phase === "loading"}
          className="btn-primary min-w-64"
        >
          {phase === "loading" ? <><RefreshCw className="h-4 w-4 animate-spin" /> Generando...</> : <><Sparkles className="h-4 w-4" /> Probar prenda con IA</>}
        </button>
        {!person && <p className="text-xs text-ash">Primero sube o captura tu foto.</p>}
        {phase === "error" && <p className="text-sm text-blood-glow">{msg}</p>}
      </div>

      {/* Resultado */}
      {(phase === "loading" || phase === "done") && (
        <div className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl text-bone">Resultado</h2>
            {phase === "done" && (
              <button onClick={() => setShowCompare((v) => !v)} className="text-sm text-forest-glow hover:underline">
                {showCompare ? "Ver solo resultado" : "Comparar antes / después"}
              </button>
            )}
          </div>

          {phase === "loading" ? (
            <div className="flex aspect-video items-center justify-center rounded-md border border-ink-600 bg-ink-900/60">
              <div className="text-center">
                <RefreshCw className="mx-auto h-10 w-10 animate-spin text-forest-glow" />
                <p className="mt-4 text-bone-dim">La IA está vistiéndote con {garment.name}...</p>
              </div>
            </div>
          ) : (
            <>
              <div className={cx("grid gap-4", showCompare ? "sm:grid-cols-2" : "")}>
                {showCompare && person && (
                  <figure className="relative">
                    <span className="absolute left-3 top-3 z-10 rounded-sm bg-ink-900/80 px-2 py-1 text-xs uppercase tracking-wide text-bone-dim backdrop-blur">Antes</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={person} alt="Antes" className="w-full rounded-md border border-ink-600 object-cover" />
                  </figure>
                )}
                <figure className="relative">
                  <span className="absolute left-3 top-3 z-10 rounded-sm bg-forest/90 px-2 py-1 text-xs uppercase tracking-wide text-bone backdrop-blur">Después</span>
                  {result && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={result} alt="Después" className="w-full rounded-md border border-forest-glow/50 object-cover shadow-glow" />
                  )}
                </figure>
              </div>

              {demo && (
                <p className="mt-4 rounded-sm border border-blood/40 bg-blood/10 px-4 py-3 text-sm text-bone-dim">
                  <strong className="text-bloodglow">Modo demo activo.</strong> {msg} Conecta un proveedor (fal.ai, Replicate, Stability...) definiendo <code className="text-forest-glow">TRYON_PROVIDER</code> y <code className="text-forest-glow">TRYON_API_KEY</code> en <code>.env.local</code> para obtener el try-on realista.
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={download} className="btn-ghost"><Download className="h-4 w-4" /> Descargar</button>
                <button onClick={share} className="btn-ghost"><Share2 className="h-4 w-4" /> Compartir</button>
                <button onClick={generate} className="btn-ghost"><RefreshCw className="h-4 w-4" /> Regenerar</button>
                <Link href={`/producto/${garment.slug}`} className="btn-primary ml-auto">Comprar {garment.name}</Link>
              </div>
            </>
          )}
        </div>
      )}

      {/* Modal de cámara */}
      {camOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/95 p-4 backdrop-blur">
          <div className="w-full max-w-lg">
            <video ref={videoRef} className="w-full rounded-md border border-ink-600" playsInline muted />
            <div className="mt-4 flex justify-center gap-3">
              <button onClick={capture} className="btn-primary"><Camera className="h-4 w-4" /> Capturar</button>
              <button onClick={closeCamera} className="btn-ghost">Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

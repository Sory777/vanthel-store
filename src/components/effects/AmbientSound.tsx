"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Sonido ambiental opcional del bosque. Generado con WebAudio (sin assets externos):
 * un susurro de viento de bajo nivel + crujidos esporádicos. Siempre inicia silenciado;
 * el usuario decide activarlo (cumple políticas de autoplay de los navegadores).
 */
export function AmbientSound() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ gain: GainNode; src: AudioBufferSourceNode } | null>(null);

  useEffect(() => {
    return () => {
      nodesRef.current?.src.stop();
      ctxRef.current?.close();
    };
  }, []);

  const toggle = async () => {
    if (on) {
      nodesRef.current?.gain.gain.setTargetAtTime(0, ctxRef.current!.currentTime, 0.4);
      setTimeout(() => {
        nodesRef.current?.src.stop();
        nodesRef.current = null;
        ctxRef.current?.close();
        ctxRef.current = null;
      }, 600);
      setOn(false);
      return;
    }

    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Ruido marrón (suena a viento/bosque)
      data[i] = (last + 0.02 * white) / 1.02;
      last = data[i];
      data[i] *= 3.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 480;

    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(0.12, ctx.currentTime, 1.2);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();

    ctxRef.current = ctx;
    nodesRef.current = { gain, src };
    setOn(true);
  };

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Silenciar ambiente del bosque" : "Activar ambiente del bosque"}
      title={on ? "Silenciar ambiente" : "Ambiente del bosque"}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-ink-600 bg-ink-800/80 text-bone-dim backdrop-blur transition hover:border-forest-glow/60 hover:text-forest-glow"
    >
      {on ? <Volume2 className="h-5 w-5 animate-flicker" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}

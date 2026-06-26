import { NextRequest, NextResponse } from "next/server";

/**
 * API del Probador Virtual con IA (Virtual Try-On).
 * --------------------------------------------------
 * Arquitectura agnóstica de proveedor. Para activar un proveedor real, define en .env.local:
 *
 *   TRYON_PROVIDER = fal | replicate | stability | openai | google | kling
 *   TRYON_API_KEY  = tu_api_key
 *   TRYON_MODEL    = (opcional) id del modelo, p.ej. "fal-ai/idm-vton"
 *
 * Si no hay credenciales, responde en modo DEMO (devuelve la imagen del usuario
 * marcada como "preview") para que la UI funcione de inmediato.
 *
 * Entrada (JSON):
 *   { personImage: dataURL|url, garmentImage: url, garmentName: string, category: string }
 * Salida (JSON):
 *   { ok: boolean, resultImage?: string, provider: string, demo?: boolean, error?: string }
 */

export const runtime = "nodejs";
export const maxDuration = 60;

interface TryOnBody {
  personImage: string;
  garmentImage: string;
  garmentName?: string;
  category?: string;
}

export async function POST(req: NextRequest) {
  let body: TryOnBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  const { personImage, garmentImage } = body;
  if (!personImage || !garmentImage) {
    return NextResponse.json({ ok: false, error: "Faltan personImage o garmentImage" }, { status: 400 });
  }

  const provider = process.env.TRYON_PROVIDER;
  const apiKey = process.env.TRYON_API_KEY;

  // ---- MODO DEMO (sin credenciales) ----
  if (!provider || !apiKey) {
    // Simula latencia de inferencia.
    await new Promise((r) => setTimeout(r, 1500));
    return NextResponse.json({
      ok: true,
      demo: true,
      provider: "demo",
      resultImage: personImage,
      message:
        "Modo demo: configura TRYON_PROVIDER y TRYON_API_KEY en .env.local para generar el try-on real."
    });
  }

  try {
    const resultImage = await runProvider(provider, apiKey, body);
    return NextResponse.json({ ok: true, provider, resultImage });
  } catch (err) {
    const error = err instanceof Error ? err.message : "Error desconocido en el proveedor de IA";
    return NextResponse.json({ ok: false, provider, error }, { status: 502 });
  }
}

/**
 * Mapea las categorías de VANTHEL a las que entiende FASHN: tops | bottoms | one-pieces | auto.
 */
function mapFashnCategory(category?: string): "tops" | "bottoms" | "one-pieces" | "auto" {
  switch (category) {
    case "playeras":
    case "sudaderas":
      return "tops";
    default:
      return "auto"; // gorras, accesorios u otros: detección automática
  }
}

/**
 * Adaptadores por proveedor. Cada bloque deja el patrón de llamada listo;
 * ajusta el endpoint/payload según la documentación vigente del proveedor elegido.
 */
async function runProvider(provider: string, apiKey: string, body: TryOnBody): Promise<string> {
  const model = process.env.TRYON_MODEL;

  switch (provider) {
    case "fal": {
      // https://fal.ai — FASHN Virtual Try-On v1.6 (acepta base64 o URL en model_image/garment_image)
      // Doc: https://fal.ai/models/fal-ai/fashn/tryon/v1.6
      const modelId = model || "fal-ai/fashn/tryon/v1.6";
      const res = await fetch(`https://fal.run/${modelId}`, {
        method: "POST",
        headers: { Authorization: `Key ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model_image: body.personImage, // base64 (data URI) o URL del usuario
          garment_image: body.garmentImage, // URL de la prenda
          category: mapFashnCategory(body.category),
          mode: "quality",
          sync_mode: true, // devuelve la imagen como data URI directamente
          output_format: "jpeg"
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || data?.error || `fal: HTTP ${res.status}`);
      const url = data?.images?.[0]?.url || data?.image?.url;
      if (!url) throw new Error("fal: respuesta sin imagen");
      return url;
    }

    case "replicate": {
      // https://replicate.com — crea predicción y haz polling del resultado
      const res = await fetch("https://api.replicate.com/v1/predictions", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", Prefer: "wait" },
        body: JSON.stringify({
          version: model,
          input: { human_img: body.personImage, garm_img: body.garmentImage, garment_des: body.garmentName }
        })
      });
      const data = await res.json();
      const out = Array.isArray(data?.output) ? data.output[0] : data?.output;
      if (!out) throw new Error(data?.error || "replicate: respuesta sin imagen");
      return out as string;
    }

    case "stability": {
      const res = await fetch("https://api.stability.ai/v2beta/stable-image/edit/virtual-try-on", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" },
        body: JSON.stringify({ image: body.personImage, garment: body.garmentImage })
      });
      const data = await res.json();
      const img = data?.image || data?.artifacts?.[0]?.base64;
      if (!img) throw new Error("stability: respuesta sin imagen");
      return img.startsWith("http") || img.startsWith("data:") ? img : `data:image/png;base64,${img}`;
    }

    case "openai":
    case "google":
    case "kling":
    default: {
      // Patrón genérico: deja el endpoint listo para el proveedor que elijas.
      throw new Error(
        `Proveedor "${provider}" definido pero su adaptador aún no está implementado. ` +
          `Completa el bloque correspondiente en src/app/api/tryon/route.ts.`
      );
    }
  }
}

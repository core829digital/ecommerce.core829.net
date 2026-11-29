/**
 * POST /api/track: inoltra il conteggio di una visita a core829.net (/api/track → portale, sezione Sito).
 * Nel portale la landing compare come pagina "/ecommerce" nella lingua della visita.
 * Nessun dato personale: solo il percorso. Errori ignorati (il conteggio non è mai bloccante).
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPSTREAM = process.env.TRACK_URL || "https://core829.net/api/track";
const LANGS = new Set(["it", "en", "ro", "de"]);

export async function POST(req: Request) {
  let lang = "it";
  try {
    const data = (await req.json()) as { lang?: unknown };
    if (typeof data.lang === "string" && LANGS.has(data.lang)) lang = data.lang;
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    await fetch(UPSTREAM, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: `/${lang}/ecommerce` }),
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
  } catch {
    /* ignorato */
  }
  return new Response(null, { status: 204 });
}

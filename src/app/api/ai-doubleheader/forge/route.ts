export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  return Response.json({ error: "Hosted portrait generation is temporarily paused. Upload finished cinematic artwork to use the local fallback.", code: "FORGE_PAUSED" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

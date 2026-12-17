export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ configured: false, adaptiveContext: false, code: "TRANSCRIPTION_PAUSED" }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST() {
  return Response.json({ error: "Server transcription is temporarily unavailable. Preserve your recording locally.", code: "TRANSCRIPTION_PAUSED" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

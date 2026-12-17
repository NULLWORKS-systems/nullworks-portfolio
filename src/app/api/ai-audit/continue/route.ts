export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  return Response.json({ ok: false, error: "Online continuation is temporarily unavailable. Keep your reference and contact NULLWORKS directly.", code: "INTAKE_PAUSED" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

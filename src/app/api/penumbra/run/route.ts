// Temporary containment. Legacy execution is disabled pending authorization qualification.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  return Response.json({ error: "Legacy execution is temporarily unavailable. Use the authenticated shared workroom.", code: "LEGACY_EXECUTION_DISABLED" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

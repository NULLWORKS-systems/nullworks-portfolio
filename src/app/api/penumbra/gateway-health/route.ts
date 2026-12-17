// Internal financial diagnostics must not be returned by a public endpoint.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ error: "Legacy diagnostics are temporarily unavailable.", classification: "DISABLED" }, { status: 503, headers: { "Cache-Control": "no-store" } });
}

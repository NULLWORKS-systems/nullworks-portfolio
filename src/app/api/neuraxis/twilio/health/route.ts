// Legacy telephone service retired. Historical implementation remains in Git history.
export const dynamic = "force-dynamic";
function gone(): Response {
  return new Response(null, { status: 410, headers: { "Cache-Control": "no-store" } });
}
export const GET = gone;
export const POST = gone;
export const PUT = gone;
export const PATCH = gone;
export const DELETE = gone;
export const HEAD = gone;
export const OPTIONS = gone;

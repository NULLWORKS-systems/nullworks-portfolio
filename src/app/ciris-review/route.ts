export const dynamic = "force-dynamic";
function paused(): Response { return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } }); }
export const GET = paused;
export const POST = paused;
export const PUT = paused;
export const PATCH = paused;
export const DELETE = paused;
export const HEAD = paused;
export const OPTIONS = paused;

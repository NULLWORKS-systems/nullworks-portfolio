import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "nullworks.systems";

const LEARN_IT_LOUD_ART =
  "https://raw.githubusercontent.com/masoncalcolsol-creator/mason-portfolio/main/public/learn-it-loud/big-ditch-energy-slothers.svg";

function hostname(request: NextRequest): string {
  return (request.headers.get("host") || request.nextUrl.hostname || "")
    .split(":")[0]
    .toLowerCase();
}

function isLocalHost(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0" || host.endsWith(".local");
}

function shouldRedirectToCanonical(request: NextRequest): boolean {
  const host = hostname(request);
  if (!host || host === CANONICAL_HOST || isLocalHost(host)) {
    return false;
  }

  if (host === `www.${CANONICAL_HOST}`) {
    return true;
  }

  // Preview deployments stay addressable for review. Production aliases must not
  // compete with the corporate domain.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return false;
  }

  return host.endsWith(".vercel.app") || host.includes("mason-portfolio");
}

function classify(pathname: string) {
  let path = pathname;
  for (let i = 0; i < 3; i++) {
    try { const decoded = decodeURIComponent(path); if (decoded === path) break; path = decoded; } catch { break; }
  }
  path = path.replace(/\\/g, "/").replace(/\/+/g, "/").toLowerCase();
  const segments: string[] = [];
  for (const part of path.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") segments.pop(); else segments.push(part);
  }
  path = "/" + segments.join("/");
  const matches = (base: string) => path === base || path.startsWith(base + "/");
  if (["/api/neuraxis/twilio","/api/neuraxis/voice-web/token","/api/neuraxis/voice-web/sdk","/api/neuraxis/voice-web/twiml","/api/neuraxis/voice-web/fallback"].some(matches)) return 410;
  if (matches("/api/neuraxis/voice-web/turn")) return 503;
  return 0;
}

export function middleware(request: NextRequest) {
  const retiredStatus = classify(request.nextUrl.pathname);
  if (retiredStatus) return NextResponse.json({ ok: false, code: retiredStatus === 410 ? "TELEPHONY_RETIRED" : "VOICE_TURN_PAUSED" }, { status: retiredStatus, headers: { "Cache-Control": "no-store" } });
  if (
    request.nextUrl.pathname ===
    "/learn-it-loud/big-ditch-energy-slothers.svg"
  ) {
    return NextResponse.redirect(LEARN_IT_LOUD_ART, 307);
  }

  if (shouldRedirectToCanonical(request)) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/learn-it-loud/big-ditch-energy-slothers.svg",
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};

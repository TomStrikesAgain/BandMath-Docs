const DEFAULT_PROD_SUPABASE_URL = "https://gktdqqfghkmdsgtyzfmt.supabase.co";
const LOCAL_SANDBOX_SUPABASE_URL = "http://127.0.0.1:54321";

const FORWARDED_HEADERS = [
  "x-vercel-ip-country",
  "origin",
  "user-agent",
  "x-forwarded-for",
] as const;

function isLocalHostname(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1";
}

function isLocalRequest(request: Request): boolean {
  try {
    const hostname = new URL(request.url).hostname.toLowerCase();
    if (isLocalHostname(hostname)) return true;
  } catch {
    // Fall through to Host header check.
  }
  const hostHeader = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  return isLocalHostname(hostHeader);
}

function getUpstreamTrackUrl(request: Request): string {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (isLocalRequest(request)) {
    const localBase =
      raw && (raw.includes("127.0.0.1") || raw.includes("localhost"))
        ? raw
        : LOCAL_SANDBOX_SUPABASE_URL;
    return `${localBase.replace(/\/$/, "")}/functions/v1/track-marketing-event`;
  }
  const base = raw || DEFAULT_PROD_SUPABASE_URL;
  return `${base.replace(/\/$/, "")}/functions/v1/track-marketing-event`;
}

export function OPTIONS(): Response {
  return new Response(null, {
    status: 204,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  const body = await request.text();
  const headers = new Headers({
    "content-type": "text/plain",
  });

  for (const name of FORWARDED_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }

  try {
    const upstream = await fetch(getUpstreamTrackUrl(request), {
      method: "POST",
      headers,
      body,
    });

    return new Response(null, {
      status: upstream.ok ? 204 : upstream.status,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response(null, {
      status: 502,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}

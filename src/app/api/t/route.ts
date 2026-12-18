const DEFAULT_PROD_SUPABASE_URL = "https://gktdqqfghkmdsgtyzfmt.supabase.co";

const FORWARDED_HEADERS = [
  "x-vercel-ip-country",
  "origin",
  "user-agent",
  "x-forwarded-for",
] as const;

function getUpstreamTrackUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const base = (raw && raw.trim()) || DEFAULT_PROD_SUPABASE_URL;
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
    const upstream = await fetch(getUpstreamTrackUrl(), {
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

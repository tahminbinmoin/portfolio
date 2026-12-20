import { rpc } from "@/content/analytics";

export const dynamic = "force-dynamic";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora|whatsapp|telegram|discord|linkedinbot|bingpreview|headless|lighthouse|pagespeed|gtmetrix|python|curl|wget|axios|node-fetch|go-http/i;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseUA(ua: string) {
  const device = /iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua) ? "Tablet" : /Mobi|iPhone|iPod|Android.*Mobile|Windows Phone/i.test(ua) ? "Mobile" : "Desktop";
  const browser =
    /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung Internet" :
    /FBAN|FBAV|FB_IAB/.test(ua) ? "Facebook app" : /Instagram/.test(ua) ? "Instagram app" : /LinkedInApp/.test(ua) ? "LinkedIn app" :
    /Firefox|FxiOS/.test(ua) ? "Firefox" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "Other";
  const os =
    /Windows/.test(ua) ? "Windows" : /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" :
    /Mac OS X|Macintosh/.test(ua) ? "macOS" : /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "Other";
  return { device, browser, os };
}

function dec(v: string | null) {
  if (!v) return null;
  try { return decodeURIComponent(v); } catch { return v; }
}

export async function POST(req: Request) {
  try {
    const ua = req.headers.get("user-agent") ?? "";
    if (!ua || BOT.test(ua)) return new Response(null, { status: 204 });
    const raw = await req.text();
    if (raw.length > 4000) return new Response(null, { status: 413 });
    const b = JSON.parse(raw) as Record<string, unknown>;
    const str = (k: string) => (typeof b[k] === "string" ? (b[k] as string) : undefined);

    if (b.t === "pv") {
      if (![str("id"), str("vid"), str("sid")].every((x) => x && UUID.test(x))) return new Response(null, { status: 400 });
      // referrer: keep only the host, and drop our own site
      let ref: string | undefined;
      try {
        const r = str("ref");
        if (r) {
          const host = new URL(r).hostname.replace(/^www\./, "").replace(/^(l|lm|m)\.facebook\.com$/, "facebook.com").replace(/^lnkd\.in$/, "linkedin.com");
          const self = new URL(req.url).hostname.replace(/^www\./, "");
          if (host && host !== self) ref = host;
        }
      } catch { /* ignore */ }
      await rpc("m_track_pageview", {
        p: {
          id: str("id"), vid: str("vid"), sid: str("sid"),
          path: str("path"), title: str("title"), ref,
          us: str("us"), um: str("um"), uc: str("uc"),
          country: req.headers.get("x-vercel-ip-country"),
          region: dec(req.headers.get("x-vercel-ip-country-region")),
          city: dec(req.headers.get("x-vercel-ip-city")),
          ...parseUA(ua),
          screen: str("screen"), lang: str("lang"),
        },
      });
    } else if (b.t === "ping") {
      const id = str("id");
      if (!id || !UUID.test(id)) return new Response(null, { status: 400 });
      await rpc("m_track_ping", { p_id: id, p_seconds: Math.round(Number(b.s) || 0) });
    } else if (b.t === "ev") {
      if (![str("vid"), str("sid")].every((x) => x && UUID.test(x))) return new Response(null, { status: 400 });
      await rpc("m_track_event", { p: { vid: str("vid"), sid: str("sid"), path: str("path"), name: str("name"), label: str("label") } });
    }
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 204 });
  }
}

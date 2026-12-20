"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/* Lightweight, cookie-free page analytics for the site.
   - a random visitor id (localStorage) and visit id (sessionStorage, renewed after 30 min idle)
   - one page view per route, plus the seconds the page was actually visible
   - a few actions: email clicks, PDF downloads, outbound links, video plays
   Skips the admin pages, browsers marked "don't track me" from the admin page, and automated browsers. */

const uuid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (Math.random() * 16) >> (+c / 4)).toString(16));

function store(kind: "local" | "session") {
  try { return kind === "local" ? window.localStorage : window.sessionStorage; } catch { return null; }
}

function ids() {
  const ls = store("local"), ss = store("session");
  let vid = ls?.getItem("m_vid");
  if (!vid) { vid = uuid(); ls?.setItem("m_vid", vid); }
  const now = Date.now();
  let sid = ss?.getItem("m_sid");
  const last = Number(ss?.getItem("m_sid_at") || 0);
  if (!sid || now - last > 30 * 60 * 1000) { sid = uuid(); ss?.setItem("m_sid", sid); }
  ss?.setItem("m_sid_at", String(now));
  return { vid, sid };
}

function send(body: Record<string, unknown>, beacon = false) {
  const data = JSON.stringify(body);
  if (beacon && navigator.sendBeacon) {
    navigator.sendBeacon("/api/track", new Blob([data], { type: "text/plain" }));
    return;
  }
  fetch("/api/track", { method: "POST", body: data, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(() => {});
}

const off = () => {
  if (typeof window === "undefined") return true;
  if (store("local")?.getItem("m_notrack") === "1") return true;
  if ((navigator as Navigator & { webdriver?: boolean }).webdriver) return true;
  return window.location.pathname.startsWith("/admin");
};

export default function Tracker() {
  const pathname = usePathname();
  const first = useRef(true);

  // page views + time on page
  useEffect(() => {
    if (off()) return;
    const { vid, sid } = ids();
    const id = uuid();
    const q = new URLSearchParams(window.location.search);
    send({
      t: "pv", id, vid, sid,
      path: pathname, title: document.title,
      ref: first.current ? document.referrer : undefined,
      us: q.get("utm_source") ?? q.get("ref") ?? undefined, um: q.get("utm_medium") ?? undefined, uc: q.get("utm_campaign") ?? undefined,
      screen: `${window.screen.width}x${window.screen.height}`, lang: navigator.language,
    });
    first.current = false;

    let secs = 0, sent = 0;
    const tick = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      secs += 1;
      if (secs - sent >= 15) { sent = secs; send({ t: "ping", id, s: secs }); ids(); }
    }, 1000);
    const flush = () => { if (secs > sent) { sent = secs; send({ t: "ping", id, s: secs }, true); } };
    const onVis = () => { if (document.visibilityState === "hidden") flush(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", flush);
    return () => {
      clearInterval(tick);
      flush();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", flush);
    };
  }, [pathname]);

  // actions
  useEffect(() => {
    const ev = (name: string, label?: string) => {
      if (off()) return;
      const { vid, sid } = ids();
      send({ t: "ev", vid, sid, path: window.location.pathname, name, label }, true);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("mailto:")) return ev("email_click", (a.textContent || "").trim().slice(0, 60) || "Email");
      if (/\.pdf($|\?)/i.test(href)) return ev("pdf_download", decodeURIComponent(href.split("/").pop() || href));
      try {
        const u = new URL(href, window.location.href);
        if (u.origin !== window.location.origin && /^https?:/.test(u.protocol)) ev("outbound", u.hostname.replace(/^www\./, "") + (u.pathname.length > 1 ? u.pathname : ""));
      } catch { /* ignore */ }
    };
    const played = new WeakSet<EventTarget>();
    const onPlay = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (!(v instanceof HTMLVideoElement) || !v.controls || played.has(v)) return; // only real plays, not hover previews
      played.add(v);
      ev("video_play", decodeURIComponent((v.currentSrc || v.src).split("/").pop() || "video"));
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("play", onPlay, true);
    return () => { document.removeEventListener("click", onClick, true); document.removeEventListener("play", onPlay, true); };
  }, []);

  return null;
}

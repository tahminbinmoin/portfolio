"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { rpc } from "@/content/analytics";
import { allProjects } from "@/content/work";
import { site } from "@/content/site";

/* ───────── types ───────── */
type Totals = { visitors: number; visits: number; pageviews: number; avg_visit_seconds: number; bounce_rate: number; views_per_visit: number };
type Point = { t: string; visitors: number; visits: number; pageviews: number };
type Stats = {
  totals: Totals; previous: Totals; series: Point[];
  pages: { path: string; views: number; visitors: number; avg_seconds: number }[];
  entries: { path: string; visits: number }[];
  sources: { name: string; visitors: number }[];
  countries: { code: string; visitors: number }[];
  cities: { name: string; code: string; visitors: number }[];
  devices: { name: string; visitors: number }[];
  browsers: { name: string; visitors: number }[];
  os: { name: string; visitors: number }[];
  events: { name: string; label: string | null; count: number; visitors: number }[];
  recent: { started: string; views: number; seconds: number; entry: string; pages: string[]; country: string | null; city: string | null; device: string | null; browser: string | null; os: string | null; source: string }[];
  live: number; live_pages: { path: string; visitors: number }[];
  first_seen: string | null;
};

const TOKEN = "m_admin_token";
const OFFSET = 6 * 3600 * 1000; // Asia/Dhaka is UTC+6 all year
const RANGES = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7 days" },
  { id: "30d", label: "30 days" },
  { id: "90d", label: "90 days" },
  { id: "12m", label: "12 months" },
] as const;
type RangeId = (typeof RANGES)[number]["id"];

function rangeOf(id: RangeId) {
  const now = Date.now();
  const local = new Date(now + OFFSET); // "Dhaka wall clock" in UTC fields
  const dayStart = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - OFFSET;
  const to = new Date(now + 60_000).toISOString();
  if (id === "today") return { from: new Date(dayStart).toISOString(), to, bucket: "hour" };
  if (id === "12m") return { from: new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() - 11, 1) - OFFSET).toISOString(), to, bucket: "month" };
  const days = id === "7d" ? 7 : id === "30d" ? 30 : 90;
  return { from: new Date(dayStart - (days - 1) * 86400_000).toISOString(), to, bucket: "day" };
}

/* ───────── formatting ───────── */
const nf = new Intl.NumberFormat("en");
const fmtN = (n: number) => nf.format(Math.round(n || 0));
function fmtDur(s: number) {
  s = Math.round(s || 0);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60), r = s % 60;
  if (m < 60) return r ? `${m}m ${r}s` : `${m}m`;
  return `${Math.floor(m / 60)}h ${m % 60}m`;
}
const regionNames = typeof Intl !== "undefined" && "DisplayNames" in Intl ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
const countryName = (c: string) => { if (!c || c === "??") return "Unknown"; try { return regionNames?.of(c) ?? c; } catch { return c; } };
const flag = (c: string) => (!c || c.length !== 2 || c === "??" ? "·" : String.fromCodePoint(...[...c.toUpperCase()].map((ch) => 0x1f1a5 + ch.charCodeAt(0))));
const titles = new Map(allProjects.map((p) => [`/work/${p.slug}`, p.title]));
const pageName = (p: string) => (p === "/" ? "Home" : titles.get(p) ?? p);
const EVENT_NAMES: Record<string, string> = { email_click: "Email clicks (Knock me)", pdf_download: "PDF downloads", outbound: "Outbound links", video_play: "Video plays" };

function bucketLabel(t: string, bucket: string, long = false) {
  const d = new Date(t + ":00Z"); // already Dhaka wall-clock
  if (bucket === "hour") return d.toLocaleString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC", ...(long ? { weekday: "short", day: "numeric", month: "short" } : {}) });
  if (bucket === "month") return d.toLocaleString("en-GB", { month: "short", ...(long ? { year: "numeric" } : {}), timeZone: "UTC" });
  return d.toLocaleString("en-GB", { day: "numeric", month: "short", ...(long ? { weekday: "short", year: "numeric" } : {}), timeZone: "UTC" });
}
function ago(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: site.timezone });
}

/* ───────── CSV download ───────── */
type Raw = Record<string, string | number | null>;
const dhaka = (iso: string) => new Date(new Date(iso).getTime() + OFFSET).toISOString().replace("T", " ").slice(0, 19);
const cell = (v: unknown) => {
  let t = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@]/.test(t)) t = "'" + t; // stop spreadsheet apps treating text as a formula
  return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};
async function downloadCsv(token: string, range: RangeId) {
  const r = rangeOf(range);
  const d = await rpc<{ pageviews: Raw[]; events: Raw[] }>("m_admin_export", { p_token: token, p_from: r.from, p_to: r.to });
  const head = ["type", "time_dhaka", "path", "page", "seconds_on_page", "source", "utm_source", "utm_medium", "utm_campaign", "country", "region", "city", "device", "browser", "os", "screen", "language", "action", "action_detail", "visitor_id", "visit_id"];
  const rows = [
    ...d.pageviews.map((p) => ({ k: String(p.created_at), v: ["page view", dhaka(String(p.created_at)), p.path, pageName(String(p.path)), p.seconds, p.referrer ?? "Direct", p.utm_source, p.utm_medium, p.utm_campaign, p.country, p.region, p.city, p.device, p.browser, p.os, p.screen, p.lang, "", "", p.visitor_id, p.session_id] })),
    ...d.events.map((e) => ({ k: String(e.created_at), v: ["action", dhaka(String(e.created_at)), e.path, pageName(String(e.path ?? "")), "", "", "", "", "", "", "", "", "", "", "", "", "", EVENT_NAMES[String(e.name)] ?? e.name, e.label, e.visitor_id, e.session_id] })),
  ].sort((a, b) => a.k.localeCompare(b.k));
  const csv = "\ufeff" + [head, ...rows.map((x) => x.v)].map((r) => r.map(cell).join(",")).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = `the-m-studio-analytics_${range}_${dhaka(new Date().toISOString()).slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  return rows.length;
}

/* ───────── page ───────── */
export default function Dashboard() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setToken(localStorage.getItem(TOKEN)); } catch { /* ignore */ }
    setReady(true);
  }, []);
  const signIn = (t: string) => {
    try { localStorage.setItem(TOKEN, t); localStorage.setItem("m_notrack", "1"); } catch { /* ignore */ }
    setToken(t);
  };
  const signOut = useCallback(async (callServer = true) => {
    const t = token;
    try { localStorage.removeItem(TOKEN); } catch { /* ignore */ }
    setToken(null);
    if (callServer && t) rpc("m_admin_logout", { p_token: t }).catch(() => {});
  }, [token]);

  if (!ready) return <div className="adm-shell" />;
  return token ? <Analytics token={token} onSignOut={signOut} /> : <Login onSignIn={signIn} />;
}

/* ───────── sign in / first-time setup ───────── */
const ERR: Record<string, string> = {
  wrong_password: "That password isn't right.",
  wrong_code: "That setup code isn't right.",
  too_many_attempts: "Too many wrong tries. Wait 15 minutes and try again.",
  password_too_short: "Use at least 10 characters.",
  already_set_up: "The password is already set. Sign in instead.",
};

function Login({ onSignIn }: { onSignIn: (t: string) => void }) {
  const [setup, setSetup] = useState<boolean | null>(null);
  const [code, setCode] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    rpc<{ setup_done: boolean }>("m_admin_status", {}).then((r) => setSetup(!r.setup_done)).catch(() => setErr("Can't reach the analytics database. Try again in a minute."));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    if (setup && pw !== pw2) return setErr("The two passwords don't match.");
    setBusy(true);
    try {
      const t = setup
        ? await rpc<string>("m_admin_setup", { p_code: code.trim(), p_password: pw })
        : await rpc<string>("m_admin_login", { p_password: pw });
      onSignIn(t);
    } catch (x) {
      const m = (x as Error).message;
      setErr(ERR[m] ?? "Something went wrong. Try again.");
      if (m === "already_set_up") setSetup(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-shell adm-login">
      <form className="login-card" onSubmit={submit}>
        <a href="/" className="login-brand">The M Studio</a>
        <h1>{setup ? "Set your admin password" : "Admin sign-in"}</h1>
        <p className="login-sub">
          {setup === null ? "Checking…" : setup ? "One-time setup. Enter the setup code you were given, then choose a password only you know." : "Only the site owner can open the analytics."}
        </p>
        {setup && (
          <label>Setup code<input value={code} onChange={(e) => setCode(e.target.value)} autoComplete="one-time-code" autoCapitalize="characters" spellCheck={false} required /></label>
        )}
        {setup !== null && (
          <label>{setup ? "New password" : "Password"}
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={setup ? "new-password" : "current-password"} minLength={setup ? 10 : undefined} required autoFocus={!setup} />
          </label>
        )}
        {setup && (
          <label>Confirm password<input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" minLength={10} required /></label>
        )}
        {err && <p className="login-err" role="alert">{err}</p>}
        <button className="btn" disabled={busy || setup === null}>{busy ? "One moment…" : setup ? "Save password and open analytics" : "Sign in"}</button>
      </form>
    </div>
  );
}

/* ───────── the analytics ───────── */
function Analytics({ token, onSignOut }: { token: string; onSignOut: (callServer?: boolean) => void }) {
  const [range, setRange] = useState<RangeId>("7d");
  const [stats, setStats] = useState<Stats | null>(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [metric, setMetric] = useState<"visitors" | "visits" | "pageviews">("visitors");
  const [notrack, setNotrack] = useState(true);
  const [pwOpen, setPwOpen] = useState(false);
  const [csvMsg, setCsvMsg] = useState("");
  const r = useMemo(() => rangeOf(range), [range]);
  const onCsv = async () => {
    setCsvMsg("Preparing…");
    try {
      const n = await downloadCsv(token, range);
      setCsvMsg(n ? `Downloaded ${fmtN(n)} rows` : "Nothing to download in this period yet");
    } catch (x) {
      if ((x as Error).message === "not_signed_in") return onSignOut(false);
      setCsvMsg("Download failed. Try again.");
    }
    setTimeout(() => setCsvMsg(""), 5000);
  };

  useEffect(() => { try { setNotrack(localStorage.getItem("m_notrack") === "1"); } catch { /* ignore */ } }, []);

  const load = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const fresh = rangeOf(range);
      const s = await rpc<Stats>("m_admin_stats", { p_token: token, p_from: fresh.from, p_to: fresh.to, p_tz: site.timezone, p_bucket: fresh.bucket });
      setStats(s);
      setErr("");
    } catch (x) {
      if ((x as Error).message === "not_signed_in") return onSignOut(false);
      setErr("Couldn't load the numbers. Retrying…");
    } finally {
      setLoading(false);
    }
  }, [range, token, onSignOut]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { const id = setInterval(() => load(true), 30_000); return () => clearInterval(id); }, [load]);

  const toggleTrack = () => {
    const v = !notrack;
    try { v ? localStorage.setItem("m_notrack", "1") : localStorage.removeItem("m_notrack"); } catch { /* ignore */ }
    setNotrack(v);
  };

  const t = stats?.totals, p = stats?.previous;
  const kpis: { label: string; value: string; now: number; before: number; lowerIsBetter?: boolean; hint: string }[] = t && p ? [
    { label: "Visitors", value: fmtN(t.visitors), now: t.visitors, before: p.visitors, hint: "Different people (one per browser)" },
    { label: "Visits", value: fmtN(t.visits), now: t.visits, before: p.visits, hint: "A visit ends after 30 minutes without activity" },
    { label: "Page views", value: fmtN(t.pageviews), now: t.pageviews, before: p.pageviews, hint: "Every page opened, including repeats" },
    { label: "Avg. time per visit", value: fmtDur(t.avg_visit_seconds), now: t.avg_visit_seconds, before: p.avg_visit_seconds, hint: "Time the tab was actually visible" },
    { label: "Bounce rate", value: `${t.bounce_rate}%`, now: t.bounce_rate, before: p.bounce_rate, lowerIsBetter: true, hint: "Visits that saw only one page" },
    { label: "Pages per visit", value: String(t.views_per_visit), now: t.views_per_visit, before: p.views_per_visit, hint: "Average pages opened in one visit" },
  ] : [];

  const evGroups = useMemo(() => {
    const g = new Map<string, { label: string | null; count: number }[]>();
    stats?.events.forEach((e) => { const a = g.get(e.name) ?? []; a.push({ label: e.label, count: e.count }); g.set(e.name, a); });
    return [...g.entries()];
  }, [stats]);

  return (
    <div className="adm-shell">
      <header className="adm-top">
        <div className="adm-top-l">
          <a href="/" className="brand">The M Studio</a>
          <span className="adm-tag">Analytics</span>
        </div>
        <div className="adm-top-r">
          <span className="live" title="People with the site open in the last 5 minutes"><i className={stats?.live ? "on" : ""} />{stats ? `${stats.live} on the site now` : "…"}</span>
          <button className="adm-link" onClick={() => setPwOpen(true)}>Change password</button>
          <button className="adm-link" onClick={() => onSignOut(true)}>Sign out</button>
        </div>
      </header>

      <main className="adm-main">
        <div className="adm-bar">
          <h1>{RANGES.find((x) => x.id === range)?.label === "Today" ? "Today" : `Last ${RANGES.find((x) => x.id === range)?.label}`}</h1>
          <div className="adm-bar-r">
          <button className="btn btn-line csv-btn" onClick={onCsv} title="Every page view and action in this period, as a spreadsheet file">{csvMsg || "Download CSV"}</button>
          <div className="seg" role="tablist" aria-label="Date range">
            {RANGES.map((x) => (
              <button key={x.id} role="tab" aria-selected={x.id === range} className={x.id === range ? "on" : ""} onClick={() => setRange(x.id)}>{x.label}</button>
            ))}
          </div>
          </div>
        </div>
        {err && <p className="adm-err">{err}</p>}

        <section className={`kpis ${loading ? "loading" : ""}`}>
          {(kpis.length ? kpis : Array.from({ length: 6 }, () => null)).map((k, i) => (
            <div key={i} className="kpi" title={k?.hint}>
              <span className="kpi-label">{k?.label ?? " "}</span>
              <span className="kpi-value">{k?.value ?? "—"}</span>
              {k && <Delta now={k.now} before={k.before} lowerIsBetter={k.lowerIsBetter} />}
            </div>
          ))}
        </section>

        <section className="panel chart-panel">
          <div className="panel-head">
            <div className="seg small" role="tablist" aria-label="Chart metric">
              {(["visitors", "visits", "pageviews"] as const).map((m) => (
                <button key={m} role="tab" aria-selected={m === metric} className={m === metric ? "on" : ""} onClick={() => setMetric(m)}>
                  {m === "pageviews" ? "Page views" : m[0].toUpperCase() + m.slice(1)}
                </button>
              ))}
            </div>
            <span className="panel-note">{r.bucket === "hour" ? "By hour" : r.bucket === "month" ? "By month" : "By day"} · Dhaka time</span>
          </div>
          {stats ? <Columns data={stats.series} metric={metric} bucket={r.bucket} /> : <div className="chart-empty" />}
        </section>

        <div className="panels">
          <Panel title="Pages" tabs={{
            "Top pages": (stats?.pages ?? []).map((x) => ({ key: x.path, name: pageName(x.path), sub: x.path !== "/" && titles.has(x.path) ? x.path : undefined, value: x.views, extra: `${fmtDur(x.avg_seconds)} avg` })),
            "Entry pages": (stats?.entries ?? []).map((x) => ({ key: x.path, name: pageName(x.path), value: x.visits })),
          }} valueLabel={{ "Top pages": "Views", "Entry pages": "Visits" }} />
          <Panel title="Sources" tabs={{ Sources: (stats?.sources ?? []).map((x) => ({ key: x.name, name: x.name, value: x.visitors })) }} valueLabel={{ Sources: "Visitors" }} />
          <Panel title="Locations" tabs={{
            Countries: (stats?.countries ?? []).map((x) => ({ key: x.code, name: `${flag(x.code)}  ${countryName(x.code)}`, value: x.visitors })),
            Cities: (stats?.cities ?? []).map((x) => ({ key: x.name + x.code, name: `${flag(x.code)}  ${x.name}`, value: x.visitors })),
          }} valueLabel={{ Countries: "Visitors", Cities: "Visitors" }} />
          <Panel title="Technology" tabs={{
            Devices: (stats?.devices ?? []).map((x) => ({ key: x.name, name: x.name, value: x.visitors })),
            Browsers: (stats?.browsers ?? []).map((x) => ({ key: x.name, name: x.name, value: x.visitors })),
            "Operating systems": (stats?.os ?? []).map((x) => ({ key: x.name, name: x.name, value: x.visitors })),
          }} valueLabel={{ Devices: "Visitors", Browsers: "Visitors", "Operating systems": "Visitors" }} />
        </div>

        <section className="panel">
          <div className="panel-head"><h2>Actions</h2><span className="panel-note">What visitors did on the pages</span></div>
          {evGroups.length === 0 ? <p className="empty">No clicks on email, PDFs, outside links or videos yet.</p> : (
            <div className="actions">
              {evGroups.map(([name, rows]) => (
                <div key={name} className="action">
                  <div className="action-h"><span>{EVENT_NAMES[name] ?? name}</span><b>{fmtN(rows.reduce((n, x) => n + x.count, 0))}</b></div>
                  <ul>{rows.slice(0, 6).map((x) => <li key={x.label ?? "-"}><span>{x.label ?? "—"}</span><span>{fmtN(x.count)}</span></li>)}</ul>
                </div>
              ))}
            </div>
          )}
        </section>

        {stats && stats.live > 0 && (
          <section className="panel">
            <div className="panel-head"><h2>Right now</h2><span className="panel-note">Open in the last 5 minutes</span></div>
            <ul className="rows">{stats.live_pages.map((x) => <li key={x.path} className="row"><span className="row-name">{pageName(x.path)}</span><span className="row-val">{x.visitors}</span></li>)}</ul>
          </section>
        )}

        <section className="panel">
          <div className="panel-head"><h2>Recent visits</h2><span className="panel-note">Latest 25 in this period</span></div>
          {!stats || stats.recent.length === 0 ? <p className="empty">No visits in this period yet.</p> : (
            <div className="table-wrap">
              <table className="recent">
                <thead><tr><th>When</th><th>From</th><th>Source</th><th>Device</th><th>Pages</th><th>Time</th></tr></thead>
                <tbody>
                  {stats.recent.map((v, i) => (
                    <tr key={i}>
                      <td className="nowrap">{ago(v.started)}</td>
                      <td>{flag(v.country ?? "")} {v.city ? `${v.city}, ` : ""}{countryName(v.country ?? "")}</td>
                      <td>{v.source}</td>
                      <td>{[v.device, v.browser, v.os].filter(Boolean).join(" · ")}</td>
                      <td className="pages-cell" title={v.pages.map(pageName).join(" → ")}>{v.views} · {v.pages.slice(0, 3).map(pageName).join(" → ")}{v.pages.length > 3 ? " …" : ""}</td>
                      <td className="nowrap">{fmtDur(v.seconds)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="adm-foot">
          <span>{stats?.first_seen ? `Counting since ${new Date(stats.first_seen).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: site.timezone })}` : "No visits recorded yet"} · refreshes every 30 seconds</span>
          <label className="check"><input type="checkbox" checked={notrack} onChange={toggleTrack} /> Don&apos;t count my own visits from this browser</label>
        </footer>
      </main>

      {pwOpen && <ChangePassword token={token} onClose={() => setPwOpen(false)} />}
    </div>
  );
}

function Delta({ now, before, lowerIsBetter }: { now: number; before: number; lowerIsBetter?: boolean }) {
  if (!before) return <span className="delta">{now ? "New" : "No data before"}</span>;
  const pct = ((now - before) / before) * 100;
  if (Math.abs(pct) < 0.5) return <span className="delta">Same as before</span>;
  const good = lowerIsBetter ? pct < 0 : pct > 0;
  return <span className={`delta ${good ? "up" : "down"}`}>{pct > 0 ? "↑" : "↓"} {Math.abs(pct).toFixed(0)}% <em>vs previous period</em></span>;
}

/* ───────── column chart ───────── */
function niceMax(v: number) {
  if (v <= 4) return 4;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

function Columns({ data, metric, bucket }: { data: Point[]; metric: "visitors" | "visits" | "pageviews"; bucket: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const [W, setW] = useState(1000);
  useEffect(() => {
    if (!box) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(box);
    return () => ro.disconnect();
  }, [box]);
  const H = W < 600 ? 220 : 260, L = 34, R = 4, T = 12, B = 28;
  const max = niceMax(Math.max(0, ...data.map((d) => d[metric])));
  const n = Math.max(1, data.length);
  const band = (W - L - R) / n;
  const bw = Math.min(24, band * 0.62);
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const ticks = [0, max / 4, max / 2, (3 * max) / 4, max];
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor((W - L) / 70))));
  const name = metric === "pageviews" ? "Page views" : metric[0].toUpperCase() + metric.slice(1);
  const total = data.reduce((s, d) => s + d[metric], 0);

  if (table) return (
    <div className="chart-table">
      <button className="adm-link" onClick={() => setTable(false)}>Show chart</button>
      <div className="table-wrap"><table className="recent"><thead><tr><th>{bucket === "hour" ? "Hour" : bucket === "month" ? "Month" : "Day"}</th><th>Visitors</th><th>Visits</th><th>Page views</th></tr></thead>
        <tbody>{data.map((d) => <tr key={d.t}><td>{bucketLabel(d.t, bucket, true)}</td><td>{d.visitors}</td><td>{d.visits}</td><td>{d.pageviews}</td></tr>)}</tbody></table></div>
    </div>
  );

  return (
    <div className="chart" ref={setBox}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`${name} ${bucket === "hour" ? "by hour" : bucket === "month" ? "by month" : "by day"}: ${total} in total`} onMouseLeave={() => setHover(null)}>
        {ticks.map((tv) => (
          <g key={tv}>
            <line x1={L} x2={W - R} y1={y(tv)} y2={y(tv)} className={tv === 0 ? "axis" : "grid"} />
            <text x={L - 8} y={y(tv) + 4} className="tick" textAnchor="end">{Number.isInteger(tv) ? tv : tv.toFixed(1)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const v = d[metric];
          const x = L + band * i + (band - bw) / 2;
          const h = Math.max(0, y(0) - y(v));
          const rr = Math.min(4, h, bw / 2);
          return (
            <g key={d.t}>
              {h > 0 && (
                <path className={`bar ${hover === i ? "hot" : ""}`}
                  d={`M${x},${y(0)} V${y(v) + rr} Q${x},${y(v)} ${x + rr},${y(v)} H${x + bw - rr} Q${x + bw},${y(v)} ${x + bw},${y(v) + rr} V${y(0)} Z`} />
              )}
              {i % every === 0 && <text x={x + bw / 2} y={H - 8} className="tick" textAnchor="middle">{bucketLabel(d.t, bucket)}</text>}
              <rect x={L + band * i} y={T} width={band} height={H - T - B} fill="transparent" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={-1} />
            </g>
          );
        })}
      </svg>
      {hover !== null && data[hover] && (
        <div className="tip" style={{ left: `${Math.min(W - 130, Math.max(130, L + band * hover + band / 2))}px` }}>
          <b>{bucketLabel(data[hover].t, bucket, true)}</b>
          <span>{data[hover].visitors} visitors · {data[hover].visits} visits · {data[hover].pageviews} page views</span>
        </div>
      )}
      <button className="adm-link chart-toggle" onClick={() => setTable(true)}>Show as table</button>
    </div>
  );
}

/* ───────── list panels ───────── */
type Row = { key: string; name: string; sub?: string; value: number; extra?: string };
function Panel({ title, tabs, valueLabel }: { title: string; tabs: Record<string, Row[]>; valueLabel: Record<string, string> }) {
  const names = Object.keys(tabs);
  const [tab, setTab] = useState(names[0]);
  const [all, setAll] = useState(false);
  const rows = tabs[tab] ?? [];
  const max = Math.max(1, ...rows.map((r) => r.value));
  const shown = all ? rows : rows.slice(0, 8);
  return (
    <section className="panel">
      <div className="panel-head">
        {names.length > 1 ? (
          <div className="seg small" role="tablist" aria-label={title}>
            {names.map((n) => <button key={n} role="tab" aria-selected={n === tab} className={n === tab ? "on" : ""} onClick={() => { setTab(n); setAll(false); }}>{n}</button>)}
          </div>
        ) : <h2>{title}</h2>}
        <span className="panel-note">{valueLabel[tab]}</span>
      </div>
      {rows.length === 0 ? <p className="empty">Nothing here yet.</p> : (
        <ul className="rows">
          {shown.map((r) => (
            <li key={r.key} className="row" title={r.sub ?? r.name}>
              <span className="row-fill" style={{ width: `${(r.value / max) * 100}%` }} />
              <span className="row-name">{r.name}{r.extra && <em>{r.extra}</em>}</span>
              <span className="row-val">{fmtN(r.value)}</span>
            </li>
          ))}
        </ul>
      )}
      {rows.length > 8 && <button className="adm-link more" onClick={() => setAll(!all)}>{all ? "Show less" : `Show all ${rows.length}`}</button>}
    </section>
  );
}

/* ───────── change password ───────── */
function ChangePassword({ token, onClose }: { token: string; onClose: () => void }) {
  const [oldPw, setOld] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pw !== pw2) return setMsg("The two new passwords don't match.");
    try {
      await rpc("m_admin_change_password", { p_token: token, p_old: oldPw, p_new: pw });
      setDone(true);
      setMsg("Password changed. Other signed-in browsers were signed out.");
    } catch (x) {
      setMsg(ERR[(x as Error).message] ?? "Something went wrong. Try again.");
    }
  };
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Change password" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <form className="login-card" onSubmit={submit}>
        <h1>Change password</h1>
        {!done && <>
          <label>Current password<input type="password" value={oldPw} onChange={(e) => setOld(e.target.value)} autoComplete="current-password" required autoFocus /></label>
          <label>New password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" minLength={10} required /></label>
          <label>Confirm new password<input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" minLength={10} required /></label>
        </>}
        {msg && <p className={done ? "login-ok" : "login-err"} role="status">{msg}</p>}
        <div className="modal-btns">
          {!done && <button className="btn">Save</button>}
          <button type="button" className="btn btn-line" onClick={onClose}>{done ? "Close" : "Cancel"}</button>
        </div>
      </form>
    </div>
  );
}

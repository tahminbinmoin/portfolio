"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";

const items = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

function useClock(tz: string) {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return t;
}

export default function Nav() {
  const time = useClock(site.timezone);
  const [p, setP] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-left">
          <Link href="/" className="brand">{site.shortName}<span>.</span></Link>
          <span className="clock" title={`Local time in ${site.location}`}>
            <span className="rec" /> DHK {time}
          </span>
        </div>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {items.map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</a>
          ))}
        </nav>
        <div className="nav-right">
          <a href="/#contact" className="btn-ember sm"><span className="dot" />Let&apos;s work</a>
          <button className="menu" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </div>
      <div className="progress" style={{ transform: `scaleX(${p})` }} />
    </header>
  );
}

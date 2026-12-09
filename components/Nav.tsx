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
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return t;
}

export default function Nav() {
  const time = useClock(site.timezone);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>The M Studio</Link>
        <nav className="nav-links">
          {items.map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</a>
          ))}
        </nav>
        <div className="nav-right">
          <span className="clock" title={`Local time in ${site.location}`}>Dhaka {time}</span>
          <a href="/#contact" className="nav-cta">Let&apos;s work <span aria-hidden>↗</span></a>
          <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </div>
    </header>
  );
}

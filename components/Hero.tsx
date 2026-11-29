import Image from "next/image";
import { site } from "@/content/site";
import { allProjects, slideSrc } from "@/content/work";
import Socials from "./Socials";

export default function Hero() {
  // orbit uses the first slide of every project; props use a few favourites
  const ring = allProjects.map((p) => ({ src: slideSrc(p.category.id, p, 1), alt: p.title }));
  const props = [
    { src: slideSrc("brand-design", allProjects[1], 5), cls: "prop p1" },
    { src: slideSrc("video-editing", allProjects[4], 1), cls: "prop p2" },
    { src: slideSrc("clothing-brand", allProjects[9], 1), cls: "prop p3" },
    { src: slideSrc("clothing-brand", allProjects[8], 1), cls: "prop p4" },
  ];
  const n = ring.length;
  return (
    <section className="hero" id="top">
      <div className="hero-frame">
        <div className="hero-glow" />
        <div className="hero-word" aria-hidden>{site.shortName}</div>

        <div className="orbit-wrap" aria-hidden>
          <div className="orbit">
            {ring.map((r, i) => (
              <div key={i} className="orbit-card" style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(var(--r))` }}>
                <Image src={r.src} alt="" width={160} height={200} sizes="160px" />
              </div>
            ))}
          </div>
        </div>

        <div className="core">
          <div className="core-mono">T</div>
          <div className="core-status"><span className="live" />{site.status}</div>
        </div>

        {props.map((p, i) => (
          <div key={i} className={p.cls} aria-hidden>
            <Image src={p.src} alt="" width={220} height={275} sizes="220px" priority={i < 2} />
          </div>
        ))}

        <div className="hero-left">
          <div className="roles">
            {site.roles.map((r, i) => (
              <div key={r} className="role">{i > 0 && <span className="amp">&amp;</span>}{r}</div>
            ))}
          </div>
          <p className="hero-line">{site.heroLine}</p>
          <ul className="hero-pills">
            {site.heroPills.map((p, i) => (
              <li key={p.label}><a href={p.href}><span className="idx">{String(i + 1).padStart(2, "0")}</span>{p.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="hero-right">
          <span className="vert">Follow</span>
          <Socials vertical />
        </div>

        <a href="#work" className="scroll-badge" aria-label="Scroll to work">
          <svg viewBox="0 0 100 100" className="ring-text">
            <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text><textPath href="#circ">SCROLL · EXPLORE · SCROLL · EXPLORE ·</textPath></text>
          </svg>
          <span className="arrow">↓</span>
        </a>
      </div>
    </section>
  );
}

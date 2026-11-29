import { site } from "@/content/site";
import { allProjects, slideSrc } from "@/content/work";
import Socials from "./Socials";
import Coverflow from "./Coverflow";

export default function Hero() {
  const items = allProjects.map((p) => ({
    src: slideSrc(p.category.id, p, 1),
    title: p.title,
    type: p.type,
    category: p.category.short,
    href: `/work/${p.slug}`,
  }));
  const h = site.hero;
  return (
    <section className="hero" id="top">
      <div className="hero-frame">
        <div className="rays" aria-hidden />
        <div className="hero-glow" aria-hidden />

        <div className="hero-copy">
          <h1 className="hero-title">
            {h.welcome} <span className="grad-text">{h.name}</span>
          </h1>
          <p className="hero-q">
            {h.questionBefore}<span className="hl">{h.highlight}</span>{h.questionAfter}
          </p>
          <p className="hero-sub">{h.line1}</p>
          <p className="hero-sub strong">{h.line2}</p>
          <div className="hero-cta">
            {site.email && (
              <a className="btn-ember lg knock" href={`mailto:${site.email}`}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" /></g></svg>
                Knock me
              </a>
            )}
            <a className="btn-ghost lg" href="#work">See the carousels</a>
          </div>
          {site.email && <a className="hero-mail" href={`mailto:${site.email}`}>{site.email}</a>}
        </div>

        <Coverflow items={items} />

        <div className="hero-right">
          <span className="vert">Follow</span>
          <Socials vertical exclude={["email", "website"]} />
        </div>
      </div>
    </section>
  );
}

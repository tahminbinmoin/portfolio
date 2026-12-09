import Link from "next/link";
import { site } from "@/content/site";
import { categories, countCategory, countNoun, allProjects, coverSrc } from "@/content/work";
import Reveal from "./Reveal";
import Btn from "./Btn";
import Parallax from "./Parallax";
import { QuoteIcon, ArrowUpRight, MailIcon } from "./Icons";

/* ── Quote / about ── */
export function About() {
  const a = site.about;
  const [before, after] = a.highlight.split(a.highlightAccent);
  const pic = allProjects.find((p) => p.slug === a.photoProject) ?? allProjects[0];
  return (
    <section className="quote" id="about">
      <Reveal delay={0.1} className="quote-icon"><QuoteIcon /></Reveal>
      <Reveal delay={0.2}>
        <p className="quote-text">{before}<span className="serif">{a.highlightAccent}</span>{after}</p>
      </Reveal>
      <Reveal delay={0.3} className="quote-author">{site.name}</Reveal>
      <Reveal delay={0.35} className="quote-intro"><p>{a.intro}</p></Reveal>
      <Reveal delay={0.4} className="logos">
        {a.experience.map((e) => (
          <div key={e.org} className="logo-item">
            <span className="logo-name">{e.org}</span>
            <span className="logo-role">{e.role} · {e.period}</span>
          </div>
        ))}
      </Reveal>
      <Reveal delay={0.5} className="quote-pic">
        <Parallax src={coverSrc(pic)} alt={pic.title} />
      </Reveal>
    </section>
  );
}

/* ── Category cards (laid out like the two pricing cards) ── */
export function Categories() {
  return (
    <section className="cats-sec" id="categories">
      <div className="cats-grid">
        {categories.map((c, i) => {
          const dark = i % 2 === 0;
          const n = countCategory(c);
          return (
            <Reveal key={c.id} delay={0.1 + i * 0.1} className={`cat-card ${dark ? "dark" : "light"}`}>
              <h3>{c.title}</h3>
              <p className="cat-card-desc">{c.blurb}</p>
              <div className="cat-card-num">
                <span>{n}</span>
                <small>{countNoun(c, n)[0].toUpperCase() + countNoun(c, n).slice(1)} across {c.subcategories.length} {(c.subLabel ?? "sub-categories").toLowerCase()}</small>
              </div>
              <div className="cat-card-btns">
                <Btn href={`#work-${c.id}`} variant={dark ? "light" : "tertiary"}>See the {c.title.toLowerCase()}</Btn>
                {dark && site.email && <Btn href={`mailto:${site.email}`} variant="ghost-dark">Ask me about it</Btn>}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ── FAQ ── */
export function Faq() {
  return (
    <section className="faq" id="faq">
      <Reveal delay={0.1}><h2 className="big-h">Quick <span className="serif">answers</span></h2></Reveal>
      <div className="faq-list">
        {site.faq.map((f, i) => (
          <Reveal key={f.q} delay={0.15 + i * 0.07}>
            <details open={i === 0}>
              <summary>{f.q}<span className="plus" aria-hidden /></summary>
              <p>{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Footer, copyright, floating nav ── */
export function Footer() {
  const social = [
    site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin },
    site.links.github && { label: "GitHub", href: site.links.github },
    site.links.instagram && { label: "Instagram", href: site.links.instagram },
  ].filter(Boolean) as { label: string; href: string }[];
  return (
    <>
      <footer className="footer">
        <div>{site.email && <Btn href={`mailto:${site.email}`}><MailIcon size={16} />Knock me</Btn>}</div>
        <div className="foot-right">
          <span className="foot-arrow"><ArrowUpRight /></span>
          <div className="foot-col">
            <Link href="/#work">Work</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#about">About</Link>
            <Link href="/#faq">FAQ</Link>
          </div>
          <div className="foot-col">
            {social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
            {site.email && <a href={`mailto:${site.email}`}>Email</a>}
          </div>
        </div>
      </footer>
      <div className="copyright">
        <span>© {new Date().getFullYear()} {site.shortName}</span>
        <span>Based in {site.location.split(",")[0]}</span>
      </div>
    </>
  );
}

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Quick links">
      <Link href="/" className="bn-mark serif" aria-label={`${site.shortName} home`}>M</Link>
      {site.email && <Btn href={`mailto:${site.email}`} className="sm">Knock me</Btn>}
    </nav>
  );
}

import Image from "next/image";
import { site } from "@/content/site";
import Socials from "./Socials";

export function Services() {
  return (
    <section className="services wrap" id="services">
      <div className="sec-head">
        <span className="sec-num">03</span><span className="sec-tag">Services</span>
        <h2 className="display">What I bring<br /><span className="ember">to your team</span></h2>
      </div>
      <div className="svc-grid">
        {site.services.map((s, i) => (
          <article key={s.title} className="svc">
            <div className="svc-top"><span className="svc-idx">{String(i + 1).padStart(2, "0")}</span><span className="svc-line" /></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </article>
        ))}
        <a href="#contact" className="svc svc-cta">
          <span className="svc-idx">+</span>
          <h3>Something else<br />in mind?</h3>
          <p>Tell me what your team needs. If I can&apos;t do it yet, I&apos;ll learn fast or point you to someone who can.</p>
          <span className="btn-ember sm"><span className="dot" />Let&apos;s talk</span>
        </a>
      </div>
    </section>
  );
}

export function About() {
  const a = site.about;
  return (
    <section className="about wrap" id="about">
      <div className="about-text">
        <div className="sec-head left">
          <span className="sec-num">04</span><span className="sec-tag">About</span>
        </div>
        <h2 className="display">About <span className="ember">me</span></h2>
        <p className="lead">{a.intro}</p>
        <div className="note">
          <span className="note-icon">✦</span>
          <p>{a.highlight}</p>
        </div>
        {a.tools.length > 0 && (
          <div className="tools"><span className="mono-label">Tools I use</span>{a.tools.map((t) => <span key={t} className="tool">{t}</span>)}</div>
        )}
      </div>
      <div className="about-side">
        {site.photo ? (
          <div className="photo"><Image src={site.photo} alt={site.name} fill sizes="400px" /></div>
        ) : null}
        <div className="timeline">
          <span className="mono-label">Experience</span>
          {a.experience.map((e) => (
            <div key={e.role + e.org} className="tl-item">
              <span className="tl-dot" />
              <div><div className="tl-role">{e.role}</div><div className="tl-org">{e.org} · {e.period}</div></div>
            </div>
          ))}
        </div>
        {a.sideProjects.length > 0 && (
          <div className="side">
            <span className="mono-label">Things I&apos;ve built</span>
            {a.sideProjects.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="side-item">
                <span className="side-name">{s.name}</span><span className="side-text">{s.text}</span><span className="side-arrow">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq wrap" id="faq">
      <div className="sec-head">
        <span className="sec-num">05</span><span className="sec-tag">FAQ</span>
        <h2 className="display">Questions?<br /><span className="ember">Quick answers.</span></h2>
      </div>
      <div className="faq-list">
        {site.faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary><span className="faq-idx">{String(i + 1).padStart(2, "0")}</span>{f.q}<span className="plus" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-glow" />
      <div className="wrap contact-inner">
        <div className="sec-tag center">Contact</div>
        <h2 className="mega"><span>Let&apos;s make</span><span className="ember-grad">it work.</span></h2>
        <p className="contact-sub">Hiring for design, video or content? I&apos;d love to hear what you&apos;re building.</p>
        <div className="contact-cta">
          {site.email ? (
            <a className="btn-ember lg" href={`mailto:${site.email}`}><span className="dot" />{site.email}</a>
          ) : site.links.linkedin ? (
            <a className="btn-ember lg" href={site.links.linkedin} target="_blank" rel="noreferrer"><span className="dot" />Message me on LinkedIn</a>
          ) : (
            <a className="btn-ember lg" href={site.links.github} target="_blank" rel="noreferrer"><span className="dot" />Find me on GitHub</a>
          )}
          <a className="btn-ghost lg" href="/#work">See the work again</a>
        </div>
        <div className="chips">
          {["Internship", "Freelance project", "Content for my brand", "Just saying hi"].map((c) => <span key={c}>{c}</span>)}
        </div>
        <Socials />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer wrap">
      <span className="brand">{site.shortName}<span>.</span></span>
      <span className="foot-mid">Design · Video · Content — made in {site.location.split(",")[0]}</span>
      <span className="foot-copy">© {new Date().getFullYear()} {site.name}</span>
    </footer>
  );
}

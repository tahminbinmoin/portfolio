import Image from "next/image";
import { site } from "@/content/site";

const socials = () => [
  site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin },
  site.links.github && { label: "GitHub", href: site.links.github },
  site.links.instagram && { label: "Instagram", href: site.links.instagram },
].filter(Boolean) as { label: string; href: string }[];

export function Services() {
  return (
    <section className="services wrap" id="services">
      <div className="sec-head">
        <h2>What I Bring<br />To Your Team</h2>
        <p>The work I can take off your plate, from the first sketch to the posted file.</p>
      </div>
      <ol className="svc-list">
        {site.services.map((s, i) => (
          <li key={s.title} className="svc">
            <span className="svc-idx">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="svc-tags">{s.tags.join(", ")}</span>
          </li>
        ))}
        <li className="svc svc-cta">
          <span className="svc-idx">+</span>
          <h3>Something Else In Mind?</h3>
          <p>Tell me what your team needs. If I can&apos;t do it yet, I&apos;ll learn fast or point you to someone who can.</p>
          <a className="link-arrow" href="#contact">Let&apos;s Talk <span aria-hidden>→</span></a>
        </li>
      </ol>
    </section>
  );
}

export function About() {
  const a = site.about;
  return (
    <section className="about wrap" id="about">
      <h2 className="about-h">About me</h2>
      <div className="about-body">
        <p className="about-lead">{a.intro}</p>
        <blockquote className="about-quote">{a.highlight}</blockquote>
        {site.photo ? (
          <div className="photo"><Image src={site.photo} alt={site.name} fill sizes="400px" /></div>
        ) : null}
        <div className="exp">
          <span className="label">Experience</span>
          {a.experience.map((e) => (
            <div key={e.role + e.org} className="exp-row">
              <span className="exp-role">{e.role}</span>
              <span className="exp-org">{e.org}</span>
              <span className="exp-year">{e.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="faq wrap" id="faq">
      <h2 className="faq-h">Questions?<br /><span className="dim">Quick answers.</span></h2>
      <div className="faq-list">
        {site.faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}<span className="plus" aria-hidden /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact wrap" id="contact">
      <h2 className="contact-h">Let&rsquo;s make it <em>work.</em></h2>
      <p className="contact-sub">Hiring for design, video or content? I&apos;d love to hear what you&apos;re building.</p>
      {site.email && (
        <div className="contact-mail">
          <span className="knock-label">Knock me</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      )}
      <div className="contact-links">
        {socials().map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>)}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer wrap">
      <span className="brand">The M Studio</span>
      <span>Based in {site.location.split(",")[0]}</span>
      <span>© {new Date().getFullYear()} {site.name}</span>
    </footer>
  );
}

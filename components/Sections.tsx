import { site } from "@/content/site";
import SecHead from "./SecHead";
import Stats from "./Stats";
import { serviceIcons, Plus, Chevron, Pin, ArrowUpRight, Briefcase, Sparkle, Help, Mail, User } from "./Icons";

const socials = () => [
  site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin },
  site.links.github && { label: "GitHub", href: site.links.github },
  site.links.instagram && { label: "Instagram", href: site.links.instagram },
].filter(Boolean) as { label: string; href: string }[];

/* ───────── About ───────── */
export function About() {
  const a = site.about;
  return (
    <section className="sec about" id="about">
      <div className="wrap about-grid">
        <div>
          <span className="tag tag-line"><i className="tag-rule" />About</span>
          <h2 className="h2 h2-xl">Who I <span className="h2-accent">am.</span></h2>
        </div>
        <div className="about-body">
          <p className="about-lead">{a.intro}</p>
          <p className="about-quote">{a.highlight}</p>
          <Stats />
          <div className="about-foot">
            <span><Pin /> {site.location}</span>
            {site.links.linkedin && <a href={site.links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={12} /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Services ───────── */
export function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <SecHead tag="My services" icon={<Sparkle size={12} />} title="What I bring" accent="to your team." stack
          text="The work I can take off your plate, from the first sketch to the posted file." />
        <div className="svc-grid">
          {site.services.map((s, i) => {
            const Ic = serviceIcons[i % serviceIcons.length];
            return (
              <article key={s.title} className="svc-card">
                <div className="svc-top"><span className="icon-box"><Ic /></span><span className="svc-no">#{String(i + 1).padStart(2, "0")}</span></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="svc-tags">{s.tags.join(" · ")}</div>
              </article>
            );
          })}
          <article className="svc-card svc-cta">
            <div className="svc-top"><span className="icon-box"><Plus /></span><span className="svc-no">#{String(site.services.length + 1).padStart(2, "0")}</span></div>
            <h3>Something else in mind?</h3>
            <p>Tell me what your team needs. If I can&apos;t do it yet, I&apos;ll learn fast or point you to someone who can.</p>
            <a className="pill-btn light sm" href="#contact">Let&apos;s talk <span className="pill-ic"><Chevron size={12} /></span></a>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ───────── Experience ───────── */
export function Experience() {
  const list = site.about.experience;
  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <SecHead tag="Experience" icon={<Briefcase size={12} />} title="Work" accent="history."
          text="Where I've worked, and what I did there." stat={String(list.length).padStart(2, "0")} statLabel={list.length === 1 ? "Role" : "Roles"} />
        <div className="exp-grid">
          {list.map((e, i) => (
            <article key={e.role + e.org} className="exp-card">
              <div className="exp-top"><span>{String(i + 1).padStart(2, "0")} <i className="dot" /></span><span className="exp-period">{e.period}</span></div>
              <h3>{e.org}</h3>
              <p>{e.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function Faq() {
  return (
    <section className="sec faq" id="faq">
      <div className="wrap faq-grid">
        <div>
          <span className="tag"><Help size={12} />FAQ</span>
          <h2 className="h2">Questions? <span className="h2-accent">Quick answers.</span></h2>
        </div>
        <div className="faq-list">
          {site.faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span className="faq-no">{String(i + 1).padStart(2, "0")}</span><span className="faq-q">{f.q}</span><span className="plus" aria-hidden /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact ───────── */
export function Contact() {
  return (
    <section className="sec contact" id="contact">
      <div className="wrap">
        <div className="contact-card">
          <span className="tag"><User size={12} />Contact</span>
          <h2 className="h2 contact-h">Let&rsquo;s make it <span className="h2-accent">work.</span></h2>
          <p className="contact-sub">Hiring for design, video or content? I&apos;d love to hear what you&apos;re building.</p>
          {site.email && (
            <div className="contact-mail">
              <span className="knock-label">Knock me</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          )}
          <div className="contact-links">
            {site.email && <a className="pill-btn light" href={`mailto:${site.email}`}>Send an email <span className="pill-ic"><Mail size={13} /></span></a>}
            {socials().map((s) => <a key={s.label} className="pill-btn dark" href={s.href} target="_blank" rel="noreferrer">{s.label} <span className="pill-ic"><ArrowUpRight size={12} /></span></a>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <span className="brand"><span className="brand-mark" aria-hidden>M</span>The M Studio</span>
        <span>Based in {site.location.split(",")[0]}</span>
        <span>© {new Date().getFullYear()} {site.name}</span>
      </div>
    </footer>
  );
}

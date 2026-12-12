import { site } from "@/content/site";
import { allProjects, slideSrc } from "@/content/work";
import Orbit from "./Orbit";

const FEATURED_EDITS = [
  "edit-zero-to-150k",
  "edit-stripe-pitch-deck",
  "edit-mrbeast-timeline",
  "edit-goggins-savages",
  "edit-boomer-businesses",
  "edit-3-ways-editor",
];

export default function Hero() {
  // The spinning showcase mixes video edits with carousels, one of each in turn.
  const toItem = (p: (typeof allProjects)[number]) => ({
    src: p.video ? p.video.poster : slideSrc(p, 1),
    title: p.title,
    type: p.type,
    category: p.sub.short,
    href: `/work/${p.slug}`,
  });
  const edits = FEATURED_EDITS.map((s) => allProjects.find((p) => p.slug === s)).filter(Boolean).map((p) => toItem(p!));
  const carouselList = allProjects.filter((p) => p.category.id === "carousels");
  const carousels = carouselList.filter((p) => carouselList.filter((q) => q.sub.id === p.sub.id).indexOf(p) < 2).map(toItem);
  const items = carousels.flatMap((c, i) => (edits[i] ? [edits[i], c] : [c]));
  const h = site.hero;
  const follow = [
    site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin },
    site.links.github && { label: "GitHub", href: site.links.github },
    site.links.instagram && { label: "Instagram", href: site.links.instagram },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-meta">
          <span className="hero-follow">
            Follow
            {follow.map((f) => <a key={f.label} href={f.href} target="_blank" rel="noreferrer">{f.label} ↗</a>)}
          </span>
        </div>

        <h1 className="hero-title">{h.welcome}<br />{h.name}</h1>

        <div className="hero-grid">
          <p className="hero-q">
            {h.questionBefore}
            <span className="scribble">
              <em>{h.highlight}</em>
              <svg viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden>
                <path d="M3 15c34-7 71-10 107-9 30 1 57 3 87 1M18 19c40-4 92-5 150-2" />
              </svg>
            </span>
            {h.questionAfter}
          </p>
          <div className="hero-side">
            <p>{h.line1}</p>
            <p className="dim">{h.line2}</p>
            <div className="hero-cta">
              {site.email && <a className="btn" href={`mailto:${site.email}`}>Knock me</a>}
              <a className="link-arrow" href="#work">See the work <span aria-hidden>↓</span></a>
            </div>
          </div>
        </div>
      </div>

      <Orbit items={items} />
    </section>
  );
}

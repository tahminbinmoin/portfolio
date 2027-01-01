import { site } from "@/content/site";
import { allProjects, slideSrc } from "@/content/work";
import Orbit from "./Orbit";
import IdBadge from "./IdBadge";
import Typewriter from "./Typewriter";
import { Chevron, Mail } from "./Icons";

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
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="tag"><i className="dot live" />{h.welcome}</span>
          <h1 className="hero-title"><Typewriter text={h.name} /></h1>
          <p className="hero-q">
            {h.questionBefore}<em>{h.highlight}</em>{h.questionAfter}
          </p>
          <p className="hero-lead">{h.line1}</p>
          <p className="hero-sub">{h.line2}</p>
          <div className="hero-cta">
            <a className="pill-btn light" href="#work">See the work <span className="pill-ic"><Chevron size={12} /></span></a>
            {site.email && <a className="pill-btn dark" href={`mailto:${site.email}`}>Knock me <span className="pill-ic"><Mail size={13} /></span></a>}
          </div>
          {follow.length > 0 && (
            <div className="hero-follow">
              <span>Follow</span>
              {follow.map((f) => <a key={f.label} href={f.href} target="_blank" rel="noreferrer">{f.label} ↗</a>)}
            </div>
          )}
        </div>
        <IdBadge />
      </div>

      <div className="showcase">
        <Orbit items={items} />
      </div>
    </section>
  );
}

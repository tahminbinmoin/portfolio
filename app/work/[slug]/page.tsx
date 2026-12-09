import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, BottomNav } from "@/components/Sections";
import { site } from "@/content/site";
import { allProjects, slideSrc } from "@/content/work";
import Viewer from "@/components/Viewer";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = allProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: [slideSrc(p, 1)] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = allProjects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = allProjects[idx];
  const next = allProjects[(idx + 1) % allProjects.length];
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const slides = Array.from({ length: p.slides }, (_, i) => slideSrc(p, i + 1));

  return (
    <>
      <header className="mini-head">
        <Link href="/" className="serif mini-logo">{site.shortName}</Link>
        <Link href="/#work" className="back">← All work</Link>
      </header>
      <main className="project">
        <div className="proj-head">
          <div>
            <div className="eyebrow">{p.category.title} · {p.sub.title} · {p.type}</div>
            <h1 className="proj-title serif">{p.title}</h1>
            <p className="lead">{p.summary}</p>
            {p.stack && (
              <div className="tags proj-stack">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
            )}
            {p.notes && (
              <ul className="proj-notes">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            )}
            <div className="proj-actions">
              {p.link && <a className="btn btn-primary" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a>}
              {p.links?.map((l, k) => (
                <a key={l.href} className={`btn ${k === 0 ? "btn-primary" : "btn-secondary"}`} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
              ))}
              {p.sub.pdf && <a className="btn btn-secondary" href={p.sub.pdf} target="_blank" rel="noreferrer">Download the full {p.sub.title.toLowerCase()} PDF ↗</a>}
            </div>
          </div>
          <div className="proj-meta">
            <div><span className="mono-label">Slides</span><b>{p.slides}</b></div>
            <div><span className="mono-label">Format</span><b>{(p.ratio ?? "4 / 5").replace(" / ", ":")}</b></div>
            <div><span className="mono-label">Category</span><b>{p.category.title}</b></div>
            <div><span className="mono-label">{p.category.subLabelSingular ?? "Sub-category"}</span><b>{p.sub.short}</b></div>
          </div>
        </div>

        <Viewer slides={slides} title={p.title} ratio={p.ratio ?? "4 / 5"} />

        <div className="all-slides">
          {slides.map((s, i) => (
            <div key={s} className="slide-tile" style={{ aspectRatio: p.ratio ?? "4 / 5" }}>
              <Image src={s} alt={`${p.title} — slide ${i + 1}`} fill sizes="(max-width: 700px) 50vw, 25vw" />
              <span className="slide-n">{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>

        <div className="pn">
          <Link href={`/work/${prev.slug}`} className="pn-item"><span className="mono-label">← Previous</span><b>{prev.title}</b></Link>
          <Link href={`/work/${next.slug}`} className="pn-item right"><span className="mono-label">Next →</span><b>{next.title}</b></Link>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}

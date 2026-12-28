import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { allProjects, slideSrc, coverSrc } from "@/content/work";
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
    openGraph: { title: p.title, description: p.summary, images: [coverSrc(p)] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = allProjects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = allProjects[idx];
  const next = allProjects[(idx + 1) % allProjects.length];
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const slides = p.video ? [] : Array.from({ length: p.slides }, (_, i) => slideSrc(p, i + 1));

  return (
    <>
      <Nav />
      <main className="project wrap">
        <Link href="/#work" className="link-arrow back"><span aria-hidden>←</span> All work</Link>
        <div className="proj-head">
          <div>
            <div className="label">{p.category.title} · {p.sub.title} · {p.type}</div>
            <h1 className="proj-title">{p.title}</h1>
            <p className="lead">{p.summary}</p>
            {p.stack && (
              <div className="tags proj-stack">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
            )}
            {p.notes && (
              <ul className="proj-notes">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            )}
            <div className="proj-actions">
              {p.link && <a className="btn" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a>}
              {p.links?.map((l, k) => (
                <a key={l.href} className={k === 0 ? "btn" : "btn btn-line"} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
              ))}
              {p.demo && <a className="btn btn-line" href="#demo">Watch the demo ({p.demo.length}) ↓</a>}
              {p.sub.pdf && <a className="btn btn-line" href={p.sub.pdf} target="_blank" rel="noreferrer">Download the full {p.sub.title.toLowerCase()} PDF ↗</a>}
            </div>
          </div>
          <div className="proj-meta">
            {p.video ? (
              <div><span className="label">Length</span><b>{p.video.length}</b></div>
            ) : (
              <div><span className="label">Slides</span><b>{p.slides}</b></div>
            )}
            <div><span className="label">Format</span><b>{(p.video ? "9 / 16" : p.ratio ?? "4 / 5").replace(" / ", ":")}</b></div>
            <div><span className="label">Category</span><b>{p.category.title}</b></div>
            <div><span className="label">{p.category.subLabelSingular ?? "Sub-category"}</span><b>{p.sub.short}</b></div>
          </div>
        </div>

        {p.demo && (
          <div className="demo-player" id="demo">
            <video src={p.demo.src} poster={p.demo.poster} controls playsInline preload="metadata" aria-label={`${p.title}: demo video`} />
            <span className="label">Demo · {p.demo.length}</span>
          </div>
        )}

        {p.video ? (
          <div className="vplayer">
            <video src={p.video.src} poster={p.video.poster} controls playsInline preload="metadata" aria-label={p.title} />
          </div>
        ) : (
          <>
            <Viewer slides={slides} title={p.title} ratio={p.ratio ?? "4 / 5"} />

            <div className="all-slides">
              {slides.map((s, i) => (
                <div key={s} className="slide-tile" style={{ aspectRatio: p.ratio ?? "4 / 5" }}>
                  <Image src={s} alt={`${p.title} — slide ${i + 1}`} fill sizes="(max-width: 700px) 50vw, 25vw" />
                  <span className="slide-n">{String(i + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="pn">
          <Link href={`/work/${prev.slug}`} className="pn-item"><span className="label">← Previous</span><b>{prev.title}</b></Link>
          <Link href={`/work/${next.slug}`} className="pn-item right"><span className="label">Next →</span><b>{next.title}</b></Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

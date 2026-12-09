import Image from "next/image";
import Link from "next/link";
import { allProjects, coverSrc } from "@/content/work";

/* Endless strip of project covers. The list is rendered twice and the track
   slides by -50%, so the loop is seamless. Hover pauses it so a cover can be clicked. */
export default function Marquee() {
  const items = allProjects.map((p) => ({ src: coverSrc(p), title: p.title, href: `/work/${p.slug}` }));
  const loop = [...items, ...items];
  return (
    <section className="marquee" aria-label="Project covers">
      <div className="marquee-track" style={{ ["--n" as string]: items.length }}>
        {loop.map((it, i) => (
          <Link key={i} href={it.href} className="mq-item" aria-hidden={i >= items.length} tabIndex={i >= items.length ? -1 : 0} title={it.title}>
            <Image src={it.src} alt={i < items.length ? it.title : ""} width={400} height={500} sizes="(max-width: 768px) 224px, 400px" />
          </Link>
        ))}
      </div>
    </section>
  );
}

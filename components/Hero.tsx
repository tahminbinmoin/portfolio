import { site } from "@/content/site";
import Reveal from "./Reveal";
import Btn from "./Btn";
import { MailIcon } from "./Icons";

export default function Hero() {
  const h = site.hero;
  return (
    <section className="v-hero" id="top">
      <Reveal delay={0.1} className="v-logo serif">{site.shortName}</Reveal>
      <Reveal delay={0.2} className="v-tag">{h.tagline}</Reveal>
      <Reveal delay={0.3}>
        <h1 className="v-h">
          {h.headingLine1}<br />
          <span className="serif">{h.headingAccent1}</span>{h.headingJoin}<span className="serif">{h.headingAccent2}</span>
        </h1>
      </Reveal>
      <Reveal delay={0.4} className="v-desc">
        <p>{h.line1}</p>
        <p>{h.line2}</p>
        <p>{h.line3}</p>
      </Reveal>
      <Reveal delay={0.5} className="v-btns">
        {site.email && <Btn href={`mailto:${site.email}`}><MailIcon size={16} />Knock me</Btn>}
        <Btn href="#work" variant="secondary">See the work</Btn>
      </Reveal>
    </section>
  );
}

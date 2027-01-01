import type { ReactNode } from "react";

/* Section opener: a small tag, a big two-part heading (the second part light and
   slanted), an optional line of text and an optional big number on the right. */
export default function SecHead({ tag, icon, title, accent, text, stat, statLabel, line = false, stack = false }: {
  tag: string; icon?: ReactNode; title: ReactNode; accent: ReactNode; text?: ReactNode; stat?: string; statLabel?: string; line?: boolean; stack?: boolean;
}) {
  return (
    <div className="sh">
      <div className="sh-left">
        <span className={`tag ${line ? "tag-line" : ""}`}>{line ? <i className="tag-rule" /> : icon}{tag}</span>
        <h2 className="h2">{title}{stack ? <br /> : " "}<span className="h2-accent">{accent}</span></h2>
      </div>
      {(text || stat) && (
        <div className="sh-right">
          {text && <p className="sh-text">{text}</p>}
          {stat && (
            <div className="sh-stat">
              <b>{stat}</b>
              <span>{statLabel}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import type { ReactElement } from "react";
import { site } from "@/content/site";

const icons: Record<string, ReactElement> = {
  linkedin: <path d="M4 9h3v11H4zM5.5 4a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10 9h2.9v1.6h.04c.4-.76 1.38-1.6 2.86-1.6 3.06 0 3.6 2 3.6 4.6V20h-3v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.86V20H10z" fill="currentColor" />,
  instagram: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".8" fill="currentColor" /></g>,
  github: <path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.65-.2.65-.46v-1.7c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.4-1.06-1.4-.86-.6.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.77.79.08-.62.33-1.03.6-1.27-2.1-.24-4.32-1.06-4.32-4.7 0-1.04.37-1.9.98-2.56-.1-.24-.42-1.2.1-2.52 0 0 .8-.26 2.6.97a9 9 0 0 1 4.75 0c1.8-1.23 2.6-.97 2.6-.97.52 1.32.2 2.28.1 2.52.6.67.98 1.52.98 2.56 0 3.65-2.23 4.46-4.35 4.7.34.3.65.88.65 1.78v2.63c0 .26.17.57.66.47A9.5 9.5 0 0 0 12 2.5z" />,
  website: <g fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" /></g>,
  email: <g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" /></g>,
};

export function socialList() {
  const list: { key: string; href: string; label: string }[] = [];
  if (site.email) list.push({ key: "email", href: `mailto:${site.email}`, label: "Email" });
  for (const [k, v] of Object.entries(site.links)) if (v) list.push({ key: k, href: v, label: k[0].toUpperCase() + k.slice(1) });
  return list;
}

export default function Socials({ vertical = false, exclude = [] }: { vertical?: boolean; exclude?: string[] }) {
  return (
    <div className={`socials ${vertical ? "v" : ""}`}>
      {socialList().filter((s) => !exclude.includes(s.key)).map((s) => (
        <a key={s.key} href={s.href} target={s.key === "email" ? undefined : "_blank"} rel="noreferrer" aria-label={s.label} title={s.label}>
          <svg viewBox="0 0 24 24" width="18" height="18">{icons[s.key]}</svg>
        </a>
      ))}
    </div>
  );
}

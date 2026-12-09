import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "tertiary" | "light" | "ghost-dark";

export default function Btn({ href, variant = "primary", children, external = false, className = "" }: { href: string; variant?: Variant; children: ReactNode; external?: boolean; className?: string }) {
  return (
    <a href={href} className={`btn btn-${variant} ${className}`} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

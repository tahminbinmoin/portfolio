// Small line icons (Lucide-style, 24px grid)
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
type I = { size?: number };
const svg = (size: number, children: React.ReactNode) => <svg width={size} height={size} viewBox="0 0 24 24" {...P} aria-hidden>{children}</svg>;

export const Palette = ({ size = 20 }: I) => svg(size, <><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2v-.5a2 2 0 0 1 2-2h1.5a4.5 4.5 0 0 0 4.5-4.5C22 7 17.5 2 12 2Z" /></>);
export const Film = ({ size = 20 }: I) => svg(size, <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5" /></>);
export const Megaphone = ({ size = 20 }: I) => svg(size, <><path d="m3 11 18-5v12L3 14v-3Z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>);
export const Bag = ({ size = 20 }: I) => svg(size, <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" /></>);
export const Search = ({ size = 20 }: I) => svg(size, <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>);
export const Plus = ({ size = 20 }: I) => svg(size, <path d="M12 5v14M5 12h14" />);
export const ArrowUpRight = ({ size = 14 }: I) => svg(size, <path d="M7 17 17 7M7 7h10v10" />);
export const Chevron = ({ size = 14 }: I) => svg(size, <path d="m9 18 6-6-6-6" />);
export const Mail = ({ size = 14 }: I) => svg(size, <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>);
export const Pin = ({ size = 14 }: I) => svg(size, <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>);
export const Briefcase = ({ size = 14 }: I) => svg(size, <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></>);
export const Sparkle = ({ size = 14 }: I) => svg(size, <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />);
export const Help = ({ size = 14 }: I) => svg(size, <><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" /></>);
export const Layers = ({ size = 14 }: I) => svg(size, <><path d="m12 2 10 5-10 5L2 7l10-5Z" /><path d="m2 17 10 5 10-5M2 12l10 5 10-5" /></>);
export const User = ({ size = 14 }: I) => svg(size, <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);

export const serviceIcons = [Palette, Film, Megaphone, Bag, Search];

// ─────────────────────────────────────────────────────────────
//  WORK — every category, sub-category and project on the site
//  comes from this file.
//
//  Structure:   Category  →  Sub-category  →  Projects
//               e.g. Carousels → Brand design → "5 logo mistakes…"
//
//  To add a new project:
//    1. Put its images in
//         /public/work/<category-id>/<subcategory-id>/<project-slug>/
//       named 01.webp, 02.webp, 03.webp ... (or .jpg / .png — set `ext`)
//    2. Add an entry to that sub-category's `projects` list below.
//
//  To add a new sub-category (e.g. a new industry under Carousels):
//    copy one sub-category block inside `subcategories` and give it a new `id`.
//
//  To add a new category (e.g. "Video edits", "Logos", "Web projects"):
//    copy the whole Carousels block, give it a new `id`, `title` and
//    `blurb`, and fill in its own sub-categories.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;              // used in the URL: /work/<slug> — must be unique across the site
  title: string;
  type: string;              // e.g. "LinkedIn carousel", "Post graphics", "Case study"
  summary: string;           // one or two sentences
  slides: number;            // how many images are in the folder
  ext?: "webp" | "jpg" | "png";
  ratio?: string;            // image aspect ratio, default "4 / 5"
  notes?: string[];          // optional bullet points shown on the project page
  link?: { label: string; href: string }; // optional external link (live post, video, site)
};

export type Subcategory = {
  id: string;
  title: string;
  short: string;             // short label for the tabs
  blurb: string;
  pdf?: string;              // optional downloadable PDF in /public/pdf
  projects: Project[];
};

export type Category = {
  id: string;
  title: string;
  blurb: string;
  subLabel?: string;         // what the sub-categories are called, e.g. "Industries"
  subLabelSingular?: string; // e.g. "Industry" (shown on project pages)
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  {
    id: "carousels",
    title: "Carousels",
    blurb: "LinkedIn and Instagram carousels, designed and written for different industries.",
    subLabel: "Industries",
    subLabelSingular: "Industry",
    subcategories: [
      {
        id: "brand-design",
        title: "Brand Design",
        short: "Brand Design",
        blurb: "Bold, educational carousels and a full concept identity: the kind of content design studios post to win clients.",
        pdf: "/pdf/Tahmin_Bin_Moin_Design_Portfolio.pdf",
        projects: [
          {
            slug: "logo-mistakes",
            title: "5 logo mistakes that make brands look cheap",
            type: "LinkedIn carousel",
            summary: "An educational carousel with a visual proof for every point, from the 20px test to the one-colour test.",
            slides: 7,
            notes: ["Hook slide with a struck-out example", "One mistake per slide, each with its own visual", "Closing slide asks readers to comment"],
          },
          {
            slug: "cha-bari-identity",
            title: "Cha Bari: identity for a Dhaka tea house",
            type: "Concept identity · case study",
            summary: "From a roadside sign to a brand: the brief, sketches, grid construction, palette, type and real-world applications.",
            slides: 7,
            notes: ["\"Bari\" means home in Bangla, so the mark puts a roof over a cup", "Built on circles and one roof angle", "Shown on a cup, a takeaway bag and a shop sign"],
          },
          {
            slug: "client-speak",
            title: "Client speak, translated",
            type: "LinkedIn carousel",
            summary: "A relatable, shareable carousel about design feedback: what clients say, what they mean and how to fix it.",
            slides: 5,
          },
          {
            slug: "design-post-graphics",
            title: "Design post graphics",
            type: "Single-image posts",
            summary: "A quote card, a font-pairing cheat sheet and the 60-30-10 colour rule.",
            slides: 3,
          },
        ],
      },
      {
        id: "video-editing",
        title: "Video Editing",
        short: "Video Editing",
        blurb: "Cinematic, editor-led content: hooks, timelines and workflows explained with real editing UI.",
        pdf: "/pdf/Tahmin_Bin_Moin_Video_Editing_Portfolio.pdf",
        projects: [
          {
            slug: "first-3-seconds",
            title: "You have 3 seconds",
            type: "LinkedIn carousel",
            summary: "Five hook edits that stop the scroll, each shown on a timeline or phone frame.",
            slides: 7,
            notes: ["Cut the intro, open with a question, punch in at 0:01", "J-cuts and flash-forwards explained visually"],
          },
          {
            slug: "high-retention-edit",
            title: "Anatomy of a high-retention edit",
            type: "LinkedIn carousel",
            summary: "A six-layer timeline that highlights one layer per slide: A-roll, B-roll, captions, SFX, music and finish.",
            slides: 7,
          },
          {
            slug: "raw-to-reel-workflow",
            title: "2 hours of footage to a 60-second reel",
            type: "LinkedIn carousel",
            summary: "A four-step workflow: organise, cut, polish, grade and export.",
            slides: 6,
          },
          {
            slug: "editing-cheat-sheets",
            title: "Editing cheat sheets",
            type: "Single-image posts",
            summary: "A before/after colour grade, 12 Premiere Pro shortcuts and export settings by platform.",
            slides: 3,
          },
        ],
      },
      {
        id: "clothing-brand",
        title: "Clothing Brand",
        short: "Clothing Brand",
        blurb: "Campaigns for TAANA, a concept Dhaka label with two lines: bespoke tailoring and varsity streetwear.",
        pdf: "/pdf/Tahmin_Bin_Moin_Clothing_Brand_Portfolio.pdf",
        projects: [
          {
            slug: "taana-atelier-bespoke",
            title: "TAANA Atelier: the making of a bespoke tuxedo",
            type: "Instagram / LinkedIn carousel",
            summary: "A luxury story in six slides: cloth, cut, hand embroidery and three fittings.",
            slides: 6,
          },
          {
            slug: "taana-club-varsity",
            title: "TAANA Club: Varsity collection 01",
            type: "Drop campaign carousel",
            summary: "A product drop with details, the line-up, colourways and a ticket-style drop date.",
            slides: 6,
          },
          {
            slug: "taana-fit-guide",
            title: "The fit guide",
            type: "Educational carousel",
            summary: "How to measure yourself for a bespoke fit, with an illustrated measurement figure.",
            slides: 5,
          },
          {
            slug: "taana-campaign-graphics",
            title: "Campaign graphics",
            type: "Single-image posts",
            summary: "A festive collection teaser, a 48-hour countdown and a size guide.",
            slides: 3,
          },
        ],
      },
    ],
  },
];

// helpers
export type ProjectRef = Project & { category: Category; sub: Subcategory };
export const allProjects: ProjectRef[] = categories.flatMap((c) =>
  c.subcategories.flatMap((sc) => sc.projects.map((p) => ({ ...p, category: c, sub: sc })))
);
export const slideSrc = (p: ProjectRef, n: number) =>
  `/work/${p.category.id}/${p.sub.id}/${p.slug}/${String(n).padStart(2, "0")}.${p.ext ?? "webp"}`;
export const coverSrc = (p: ProjectRef) => slideSrc(p, 1);
export const countSlides = (projects: Project[]) => projects.reduce((n, p) => n + p.slides, 0);
export const countCategory = (c: Category) => c.subcategories.reduce((n, sc) => n + countSlides(sc.projects), 0);
export const totalPieces = categories.reduce((n, c) => n + countCategory(c), 0);

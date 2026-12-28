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

import { videoEdits } from "./edits";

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
  links?: { label: string; href: string }[]; // optional extra links, e.g. GitHub + live site
  stack?: string[];          // optional tools / tech used, shown as tags on the project page
  video?: { src: string; poster: string; length: string }; // for video edits: mp4 + poster in /public/video
  demo?: { src: string; poster: string; length: string };  // optional landscape demo video shown above the slides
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
  countBy?: "slides" | "projects"; // what the numbers on the tabs count (default: slides)
  subcategories: Subcategory[];
};

export const categories: Category[] = [
  videoEdits,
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
  {
    id: "vibe-coded-projects",
    title: "Vibe Coded Projects",
    blurb: "Apps I've designed and built with Claude, from the first idea to a finished, published product.",
    subLabel: "Types",
    subLabelSingular: "Type",
    countBy: "projects",
    subcategories: [
      {
        id: "web-apps",
        title: "Web Apps",
        short: "Web Apps",
        blurb: "Apps that run in the browser, live on Vercel.",
        projects: [
          {
            slug: "steady",
            title: "Steady: habit & monthly goal tracker",
            type: "Web app",
            summary:
              "Set a few goals for the month, tick each one off once a day, and watch your consistency in weekly, monthly and yearly charts. Past days can't be edited, so your streak is always honest.",
            slides: 3,
            notes: [
              "Dashboard, habits, calendar, analytics and a GitHub-style yearly heatmap",
              "The database decides what \"today\" is from your timezone, so nobody can tick tomorrow or fix yesterday",
              "Light and dark themes, and layouts for phone, tablet and desktop",
            ],
            stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Vercel"],
            links: [
              { label: "Open the app", href: "https://steady-eight-swart.vercel.app" },
              { label: "Code on GitHub", href: "https://github.com/tahminbinmoin/steady" },
            ],
          },
          {
            slug: "editflow",
            title: "Editflow: AI short-form video editor",
            type: "Web app",
            summary:
              "Upload a talking-head, podcast or product clip and Editflow turns it into a vertical 9:16 reel. It cuts word by word, removes silences, fillers and stutters, and uses AI to pick the strongest hook and add B-roll and motion graphics.",
            slides: 3,
            notes: [
              "Clean cut at word level, with captions rebuilt from the kept words",
              "Two AI passes (a story editor, then a senior-editor review) shape the reel",
              "ChatGPT or Claude adds B-roll and 18 animated motion graphics",
              "Renders the MP4 in the browser, so footage never passes through a server",
            ],
            stack: ["React", "Vite", "Supabase", "ffmpeg.wasm", "OpenAI", "Claude"],
            links: [
              { label: "Open the app", href: "https://editflow-brown.vercel.app" },
              { label: "Code on GitHub", href: "https://github.com/tahminbinmoin/editflow" },
            ],
          },
        ],
      },
      {
        id: "desktop-apps",
        title: "Desktop Apps",
        short: "Desktop Apps",
        blurb: "Apps you download and run on your computer.",
        projects: [
          {
            slug: "berth",
            title: "Berth: a Mac-style dock for Windows 11",
            type: "Desktop app · Windows 11",
            summary:
              "A Mac-style dock, menu bar and Dynamic Island for Windows 11. It can take over from the taskbar completely, with a Control Center for everything the taskbar did, and you can undo it all by quitting the app. Sold on SupportKori.",
            slides: 3,
            notes: [
              "Dock: magnification, dots under running apps and live previews of every window. Drag icons off to remove them, drop files on the Recycle Bin to delete them",
              "Menu bar: app menus, Quick Settings and the clock. It hides until you point at the top of the screen",
              "Dynamic Island: what's playing with artwork and controls, including scrubbing and hold-to-seek, plus volume, charging, low-battery and app alerts",
              "Remove the Windows taskbar: click the clock for a Control Center with Start, Search, Task view, Widgets, Quick Settings, notifications, tray apps, a calendar, volume and power",
              "Genie animations: windows minimize into the dock and spring back out, smooth at your screen's refresh rate",
              "Steps aside for full screen: the menu bar, island and dock hide during videos, games and presentations",
              "Make it yours: icon size, theme, opacity and position change instantly, with one-click setup and undo",
              "No admin rights, no changes to Windows system files, no account, ads or tracking, and one-click updates",
            ],
            stack: ["Rust", "Win32", "Windows 11"],
            demo: { src: "/video/berth-demo.mp4", poster: "/video/berth-demo.webp", length: "1:20" },
            links: [
              { label: "Get it on SupportKori", href: "https://www.supportkori.com/tahmin/extras/berth-mac-style-dock-menu-bar-for-windows-11-ilzb" },
            ],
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
export const coverSrc = (p: ProjectRef) => p.video?.poster ?? slideSrc(p, 1);
export const countSlides = (projects: Project[]) => projects.reduce((n, p) => n + p.slides, 0);
export const countSub = (c: Category, sc: Subcategory) => (c.countBy === "projects" ? sc.projects.length : countSlides(sc.projects));
export const countCategory = (c: Category) => c.subcategories.reduce((n, sc) => n + countSub(c, sc), 0);
export const countNoun = (c: Category, n: number) => (c.countBy === "projects" ? (n === 1 ? "project" : "projects") : "pieces");
export const totalPieces = categories.reduce((n, c) => n + countCategory(c), 0);

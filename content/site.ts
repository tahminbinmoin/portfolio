// ─────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to change text, links and stats.
//  Anything set to an empty string ("") is hidden automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Tahmin Bin Moin",
  shortName: "The M Studio",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  url: "https://tahminbinmoin.vercel.app",

  // Shown in the browser tab and Google results
  title: "The M Studio — Tahmin Bin Moin",
  description:
    "Short-form video editing, design and content work by Tahmin Bin Moin. Hook-first edits with motion graphics, carousels, brand identities and campaigns for teams that want to stand out.",

  // Hero (the opening lines at the top of the page)
  hero: {
    welcome: "Welcome to",
    name: "The M Studio",
    questionBefore: "Is your content getting ",
    highlight: "watched",
    questionAfter: ", or skipped?",
    line1: "I turn raw footage into short-form edits people watch to the end, and ideas into carousels they actually swipe through.",
    line2: "Hook-first shorts with motion graphics, captions, music and sound design, plus carousels, brand stories and launch campaigns.",
  },
  status: "Open to internships & freelance",

  // Optional: put a photo in /public (e.g. /me.jpg) and set it here to show it in About
  photo: "/me.webp",

  // Contact — fill these in; empty ones are hidden
  email: "tbmoin6500@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/tahmin-bin-moin-464a51213/",
    instagram: "",
    github: "https://github.com/tahminbinmoin",
    website: "https://tahminbinmoin.github.io",
  },

  stats: [
    { value: 130, suffix: "+", label: "Pieces in this portfolio" },
    { value: 58, suffix: "", label: "Short-form video edits" },
    { value: 8, suffix: "", label: "Industries covered" },
    { value: 3, suffix: " yrs", label: "Social media & e-commerce" },
  ],

  services: [
    {
      title: "Brand & Graphic Design",
      text: "Logos, identities, social graphics and carousels that look like one brand everywhere.",
      tags: ["Logos", "Carousels", "Brand Systems"],
    },
    {
      title: "Video Editing",
      text: "Hook-first Shorts, Reels and TikToks cut from raw talking-head footage, with motion graphics, captions, music, sound design and a clean finish.",
      tags: ["Shorts & Reels", "Motion Graphics", "Sound Design", "Colour"],
    },
    {
      title: "Social Media & Content",
      text: "Content calendars, LinkedIn posts and captions written for the people you want to reach.",
      tags: ["LinkedIn", "Instagram", "Copy"],
    },
    {
      title: "E-Commerce & Operations",
      text: "Product listings, order flow and the everyday work that keeps an online shop running.",
      tags: ["Listings", "Orders", "Customer Care"],
    },
    {
      title: "Research & Outreach",
      text: "Finding the right people, organisations and opportunities, then writing the first message.",
      tags: ["Lead Research", "Outreach", "Tracking"],
    },
  ],

  about: {
    heading: "About me",
    intro:
      "I'm a BBA student at BRAC University in Dhaka who likes making things people actually look at. I edit short-form videos and design carousels for business, startup, finance, trading, creator and mindset content. Before that I ran social media and operations for an online shop, taught students, and built my own apps on the side.",
    highlight:
      "I care about the boring parts too: the brief, the deadline and whether the work did its job.",
    experience: [
      { role: "E-Commerce Operations & Social Media Executive", org: "The Heisenberg's Online Shop", period: "2020 – 2023" },
      { role: "Teaching Assistant", org: "Vertical Horizon", period: "2022 – 2024" },
    ],
  },

  faq: [
    {
      q: "What kind of work do you take on?",
      a: "Short-form video editing (Shorts, Reels and TikToks with motion graphics, captions and sound design), design (carousels, logos, social graphics), and content or operations support for small teams.",
    },
    {
      q: "What do you need from me to edit a video?",
      a: "Your raw footage and a line on who it's for. I pick the strongest moments, cut a hook-first short and add motion graphics, captions, music and sound design. You see it before anything is posted.",
    },
    {
      q: "Are you open to internships?",
      a: "Yes. I'm open to internships, part-time roles and freelance projects, remote or in Dhaka.",
    },
    {
      q: "How do you usually start a project?",
      a: "With the brief: who it's for, what it should do and how we'll know it worked. Then a first direction early, so feedback comes before the polish.",
    },
    {
      q: "Can I see the files behind these samples?",
      a: "Yes. Every video edit plays in full on its project page, each carousel set is downloadable as a PDF, and I'm happy to walk you through how I made them.",
    },
  ],
};

export type Site = typeof site;

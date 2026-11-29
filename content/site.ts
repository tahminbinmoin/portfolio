// ─────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to change text, links and stats.
//  Anything set to an empty string ("") is hidden automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Tahmin Bin Moin",
  shortName: "TAHMIN",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  url: "https://tahminbinmoin.vercel.app",

  // Shown in the browser tab and Google results
  title: "Tahmin Bin Moin — Portfolio",
  description:
    "Design, video editing and content work by Tahmin Bin Moin. Carousels, brand identities, edits and campaigns for teams that want to stand out.",

  // Hero (the opening lines at the top of the page)
  hero: {
    welcome: "Welcome to",
    name: "Tahmin's Studio",
    questionBefore: "Are your posts getting ",
    highlight: "SWIPED",
    questionAfter: ", or skipped?",
    line1: "I turn ideas, products and brands into LinkedIn and Instagram carousels people actually swipe through.",
    line2: "Educational carousels, brand stories and launch campaigns: designed, written and ready to post.",
  },
  status: "Open to internships & freelance",

  // Optional: put a photo in /public (e.g. /me.jpg) and set it here to show it in About
  photo: "",

  // Contact — fill these in; empty ones are hidden
  email: "tbmoin6500@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/tahmin-bin-moin-464a51213/",
    instagram: "",
    github: "https://github.com/tahminbinmoin",
    website: "https://tahminbinmoin.github.io",
  },

  stats: [
    { value: 65, suffix: "+", label: "Pieces in this portfolio" },
    { value: 3, suffix: "", label: "Industries covered" },
    { value: 3, suffix: " yrs", label: "Social media & e-commerce" },
  ],

  services: [
    {
      title: "Brand & graphic design",
      text: "Logos, identities, social graphics and carousels that look like one brand everywhere.",
      tags: ["Logos", "Carousels", "Brand systems"],
    },
    {
      title: "Video editing",
      text: "Hook-first short-form and YouTube edits with captions, B-roll, sound design and grading.",
      tags: ["Reels & Shorts", "YouTube", "Colour"],
    },
    {
      title: "Social media & content",
      text: "Content calendars, LinkedIn posts and captions written for the people you want to reach.",
      tags: ["LinkedIn", "Instagram", "Copy"],
    },
    {
      title: "E-commerce & operations",
      text: "Product listings, order flow and the everyday work that keeps an online shop running.",
      tags: ["Listings", "Orders", "Customer care"],
    },
    {
      title: "Research & outreach",
      text: "Finding the right people, organisations and opportunities, then writing the first message.",
      tags: ["Lead research", "Outreach", "Tracking"],
    },
  ],

  about: {
    heading: "About me",
    intro:
      "I'm a BBA student at BRAC University in Dhaka who likes making things people actually look at. I've run social media and operations for an online shop, taught students, and built my own apps on the side.",
    highlight:
      "I care about the boring parts too: the brief, the deadline and whether the work did its job.",
    experience: [
      { role: "E-Commerce Operations & Social Media Executive", org: "The Heisenberg's Online Shop", period: "2020 – 2023" },
      { role: "Teaching Assistant", org: "Vertical Horizon", period: "2022 – 2024" },
      { role: "BBA student", org: "BRAC University", period: "2023 – present" },
    ],
    tools: ["Premiere Pro", "After Effects"],
    sideProjects: [
      { name: "Steady", text: "Habit & goal tracker web app", href: "https://github.com/tahminbinmoin/steady" },
      { name: "Berth", text: "Mac-style dock for Windows 11", href: "https://github.com/tahminbinmoin/berth" },
      { name: "EditFlow", text: "Story-first short-form video editor", href: "https://github.com/tahminbinmoin/editflow" },
    ],
  },

  faq: [
    {
      q: "What kind of work do you take on?",
      a: "Design (carousels, logos, social graphics), video editing for short-form and YouTube, and content or operations support for small teams.",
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
      a: "Yes. Each set is downloadable as a PDF on its project page, and I'm happy to walk you through how I made them.",
    },
  ],
};

export type Site = typeof site;

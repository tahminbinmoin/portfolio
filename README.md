# Tahmin Bin Moin — Portfolio

Personal portfolio built with Next.js. Live on Vercel.

## Adding new work (no coding needed)

All content lives in two files:

| File | What it controls |
|---|---|
| `content/work.ts` | Categories, projects and their slides |
| `content/site.ts` | Name, intro, stats, services, about, FAQ, contact links |

### Add a project to an existing category

1. Export your slides as images and name them `01.webp`, `02.webp`, `03.webp` …
   (JPG or PNG also work — set `ext: "jpg"` or `ext: "png"` on the project).
2. Put them in a new folder: `public/work/<category-id>/<project-slug>/`
   e.g. `public/work/brand-design/my-new-logo/`
3. Open `content/work.ts` and add an entry to that category's `projects` list:

```ts
{
  slug: "my-new-logo",
  title: "A new logo for …",
  type: "Logo design",
  summary: "One or two sentences about the project.",
  slides: 5,
  // optional:
  // ratio: "16 / 9",            // for landscape images
  // notes: ["Point one", "Point two"],
  // link: { label: "Watch on YouTube", href: "https://…" },
},
```

The project gets its own page at `/work/my-new-logo` automatically, and it
shows up on the home page, in the hero orbit and in next/previous links.

### Add a new category (e.g. "HR & operations", "Web projects", "Video reels")

Copy one category block in `content/work.ts`, give it a new `id`, `title`,
`short` and `blurb`, and add its projects. A new tab appears in the Work section.

### Change text, links or stats

Edit `content/site.ts`. Fill in `email` and `links.linkedin` / `links.instagram`
to show them; anything left as `""` is hidden. To show your photo in About,
add it to `public/` (e.g. `public/me.jpg`) and set `photo: "/me.jpg"`.

## Running locally

```bash
npm install
npm run dev
```

Every push to the `main` branch on GitHub redeploys the site on Vercel.

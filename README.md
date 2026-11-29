# Tahmin Bin Moin — Portfolio

Personal portfolio built with Next.js. Live on Vercel.

## Adding new work (no coding needed)

All content lives in two files:

| File | What it controls |
|---|---|
| `content/work.ts` | Categories, sub-categories, projects and their slides |
| `content/site.ts` | Name, opening lines, stats, services, about, FAQ, contact links |

Work is organised in three levels:

```
Category        →  Sub-category    →  Projects
Carousels       →  Brand Design    →  5 logo mistakes…, Cha Bari…, …
                →  Video Editing   →  …
                →  Clothing Brand  →  …
```

Images live in a matching folder: `public/work/<category-id>/<subcategory-id>/<project-slug>/`

### Add a project

1. Export your slides as images named `01.webp`, `02.webp`, `03.webp` …
   (JPG or PNG also work — set `ext: "jpg"` or `ext: "png"` on the project).
2. Put them in, for example, `public/work/carousels/brand-design/my-new-carousel/`
3. In `content/work.ts`, add an entry to that sub-category's `projects` list:

```ts
{
  slug: "my-new-carousel",          // must be unique across the whole site
  title: "A new carousel about …",
  type: "LinkedIn carousel",
  summary: "One or two sentences about the project.",
  slides: 7,
  // optional:
  // ratio: "16 / 9",               // for landscape images
  // notes: ["Point one", "Point two"],
  // link: { label: "See the post", href: "https://…" },
},
```

The project gets its own page at `/work/my-new-carousel` automatically and
shows up in the Work section, in the swipeable designs at the top, and in the
next/previous links.

### Add a sub-category (e.g. a new industry under Carousels)

Copy one block inside `subcategories`, give it a new `id`, `title`, `short`
and `blurb`, and create its image folder `public/work/carousels/<new-id>/`.

### Add a category (e.g. "Video edits", "Logos", "Web projects")

Copy the whole Carousels block, change its `id`, `title`, `blurb` and
`subLabel` (what its sub-categories are called, e.g. "Clients" or "Styles"),
and give it its own sub-categories. A new category button appears in the
Work section, and images go in `public/work/<new-category-id>/…`.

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

# Hozaifa Fazari — Interactive Case-Study Portfolio

A single-file site (`index.html` with embedded CSS + JS) plus an `assets/` folder.
No build step, no dependencies, no framework.

```
hozaifa-portfolio/
├── index.html          ← everything: markup, styles, scripts, project data
├── assets/
│   ├── img/            ← 52 images
│   └── video/          ← 3 hover loops, MP4 + WebM
└── README.md
```

## Deploy

**Netlify** — drag the whole `hozaifa-portfolio` folder onto <https://app.netlify.com/drop>. Live in seconds.

**GitHub Pages** — push the folder contents to a repo, then Settings → Pages → deploy from `main` / root.

**Any host** — upload the folder over FTP. It's static files; it works anywhere.

Test locally with `python3 -m http.server 8000` and open <http://localhost:8000>.
(Opening `index.html` directly with `file://` works too, but a local server matches production more closely.)

## Editing your projects

Projects live in the `SECTIONS` array inside `index.html` — search for `const SECTIONS`.
Each **category** defines one frame geometry that every card inside it uses:

```js
{
  id:"ads",                       // becomes the #cat-ads anchor
  short:"Commercial",             // label in the sticky nav
  name:"Commercial &amp; Ads",    // heading on the section
  cols:4,                         // grid columns
  ar:"9/16",                      // the default aspect ratio for cards here
  blurb:"…",
  items:[ /* projects */ ]
}
```

A project inside `items`:

```js
{
  title:"Laiben EV Home Charger",
  client:"TechLink AE",
  year:"2025",
  role:"Concept · AI Production · Edit",
  img:"techlink-laiben.jpg",       // file in assets/img/
  drive:D("1THl4g1..."),           // Google Drive file ID → lightbox player
  stage:"v9x16",                   // v9x16 | v16x9 | img
  flag:{t:"AI Pipeline",c:"ai"},   // corner badge. c: "ai" | "hov" | ""
  loop:"parachute-ba.mp4",         // optional — plays on hover
  hoverImg:"wpu-badge-mockup.jpg", // optional — cross-fades on hover
  gallery:["shemoa-cards.jpg"],    // optional — extra images in the case study
  tools:["Premiere Pro","After Effects"],
  b:{ context:"…", challenge:"…", strategy:"…", impact:"…" }
}
```

### Breaking the grid on purpose
A card can override its category's geometry with two optional fields:

```js
{ …, span:2, ar:"16/9" }   // spans 2 columns and uses its own ratio
```

This is how "Editorial Retouching & Colour Grading" holds two 4:5 portraits side by side
with a full-width 16:9 landscape beneath — mixed orientations, nothing cropped. Use it
sparingly; the default of one shared ratio per category is what keeps the page calm.

To add a project: drop the image in `assets/img/`, copy an existing block into the right
category, edit the fields. Section numbering, the sticky nav, the project counts and the
prev/next modal navigation all update themselves.

To add a whole category: copy a `SECTIONS` block and give it a new `id`, `short`, `cols` and `ar`.

Wrap a phrase in `<b>…</b>` inside any beat to highlight it.

### Keeping thumbnails clean
Every card in a category shares one frame size, and images fill it with `object-fit: cover`.
If you ever add an image whose shape is wildly different from its category (more than half of
it would be cropped away), the page detects that on load and switches that one frame to
`object-fit: contain` on black instead of butchering the crop. Nothing to configure.

**Important:** the source images shipped here have been trimmed. The originals carried a thin
white bar (~21px) on the right of every portrait and the bottom of every landscape, which is
what threw the old grid off. If you re-export artwork from Behance or Drive, check for that
bar before dropping it in.

### Google Drive links
Files must be shared as **"Anyone with the link — Viewer"** or the embedded player will show
a permission error. Paste only the file ID into `D("…")`, not the whole URL.

## Notes

- **Fonts** load from Google Fonts (Big Shoulders Display, Manrope, JetBrains Mono, Cairo).
  They need an internet connection; a condensed fallback stack is in place if they fail.
- **Hover loops** ship as MP4 (H.264) and WebM (VP9). The script picks whichever the
  visitor's browser can decode. Source videos were 7.5 MB each and are now ~110 KB.
- **Image weight** — photographic PNGs were converted to progressive JPEG; the image
  folder is 7.2 MB rather than 17.7 MB. Keep new artwork under ~400 KB per file.
- **Accessibility** — every card is a real `<button>` with an aria-label, all images have
  alt text, the lightbox closes on `Esc` and navigates with `←` `→`, and
  `prefers-reduced-motion` disables animation and the film grain.
- **The timecode rail** on the left is scroll-driven. Each diamond is a section jump link.
  Below 900px it collapses to a progress bar at the top of the screen.
- **The sticky category nav** highlights whichever section you're currently in as you scroll.

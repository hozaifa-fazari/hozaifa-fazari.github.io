# Hozaifa Fazari — Portfolio

Eleven static pages plus an `assets/` folder. No build step, no dependencies, no
framework, no CDN beyond the Google Fonts link.

```
hozaifa-portfolio/
├── index.html              ← Home: hero, numbers, six cases, clients, system, CTA
├── work/
│   ├── index.html          ← the full 42-project grid + lightbox
│   ├── hand-by-hand/       ← the six case studies, one folder each
│   ├── techlink/
│   ├── aljdamy/
│   ├── sanousi/
│   ├── v1rl/
│   └── ahmed-sabri/
├── systems/index.html      ← the production system
├── about/index.html
├── contact/index.html      ← the sentence form + Calendly
├── 404.html
├── site.css                ← every token and component, shared by all pages
├── site.js                 ← shared behaviour: rail, reveal, nav, video
├── work.js                 ← grid render + lightbox (only /work needs it)
├── projects.js             ← the 42-project database
├── sitemap.xml · robots.txt
└── assets/
    ├── img/                ← 66 images
    └── video/              ← 3 hover loops + 2 process videos, MP4 + WebM
```

Folder-per-page gives clean URLs (`/work/v1rl/`) with no server config. Every
internal path is relative, so the site works both at a domain root and from a
subpath like `/Portfolio` without changes.

## Deploy

**GitHub Pages** — push the folder contents to a repo, then Settings → Pages →
deploy from `main` / root.

**Netlify** — drag the folder onto <https://app.netlify.com/drop>.

Test locally with `python -m http.server 8000`. Use a local server rather than
opening `index.html` over `file://` — the pages load `site.css` and `site.js` as
separate files and some browsers block that on `file://`.

## The three design rules the CSS enforces

These are not preferences. They are the fix for a specific defect, and breaking
them undoes the rebuild.

**1. One accent per screen.** `--marigold` is interaction, everywhere on the
site. `--scope` teal is *measurement* and appears only on `/systems` and inside
numbers blocks. It used to also colour the timecode rail, the section labels,
the Drive links and the hover badge — four places competing with the amber on the
same surface. That is what made the old page feel busy.

**2. One easing curve.** `--ease: cubic-bezier(.16,1,.3,1)`. There is no second
curve anywhere.

**3. One duration ladder.** `200ms` hover, `500ms` element-in, `700ms`
section-in, `1000ms` hero, `60ms` stagger — exposed as `--t-hover`, `--t-el`,
`--t-sec`, `--t-hero`. Nothing sits outside it except three ambient infinite
loops (film grain, marquee, the REC blink), which are not entrance motion.

Also: **nothing animates a layout property.** Skill bars, the rail fill and the
nav underline all animate `transform`, never `width` or `height`. Only `opacity`
and `transform` move.

## Editing your projects

Projects live in the `SECTIONS` array in **`projects.js`**. Each **category**
defines one frame geometry that every card inside it uses:

```js
{
  id:"ads",                       // becomes the #cat-ads anchor
  short:"Commercial",             // label in the sticky nav
  name:"Commercial &amp; Ads",    // heading on the section
  cols:4,                         // grid columns
  ar:"9/16",                      // default aspect ratio for cards here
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
  ai:true,                         // produced through the AI pipeline. RENDERS NOTHING.
  flag:{t:"Restored",c:""},        // corner badge. c: "hov" | ""
  loop:"parachute-ba.mp4",         // optional — plays on hover
  hoverImg:"wpu-badge-mockup.jpg", // optional — cross-fades on hover
  gallery:["shemoa-cards.jpg"],    // optional — extra images in the case study
  tools:["Premiere Pro","After Effects"],
  b:{ context:"…", challenge:"…", strategy:"…", impact:"…" }
}
```

`b.strategy` renders under the label **"The decision"**, and `b.challenge` under
**"The constraint"** — the data keys kept their old names, the labels follow the
case-study template.

### `ai:true` — read this before changing it

**There is no AI badge on the grid, and there must not be one.** The primary
audience for this site is humanitarian and institutional buyers whose stated
fear is that the work will look machine-made. A badge on a thumbnail triggers
that fear before they have read a word.

`ai:true` renders nothing at all. It marks which projects went through the
pipeline so the disclosure can be written where it belongs: inside the
**THE DECISION** block of the case study, after the human decision has argued
for itself. See `work/techlink/` for the pattern.

### Breaking the grid on purpose

```js
{ …, span:2, ar:"16/9" }   // spans 2 columns and uses its own ratio
```

Use sparingly; one shared ratio per category is what keeps the page calm.

### Keeping thumbnails clean

Every card in a category shares one frame size and fills it with
`object-fit: cover`. If an image's shape is wildly different from its category
(more than half would be cropped away), the page detects that on load and
switches that one frame to `object-fit: contain` on black. Nothing to configure.

**Important:** the source images here have been trimmed. The originals carried a
thin white bar (~21px) on the right of every portrait and the bottom of every
landscape. If you re-export from Behance or Drive, check for that bar first.

### Google Drive links

Files must be shared as **"Anyone with the link — Viewer"** or the embedded
player shows a permission error. Paste only the file ID into `D("…")`.
Re-check these once per update cycle — the permission gets revoked silently.

## Deferred to a later version

Three finished sections are written, styled and verified, but held back until
the material or the permission exists. Each one is real markup inside an HTML
comment with a `RESERVED` header explaining what unblocks it. **Publishing any
of them means deleting two comment markers — nothing else.**

| What | Where | Needs |
|---|---|---|
| Reel section | `index.html`, section 02 | `assets/video/reel-2026.mp4` + `.webm` + `.jpg` |
| Sanousi quote | `index.html` s.07 and `work/sanousi/` | his written permission. Ships verbatim, typos intact — do not correct them |
| Caritas quote | `work/hand-by-hand/` | written confirmation from the Alexandria sector manager |

Do not "tidy these up" by deleting them. They are the next version's content.

## Booking — read before editing Calendly

The site's booking link is **`calendly.com/hozaifafazari2/20-minute-call`**.

That event has its **own** availability schedule — Africa/Cairo, Sunday to
Thursday, 10:00–19:00 — not the account's default "Working hours" schedule.
Editing "Working hours" in the Calendly UI will therefore **not** change what
visitors to this site can book. To change the site's bookable hours, edit the
availability on the 20-minute event itself.

The default schedule still has Thursday off and Saturday on, which is inverted
for an Egyptian week. That only affects the older 30-minute event.

## Notes

- **Fonts** load from Google Fonts (Big Shoulders Display, Manrope, JetBrains
  Mono, Cairo) with `preconnect` and `display=swap`. Cairo carries the Arabic
  project titles; a condensed fallback stack is in place if the fonts fail.
- **Hero rule** — the three hero lines share **one** font size,
  `clamp(40px, 6vw, 92px)` at `line-height: 1.0`. The hierarchy is font-weight
  only: `300 / 600 / 300`. Never vary the size between the lines; that single
  rule is what produces the "clean".
- **Giant numerals** use `line-height: 0.7`. That is what makes them read carved
  rather than typed.
- **Hover loops** ship as MP4 (H.264) and WebM (VP9); the script picks whichever
  the browser can decode. Sources were 7.5 MB each and are now ~110 KB.
- **Process videos** use the same pipeline: 11.7 MB → 786 KB and 175 MB →
  11.9 MB. Both are `preload="none"` behind a poster, so the page costs a 76 KB
  image until someone presses play.
- **Image weight** — keep new artwork under ~400 KB per file, progressive JPEG
  for anything photographic.
- **Accessibility** — every grid card is a real `<button>` with an aria-label,
  all images have alt text, the lightbox closes on `Esc`, navigates with `←` `→`,
  cycles focus inside itself and returns focus to the card that opened it, and
  `prefers-reduced-motion` disables animation and the film grain.
- **The honeypot** on the contact form is named `website2`. It is off-screen,
  `opacity: 0`, `tabindex="-1"` and inside an `aria-hidden` wrapper, so neither a
  sighted visitor nor a screen reader ever meets it. When it is filled the
  submission is dropped and a success state is shown, so the bot learns nothing.
- **The timecode rail** on `/work` is scroll-driven; each diamond is a section
  jump. Below 900px it collapses to a progress bar at the top.

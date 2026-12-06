# Andrea Bellini — Portfolio (draft)

Static site, no build step. Open `index.html` in a browser or deploy the folder as-is (GitHub Pages, Netlify, any host).

## Structure
- `index.html` — Home: hero (positioning), demo reel (Vimeo, plays on click), Selected work, More work, About, Contact. Each project opens as a full page, linkable as `#project-id` (e.g. `#elf`).
- `config.js` — **all content**: `SiteConfig` (texts, links, software, credits) and `PortfolioProjects` (order, featured/hidden, role, software, studio, concept, summary, turntables, images as render/breakdown). The comment at the top of the projects list explains every field.
- `style.css` — colours and fonts are CSS variables at the top.
- `reel.html` — standalone reel page.
- `wrangler.jsonc`, `.assetsignore` — Cloudflare deploy config (every push to `main` goes live).

Positioning and content rules come from the site brief: Hero Asset Artist, strongest work first, every project states the role, short technical copy.

## To do
- Lancia 037 Martini: slot ready at the top (`hidden: true`); add images and set `hidden: false` when released.
- Production work (VFX / games): add entries with `studio` and a precise `role`, only NDA-safe images.
- Turntables: add Vimeo ids in `turntables` per project.
- Software is left empty where it was not stated in the original ArtStation text (Hakkerskaldyr, Gebaur Störer, Ichigo, Mordred, Faun, Minotaur, Anatomy Study).
- IMDb URL in `SiteConfig.imdb`; photo in `assets/img/about/`.
- Mountain cover is a viewport crop: replace with a final render.

## Where to put new files
The folder layout is the site itself: a file's path here is its path on the site.

```
portfolio/
├── index.html, reel.html, style.css   ← pages and styles (Claude edits these)
├── config.js                          ← all texts, links, projects and covers
├── _inbox/                            ← DROP ZONE: put anything new here, unsorted
└── assets/
    ├── Andrea_Bellini_CV.pdf          ← CV (replace keeping the same name)
    ├── img/
    │   ├── about/                     ← your photo (e.g. andrea.jpg)
    │   ├── reel-poster.webp           ← demo reel cover
    │   └── <project>/                 ← one folder per project: 01.webp (+ 01-sm.webp for covers), …
    │       elf, jewelry-box, hakkerskaldyr, portrait, mountain, ichigo,
    │       mordred, gebaur-storer, faun, minotaur, anatomy-study
    └── video/                         ← self-hosted clips (e.g. hero loop, MP4 under ~30 MB)
```

- **Simplest:** put new files in `_inbox/` with a clear name (e.g. `mountain-final-render.jpg`, `foto-about.jpg`) and say what they are for; Claude resizes them and moves them to the right place.
- **New project:** create `assets/img/<new-project-name>/` with the renders in display order (`01.jpg` is the first shown), or drop them in `_inbox/<new-project-name>/`.
- Images: send JPG or PNG, long side at least 1600 px; the site uses WebP (Claude converts them). Video: MP4 (H.264).

# Andrea Bellini — Portfolio (draft)

Static site, no build step. Open `index.html` in a browser or deploy the folder as-is (GitHub Pages, Netlify, any host).

## Structure
- `index.html` — Home: hero (still render), Demo reel (Vimeo player, starts on play), Projects grid with project modal, About (bio, credits, experience, software), Contact, footer.
- `reel.html` — full Vimeo player for the demo reel.
- `config.js` — **all content lives here**: name, links, bio, credits, and the `PortfolioProjects` list (title, type, year, tools, description, images). Edit this file to change the site.
- `style.css` — colours and fonts are CSS variables at the top.
- `assets/img/<project>/` — renders taken from ArtStation (resized to 1600px).
- `assets/Andrea_Bellini_CV.pdf` — the CV linked by "Download CV".

## To do
- Add a photo: put it in `assets/img/` and set `photoUrl` in `config.js` (initials are shown until then).
- Mountain has no beauty still on ArtStation (only the video): its cover is a crop of the Solaris viewport (`assets/img/mountain/cover.jpg`). Replace it with a final render.
- Project texts are the ArtStation descriptions: shorten or rewrite them for the site.
- The contact form opens the visitor's mail app; for real sending, connect a form service (Formspree, Netlify Forms…) or a backend.
- Each project can be linked directly with `#project-id`, e.g. `index.html#elf`.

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
    │   ├── reel-poster.jpg            ← demo reel cover
    │   └── <project>/                 ← one folder per project: 01.jpg, 02.jpg, …
    │       elf, jewelry-box, hakkerskaldyr, portrait, mountain, ichigo,
    │       mordred, gebaur-storer, faun, minotaur, anatomy-study
    └── video/                         ← self-hosted clips (e.g. hero loop, MP4 under ~30 MB)
```

- **Simplest:** put new files in `_inbox/` with a clear name (e.g. `mountain-final-render.jpg`, `foto-about.jpg`) and say what they are for; Claude resizes them and moves them to the right place.
- **New project:** create `assets/img/<new-project-name>/` with the renders in display order (`01.jpg` is the first shown), or drop them in `_inbox/<new-project-name>/`.
- Images: JPG or PNG, long side at least 1600 px. Video: MP4 (H.264).

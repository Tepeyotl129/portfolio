# Andrea Bellini — Portfolio (draft)

Static site, no build step. Open `index.html` in a browser or deploy the folder as-is (GitHub Pages, Netlify, any host).

## Structure
- `index.html` — Home: hero (Vimeo reel as background loop, still image as fallback), Projects grid with project modal, About (bio, credits, experience, software), Contact, footer.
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

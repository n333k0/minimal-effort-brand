# Minimal Effort — Brand Guidelines & Asset Kit

Everything here (the guidelines, the flyer builder, the agent guide, the render tools) is in this repo, so the team can
keep making and changing flyers without us.

- **Guidelines (live):** https://n333k0.github.io/minimal-effort-brand/ · PDF: `downloads/minimal-effort-brand-guidelines.pdf`
- **Flyer builder (live):** https://n333k0.github.io/minimal-effort-brand/builder.html
- **Ask an agent:** open this folder in Claude Code (or another coding agent) and ask in plain words; it follows `AGENTS.md`.

## Setup on a new computer
1. Install Google Chrome, Node 20+, Python 3 and ffmpeg (`brew install node python ffmpeg` on a Mac).
2. `git clone https://github.com/n333k0/minimal-effort-brand && cd minimal-effort-brand`
3. `npm install` (Playwright, used by the render tools; it drives your installed Chrome)
4. `npm run fetch-media` — downloads what is too big for git from the GitHub release (v1.1): the template and background
   MP4s, the download zips, and `minimal-effort_sources.zip` (logo masters and mockup photos, unpacked into `ref/`).
   About 1 GB; `--only sources`, `--only mp4` or `--only zips` for part of it. Safe to run again.
5. `npm run serve`, then open http://localhost:8790 (guidelines) and http://localhost:8790/builder.html (builder).
   The pages use ES modules, so they need this local server rather than a double-click.

## The flyer builder
Pick a template (or *Browse all templates*: every example from the guidelines, and your saved versions), type the
details, choose colours, background, texture and motion. Click any part of the flyer to edit it in place.
The panel folds: click a group's title.

**Motion:** 11 text animations (Blur in, Rise, Mask up, Slide, Pop, Zoom in, Wipe, Type, Flicker, Glitch, Drift),
build speed, how the blocks follow each other, whether the type clears at the end, and the **loop length** (5–30 s),
which is also how long the videos are.

**Export** (top right), at the size on screen:

| File | What it is |
|---|---|
| PNG | the finished post |
| PNG · transparent | the type, logos and shapes on nothing |
| MP4 · full video | background and moving type, one loop (Chrome, Edge or Safari 17+ on a computer) |
| Video · transparent (.mov) | the moving type alone, with alpha (PNG codec): Premiere Pro, After Effects. Final Cut and QuickTime Player don't read the PNG codec: `npm run prores -- that.mov` makes a ProRes 4444 copy they do |
| PNG sequence (.zip) | the same frames as numbered transparent PNGs, 24 fps: DaVinci, After Effects, Premiere, CapCut (`npm run prores -- that.zip` → ProRes 4444) |
| Layered PSD | every part of the post on its own layer, grouped |
| Layers ZIP | the PSD, every layer as a full-size PNG, the moving background alone as MP4, a READ ME |

**Export the set** (same menu): tick several sizes (feed, story, square, landscape…) and several files; you get one zip
with a folder per size. Videos are recorded frame by frame: about a minute per video per size. Stop keeps what is done.

**My versions:** *Save* (⌘S) keeps the flyer in this browser; *My versions* lists them: open, duplicate, rename, delete,
and *Send a copy*, one `.zip` with the flyer and every upload it uses. Whoever gets it opens it with
*My versions → Open a copy someone sent* (or drops it on the builder). Versions live in the browser only, so send a copy
of anything worth keeping. Shift+⌘S saves as a new version.

## Render from the command line (batches)
- `npm run render -- spec.json` — PNG, transparent text overlay, and the MP4 over a loop background, for every spec and
  format (`--formats feed,story`, `--out dir`). A spec is JSON with the fields in `AGENTS.md`; a copy sent from the
  builder works too (`npm run render -- my-flyer_flyer-copy.zip`).
- `npm run anim -- spec.json` — MP4s of animated type and moving effects; `--alpha` adds `<name>_<format>_alpha.mov`
  (ProRes 4444, the type alone on transparency), `--alpha-only` writes only that.
- Example specs: `tools/examples/templates.json` (every example on the guidelines page), `tools/examples/the-maze-lineup.json`.

## Rebuild the kit
- `npm run examples` — writes the example specs + groups (checks every group fills whole rows of four)
- `npm run templates` — renders them to `downloads/templates`; then `npm run anim -- tools/examples/templates.json --out downloads/templates`
- `npm run logos` — logo SVG/PNG kit from the masters in `ref/svg/` (needs `npm run fetch-media -- --only sources`)
- `npm run kit` — icons, highlight covers, grids, colour tokens, fonts, signature, business cards, zips
- `npm run mockups` — street / party mockups (needs the template renders and `ref/gen5`); `python3 tools/build-mockups.py` — tee and street poster
- `npm run fields -- pstreak,pblue` — the light-field background loops (`assets/js/fields.js`)
- `npm run pdf` — the PDF (with `npm run serve` running) · `npm run pack` — the full kit zip · `npm run check` — links
- Publishing: GitHub Pages has a 1 GB limit, so the big zips and every MP4 in `downloads/templates` and
  `downloads/backgrounds` are git-ignored and uploaded to the GitHub release (v1.1):
  `gh release upload v1.1 downloads/templates/*.mp4 --clobber`. `assets/js/sections.js` links the MP4 buttons there on github.io.
  After changing a JS or CSS file, bump its `?v=` tag where it is imported, so phones don't keep the old copy.

## Where things are
`AGENTS.md` — every spec field, the brand rules, how the builder behaves. `design.md` — every decision, round by round.
`assets/js/templates.js` — the template engine (single source of truth). `assets/js/hydrate.js` — fitting, optical
margins, text animation (`MOTION`). `assets/js/xport.js` — the builder's file writers (.mov, zip). `builder.html` — the builder.

## Fonts
ABC Normal is a commercial typeface by Dinamo, licensed to Minimal Effort: all 24 weights as .ttf are in
`downloads/fonts/ABC-Normal/` (and the fonts zip), for Minimal Effort work only. Manrope and IBM Plex Mono are open-licence and
included in `downloads/fonts/`.
THE MAZE flyers use 403 Quzie (403TF, commercial): web files in `assets/fonts/quzie/` render these pages; they are not in
the downloadable font zip. Without them Saira Stencil One (SIL OFL) stands in.

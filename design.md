# Minimal Effort — design decisions (working notes)

## Tokens (measured from Figma "Brand Guidelines and Assets" colour slides — rendered swatches; the HEX labels printed on those slides are template leftovers and WRONG)
- Midnight #14141A (primary dark) · Ice White #F5F6FC · Lime #B4F152 · Lilac #A79BEE
- Flyer label block #181D20 (from Second Wind flyer) · flyer type #F5F5F5 / #F7EBEB
- Secondary (template, use sparingly / event accents): Cyan #2ED0FF, Yellow #F3CE3A, Orange #FF7022, Red #E92E4A (+ tints #D1F5FF #FFF4CA #FFD3BC #FFBAC4)
- Grayscale: #EDEFF7 #D3D6E0 #BCBFCC #9DA2B3 #6E7180 #40424D #1E1E24

## Type
- Display / flyers: ABC Normal Heavy (Dinamo, commercial; files at iCloud 2_Recursos/Recursos 2021/05_Fonts 2021/Abc Normal/). Tight tracking ≈ -0.03em. 2026-12-16: owner confirmed the licence covers sharing, so all 24 .ttf weights are in downloads/fonts/ABC-Normal/ and the fonts zip.
- UI / body: Manrope (OFL, Google Fonts) — the guideline template's primary typeface.
- Mono / meta / signatures: Decima Mono in Figma (commercial, not installed) → web substitute IBM Plex Mono / DM Mono.

## Logos (real vectors exported from Figma Components page, file 5ivpRs1FGiZJI7ZJalMTdN, nodes 3:139 mark, 4:282 horizontal, 4:286 vertical) → ref/svg/
1. ME mark (mark.svg) 2. MINIMAL EFFORT wordmark (wordmark.svg) 3. vertical lockup ME + MINIMAL EFFORT (lockup.svg)
4. Condensed / window wordmark: MINIM▢FORT (letters cut by an image window) — build from wordmark paths with a clip window.
Alt marks in ID file (IIIE, roundels) exist; keep to ME as primary.

## Layout reference
RASA World v9 (~/Developer/rasa-world/v9.html, assets/css/rasa9.css, assets/js/page9.js): dark Swiss grid, hairline at 5/12, heavy tight type, tiny labels, goo-melt headings, smoke trail on pointer, pill header, giant split wordmark fixed in corners (→ MINIMAL / EFFORT), accent → lime.

## Content (from ID file copy)
- "We believe cultural impact comes from discernment, not excess."
- "Minimal Effort is a cultural events label that curates music, spaces, and experiences guided by taste, timing, and restraint."
- "Minimal Effort does not mean low quality, lack of care, or disengagement. It means removing everything unnecessary so what matters can speak for itself..."
- "Always at the forefront of culture, but never fighting for attention. The real ones are in the back. Away from the sweat and noise. Minimal by design. Timeless by intention."
- "A different kind of front row." · "Minimal by design." · "Timeless intention."
- Email signature: Cyril Bitar, Founder, CYRIL@MINIMALEFFORT.COM, @MINIMALEFFORTLA (mono, ME mark, dark).

## Animated backgrounds (from flyer work)
iCloud .../MINIMAL EFFORT + SBCLTR/animated/: bgA-waves-take2.mp4, bgB-rainbow-take2.mp4 (+ take1s). Flyer board also has a green/lime gradient and a blue-black waves still → candidates for more loops.

## Higgsfield loop jobs (2026-11-13, MiniMax H3 2K 10s start=end, 20 cr each)
bg03 blue waves 729a77ce-da24-47c5-97b3-8a4f42e5c53e · bg04 spectrum 134aa1e0-9a53-4ad3-a8f5-67253746d08e
bg05 lilac ecfdab64-484f-4022-afcd-7cdd9765ed37 · bg06 lime 80f1f20f-c552-4f78-98b6-de02649e914e
(bg01 waves + bg02 rainbow = flyer loops take 2, in iCloud .../SBCLTR/animated/)

## Image pool chosen (ref/pool, ref/flyerpool)
artists: web8-28_1/2 (woman, orange), web8-28_5 (man, colour shirt), web8-28_7 (moustache, red), id65_32 (green dragon), id65_29 (duo + car)
crowd: id65_28 (red crowd/DJ), id65_26 (check)
mockups: merch_40 tee, merch_37/41 vinyl, tx_cube1 sign, tx_holo1 holo ME, ref/raw/s5_6 phone
posters/textures: ex_poster-damaged-a/b, ex_poster-fluid, ex_poster-gradient, ex_poster-ascii, ex_nowhiring, tx_hiring1 (moss object)

## Build status (keep updated)
- DONE logos: tools/build-logos.mjs → downloads/logos (30 svg + 60 png), assets/logo/*.svg, assets/js/logos.js
- DONE fonts: assets/fonts (ABC Normal woff2 local-only, Manrope var + OFL, IBM Plex Mono + OFL), fonts.css
- DONE images: assets/img artist-01..05 + crowd-01; assets/mock (tee, vinyl, signs, phone, posters, now-hiring, hiring-object); assets/tex (dust, dot-matrix, spectrum, blue-waves, lilac-beam, lime-field, me-bars-*)
- DONE loops: assets/video/bg01..bg06 (.mp4 810x1080 + .jpg still); downloads/backgrounds (master, feed, story); bg03/bg04 crossfade-fixed
- DONE assets/css/templates.css + assets/js/templates.js (render(spec), preview(spec,w), templates: lineup(center|header|left), announce, giveaway, status, calendar, hiring, highlight, cover)
- DONE site.css/site.js (v9 port, lime), index.html (14 sections), builder.html (tested: fields, PNG export), render.html + tools/render.mjs (PNG/overlay/MP4 tested), tools/examples/templates.json, tools/build-kit.mjs (icons, highlights, grids, safe-zone, profile, tokens css/json/ase, fonts, signature, business-card PDFs, zips), AGENTS.md, README.md
- DONE 2026-11-13: template renders (78 files), kit zips, 390px check (no overflow, 2-up grids), PDF 38 pp, links 183/0 missing, full kit zip 369 MB (tested standalone render), GBrain + native memory saved
- OPEN: feed/carousel set needs owner input; ME website comps not found in Figma (website section is our design); email signature logo needs hosting; Higgsfield credits used this session 160 (~273 left)

## Round 2 (feedback-r2.md) — loop jobs 2026-11-13 (120 cr)
bg07 chrome-bubbles 4c729e5f-1449-4b1e-88c9-09ae76c98047 · bg08 chrome-ribbon 261a9a17-b3bc-4c38-8a43-b44d37612ac5 · bg09 chrome-flow 1d05ad3d-fa2b-4bd0-9922-dafccaaa9a7b
bg10 prism-bloom afc40376-94fd-4d73-9bc4-462a135f8a22 · bg11 holo-film 790217f3-cdd5-465e-9f68-263fb565ebe5 · bg12 film-leak 62cce6b7-a3d1-467f-8493-7f2cfbdc5ab7
Background system = "liquid light": CHROME (waves, bluewaves, bubbles, ribbon, flow) · PRISM (rainbow, spectrum, prism-bloom) · FILM (holo-film, film-leak) · BRAND LIGHT variations (lilac beam, lime field).
New assets in ref/r2: lee/ryx/jamiie photos (Downloads), ORIGIN + SBCLTR logo PNGs, IG Logo.jpg (lime ME on black), ME Rebranding textures.
THE MAZE logo source: ".../Minimal Effort + The Maze/Halloween bloc party/Maze Logo.ai" (MA/ZE square). Lee Burridge press shots: ".../Video/LB Assets/Press Shots 2024|2025".
Image jobs (r2): upscale ryx 59519eb8-c024-418c-80ec-3d1938459e64 · upscale jamiie e76e655e-d09a-4a7c-a5aa-6eb7e88795d2 · tee f0f0dc1a-e8af-4686-8148-92ed7dde7bb3 · cube c32b7756-f08e-4413-92ac-f41319b653bc · phone a7ec283f-0545-4c6d-b302-cc993b5dfa3a · street 2dc68766-2eb7-4e75-9d45-b6aa31ec6c34, d7336978-f0d7-4922-a941-1eb2c9d0bedf, 128c10c6-97ca-4a3c-9cd4-a646dfbdbaaf
- r2 DONE: logos (mnml-effrt, mnml-effrt-square, the-maze, origin, origin-mark, sbcltr, lee-burridge traced) → assets/logo + assets/js/logos.js (LOGO, LOGO_META, ICON_RECTS = ME-morphology icon set); 6 new loops bg07-bg12 encoded; photos lee-burridge-1..3, ry-x, jamiie (upscaled), party-01..07, venue-01; mockups tee/sign-cube/phone with ME mark (old IIIE gone), street-01..03; vinyl/holo/poster-gradient removed (old logo / not ours).
- r2 TODO: templates.js rewrite (touching label blocks, logo row w/ optical sizing, label/text colours, new layouts headliner/split/bottom/frame, system poster, hiring redesign, custom bg), builder, index.html v2 (hero sequence + fixes), v3.html (Figma intro), PDF cover, re-render, verify, pack.

## Build status — round 2 (2026-11-14)
- `index.html` = v2 (round-2 fixes), `v3.html` = v2 + the animated opening from Figma "Brand Guidelines 2" / Slide 16:9 - 5 (built by `tools/build-v3.py`), `v1.html` = round-1 archive running on `versions/` (banner; retired downloads hidden). Header pill switches versions.
- v2 hero: pinned sequence MNML ■ EFFRT (loop in the square) → square closes → MINIMAL EFFORT → ME over the party-photo slideshow + lime smoke.
- Data-driven sections in `assets/js/sections.js` (technical labels, icons, compositions A–G, 12 loops by family, 31 template examples, highlights, feed, carousel). Lightbox on posters/mockups.
- v3 opening: `assets/css/v3.css`, `assets/js/v3.js`: reveals on enter, outline bands drift, construction panel scrubbed by scroll (lines/circles draw, A DIFFERENT KIND OF FRONƎ ROW, MINIMAL / EFFORT halves + 90°, halves join into ME), lockup + TIME TO CELEBRATE card.
- PDF: print-only cover (lime ME, BRAND GUIDELINES., November 2026, on #08090B) and "Thanks" back page; 46 pages.
- Checks: `tools/check-dom-links.mjs` (rendered pages) → index 272 / v3 273 links, 0 missing. 390 px: no horizontal scroll. v1 has 49 dead links by design (retired assets), hidden.
- Open: the three ID-exploration posters are shown as-is, not redrawn in brand colours.

## Round 3 (feedback-r3.md, 2026-11-14)
- One site only: `index.html`. v1 / v3 and their scripts moved to `versions/archive/` (not linked). Header note: "Brand Guidelines / by Remoto Labs".
- Hero (`site.js` seqScene, `.seq` 640vh): MNML ■ EFFRT → square closes → MINIMAL EFFORT → ME (box 2.3× cap so the ME never covers the label/caption), CTAs, then the ME grows ~2× to the centre, Make a flyer leaves, Download the kit becomes `.float-dl` (fixed bottom right), left / middle / right lines draw (no top line). No "Minimal by design" headline.
- Opening (`assets/css/opening.css`, `assets/js/opening.js`), all on Midnight: MINIMAL EFFORT + arc + quote + TIMELESS INTENTION + manifesto → construction: A DIFFERENT KIND OF FRONƎ ROW; the Ǝ (E-half mirrored) and the W (M-half rotated 180°) fly into the square and become the ME; MINIMAL / EFFORT labels; 90° at the bottom. TIME TO CELEBRATE removed.
- Templates (`templates.js` r3): one label block per line (`wrapText`/`lbs`); our marks boxed tight (#181D20, padding ≈ .25 × logo height), venue/partner/event logos plain (`--logo` = `logoColor` or meta); per-logo `pos` (tl tc tr bl bc br) via `placedLogos`; EVENTS = SECOND WIND, THE MAZE (THE MAZE PRESENTS, maze logo top ×1.5, Lime text + logo, ME bottom); FLOAT/Clinic removed; layout G removed; `landscape` 1920×1080 for lineup; announce = ME top left + ORIGIN plain bottom right, all info; giveaway ME bottom left; status centred, title touching, CTA bottom, logo below; round-1 hiring restored; system poster hidden.
- Loops added (Higgsfield MiniMax H3 2K 10 s, 20 cr each): bg13-film-ember (job 22723330-5c2b-4a36-aad8-6deb79072ab5, seam 38 dB), bg14-brand-glow (job f978e69f-307c-4480-b1a9-78ec4e4dbe16, seam 45 dB). Stills: 3f01c6dc…, 2457f7f9….
- Texture: toner (fcb7c170…) replaces dot matrix. Mockups rebuilt by `tools/build-mockups.py` (exact logo PNG composited on blank photos: tee b4443f1d…, cube 5735dbb8…, phone 9599c6fb…, wall 26a828d3…); street = the real Second Wind flyer (final-waves.mp4 frame, ORIGIN at the bottom); street-02/03 removed.
- Site: posters removed except the disc poster, shown with a technical label; email signature transparent (black logo PNG + white for dark mode); smaller business-card type; examples open in the builder on click.

## Round 4 (feedback-r4.md, 2026-11-14)
- Hero: logo centred on screen, label above, caption + both CTAs below in every state; ME grows to the wordmark width (gutter to gutter, capped at 84% of the viewport height); Make a flyer leaves, Download floats; lines l/m/r. `.op2` overlaps the pinned hero by 100vh (z 3) and eats the ME, which drifts up; `.op2-lines` (top line over MINIMAL EFFORT + l/m/r) continue the hero lines.
- Opening: quote smaller; FRONƎ ROW type smaller (6.2vw); glyphs only rotate: FRONƎ's Ǝ = the M turned +90° → M (MINIMAL), ROW's W = the E turned −90° → E (EFFORT); 90° smaller.
- Templates r4: `.lbx` = block, fit-content, `text-box: trim-both cap alphabetic`, padding .2em/.17em (equal visual padding). Logos plain by default (`logoLabel` false). Meta 14 px. `size{role:step}` (×1.15^step via CSS zoom on `.zr` wrappers), `margin` (`--m`), `spacing` (gap ×), `offsetY` (`.main` translate). Lineup presenter + title base ×0.6. New layouts: lineup G half / H window; giveaway window / full / ticket; status low / centre / band; hiring object (cut-out objects from Higgsfield gpt_image_2_6, `tools/cutout-objects.py`) / statement / roles. New `maze` template (seeded maze blocks, palettes orange / violet / night / ice, MAZE logo in a block, Saira Stencil One standing in for 403 Quzie).
- Shader lab (`assets/js/shaders.js`, `lab.js`): WebGL glass / pixel / grit ME, periodic over 10 s; loops bg15–17 rendered by `tools/render-shaders.mjs` and registered as the Shader family.

## Round 5 (2026-11-14) — expanding the system from the ME Refs folder
- Every reference in `ME Refs` became a named composition of the new `poster` template (reference number shown in the builder): halftone (01), square (04/31), glow stack (05), soft focus (06/28), corners (07), stagger (08), card (10), column (11), date card (13/16), collab (14), mono + lime (15), grid sheet (16), collage (17), plus grid (18), wall (19), portrait (20), gallery (22), bands (25), beam / giant ME (26), numbers (27), bleed (29), mirror (32). Plus new post types: timetable (23/24/30), tour / series (12/16/28), bar menu (03), mix / playlist covers (02), carousels for articles and cases.
- Building blocks: 13 colourways, 9 label styles (block, tight, glow, spectrum stripe, halftone dots, soft focus, outline, band, none), 4 display faces (ABC Normal, 403 Quzie Regular / Condensed / Wide, mono), 19 vector shapes, 12 photo effects (the background lab, after the AiiD 26 tool in the refs video: gradient map, duotone, posterize, halftone, dot matrix, dither, ASCII, glyphs, pixel, scan lines, thermal), 6 text animations.
- Adaptive text: every text group sits in a box and is fitted after render (`hydrate.js`): long lineups shrink, sparse ones grow unless the user set a size step.
- Shader lab: 12 looks (glass, pixel, grit, chrome, holo film, halftone, ripple, echo tunnel, neon, flag wave, glitch, melt), any of our marks or THE MAZE, presets and shuffle; 10 more rendered loops.
- THE MAZE re-matched to the real flyers: 403 Quzie Regular names at ~165 px, 140 px blocks at ~55% cover, field = a blurred, gradient-mapped photo with heavy grain; support line and pill-above variants; Acid lime palette.
- Status, calendar, hiring and statements got more compositions (7, 5, 5, 5), a button switch and wrapping options; hiring frames are closed on four sides with the words flush to the lines and the logo following the text.
- Opening: the turned letters now read FRONE (E facing right) and ROШ, sit at cap height, and the ME lands centred in the square; descriptions smaller.
- Grid section: eight compositions with the 12-column overlay; letters (not block edges) sit on the margin.
- Feed: three phones (a grid of thirty posts, stories, a carousel post) with sliders.
- Mockups: DJ booth LED panel (Prism blue loop + Lime ME), bus shelter (Headliner lineup), poster run (story-size posters, no side crops), billboard (THE MAZE billboard format, centred), phone — screens play live on the page. The cube sign, LED wall and talk are retired (2026-11-19).

## Builder: transparent PNG + video trim (2026-12-02, client questions)
- **Transparent PNG** (top bar, next to Export PNG): the artboard rendered with `textOnly` (class `no-bg`), so the background, darkening (`.shade`), texture and THE MAZE's colour field (`.mz-field`, `.mz-grain`) drop out; type, logos, shapes and the maze blocks stay. Saved as `<name>_transparent.png`. The CLI's `_overlay.png` uses the same class, so it now leaves out the darkening and the MAZE field too.
- **Video panel** (shows only with an uploaded video, as background or as the Background lab source): length, Start / End sliders (the preview shows the frame being picked, then plays only that part), and the MP4 length: the clip (default, whole video up to 60 s), 10, 15 or 30 s. A trim per upload in `S.clips[id] = { dur, a, b, len }`, saved in the link.
- MP4: `L` s at 24 fps; the video plays `a + (t·L) mod (b − a)` (repeats if the MP4 is longer than the clip); type animations and cell effects run `k = round(L / 10)` whole cycles (cycle = L / k, so they still loop cleanly). The preview runs at the same pace (`playbackRate`, `setLoop` in hydrate.js). With no uploaded video nothing changes: 10 s. Export PNG of a trimmed video uses its start frame.
- The preview now frees an effect's source video on every redraw (before, each redraw left one more playing; a trimmed video could then stall). A video that stops moving for ¾ s reloads at the same spot.
- Checked in Chrome (Playwright): 25 s test video trimmed 5–9 s → 4.0 s MP4 (96 frames) running 5→9 s; through the Background lab at 10 s → 240 frames, the clip 2.5 times; no upload → 10 s, 240 frames; transparent PNG on lineup, poster, timetable and THE MAZE.

## Builder: layers for video editing (2026-12-03, client asked for a PSD / separate elements)
- **Layered PSD** and **Layers ZIP** (top bar). `lxBuild()` renders the post twice in `#exportNode` (`forExport`, then `textOnly`) and draws one full-size canvas per part with html-to-image, showing only that part (`.lx-solo` hides everything, `.lx-on` shows the part; `.lx-root` keeps the post's own fill for the background).
- Parts: `.bg .shade .tex .dust .mz-field .mz-grain` = Background. The rest of `.layer` (and `.mz`) is walked by `lxLeaves`: lines stacked under each other are split, a row (timetable: time, name, room) stays whole, `.logos` split per logo. Groups = the `.zr` role, else guessed from the spec (Title / Artists / Venue). Anything no part holds goes in "Other".
- PSD: `ag-psd` 34.2.3 (MIT, bundled with esbuild to `assets/vendor/ag-psd.mjs`, writePsd only), layers cropped to their pixels, groups bottom to top, flat image as the composite. ZIP: `fflate` 0.8.3 (`assets/vendor/fflate.mjs`): the PSD, `layers/NN Group - Name.png` (full size, ASCII names), `_flat.png`, `READ ME.txt`, and `_background.mp4` when the background moves (`recordMp4({ bgOnly: true })`, the MP4 recorder is now a function). Text is pixels, not live type.
- Checked: Second Wind lineup = 12 layers; stacked PNGs rebuild the flat image exactly (max diff 1/255); background MP4 10 s, 240 frames, no type. Timetable exact; THE MAZE 1.5 % of pixels off (≤25/255) because its paper grain sits over the blocks in the post and under them in the layers.
- Ready-made: `second-wind_flyer_layers.zip` (feed / square / story / landscape) on release v1.1, linked from the home page next to the all-sizes ZIP.

## Shader shapes removed, MAZE examples re-rendered (2026-12-04)
- The owner doesn't like the Shader shape loops (Glass orb, Pixel bars, Grit arch, Chrome ring, Holo pill, Glitch bars, Melt blob,
  Echo square, Neon rings, Wave bars, Ripple orb, Halftone orb, Chrome blob). They are gone from the builder, the guidelines grid, the
  examples and the downloads. `RETIRED` in templates.js maps the old keys to a light field so old builder links still open.
- Examples that sat on them moved to light fields (status, calendar, statements, the article end card); the "Shader loops · shapes"
  group is gone. Renamed: calendar_big-chrome → calendar_big-streak, cover_glass → cover_prism-blue, cover_chrome → cover_lilac-streak,
  cover_melt → cover_lime-vortex.
- Shader lab keeps its twelve looks but only on our marks (ME, MINIMAL EFFORT, MNML EFFRT, THE MAZE), no shapes.
- Every THE MAZE example and the MAZE-field examples were re-rendered with the 2026-12-03 look, plus the MAZE mockup art.
- The vector "Shapes" layers (compose.js SHAPES) are a different thing and stay.

## Round 8: export everything, versions, motion, texture on top, a tidier panel (2026-12-04)
Asked for: the whole harness in the repo; transparent video with the animations; more and better text animations with
their timing and the loop length; every format; keep the PSD; drop "Copy agent request" / "Copy spec"; save versions and
send copies; an export drop-down (full / transparent / loop length); DJ note "small under" first and default, "small beside"
higher with no extra black under it; grain/texture over the type; a menu that folds.
- **Motion** moved from CSS keyframes to the Web Animations API (`motion()` in hydrate.js, looks in `MOTION`): 11 looks
  (new: Mask up, Slide, Pop, Zoom in, Glitch). Each block's animation lasts the whole loop, so seeking any time is exact
  (exports set `currentTime = t × duration`). Timing per spec: `loop` (5–30 s), `animSpeed`, `animStagger` (squeezed to fit),
  `animExit`. `ab._hold` = the moment everything is in: stills and PSDs are taken there.
- **Exports** (builder Export menu): PNG, PNG transparent, MP4, transparent `.mov` (PNG frames in QuickTime, our own writer
  in `xport.js`; checked: ffprobe png/rgba, 120 frames for a 5 s loop, alpha intact. macOS AVFoundation (QuickTime Player,
  Final Cut) refuses PNG and Animation codecs, even ffmpeg's; ProRes 4444 opens with alpha, so `npm run prores` converts
  the .mov or the sequence, and `render-anim --alpha` writes ProRes directly. A ProRes encoder in the browser would remove that step), PNG sequence zip, PSD, Layers ZIP, and
  a set (sizes × files → one zip, folder per size, stored zip built from Blob parts). The CLI's `render-anim --alpha` writes
  ProRes 4444 (`yuva444p10le`) with ffmpeg. Transparent exports leave out background, darkening and the top texture.
- **Versions**: IndexedDB `versions` store; Save / ⌘S, My versions (open, duplicate, rename, delete, send a copy), copies are
  a zip of `flyer.json` (`format: minimal-effort-flyer`) + `files/` + `preview.jpg`; import by button or drop. The album shows
  My versions first. The CLI reads copies (`tools/spec-file.mjs`).
- **DJ note**: builder default `noteInline: ''` (small, under). "Small beside" is centred on the capitals; `descent()` no longer
  measures the note, so the black label keeps the same bottom padding as a name alone. Every example made before keeps
  `'same'` (set in build-examples), so the guidelines look as published.
- **Texture**: `texAmt` (strength of the background texture), `texTop` + `texTopAmt` (a second texture over the type).
- **Panel**: groups fold (Template, Format, Words, Motion, Background open by default; remembered); background families are
  drop-downs that open on the one in use; Motion has its own group; the help paragraph went.
- **Repo**: `npm run fetch-media` pulls the git-ignored MP4s, zips and `minimal-effort_sources.zip` (logo masters, mockup
  photos; no third-party references) from release v1.1. README rewritten as a setup-to-publish guide.

## Phone performance: only what's on screen moves (2026-12-04)
Phones crashed on the guidelines: on load all 40 videos downloaded (54 MB of 104 MB; `autoplay` overrides `preload=none`),
and after a scroll-through 86 videos held decoders, 203 live flyers and 63 effect canvases stayed in memory (47k nodes).
`assets/js/live.js` now runs the page: videos carry their poster and a `data-src`, load once on screen for a moment, play
in view (4 at once on phones, 10 on desktop) and are unloaded far away; flyers pause their animations off screen and are
taken down beyond ~2 screens (height kept) and redrawn on the way back; effect source videos pause off screen and are let
go with their canvas (hydrate.js). `preview(spec, w, { lazy: true })` writes lazy videos; the builder and renderers don't.
Measured at iPhone 13 size: load 104 → 20 MB, 1 video loaded instead of 40; full scroll 166 → 51 MB, 2 loaded videos
instead of 86, 40 live flyers instead of 203, 5 canvases instead of 63. Every animation and loop still runs when in view.

## 2026-12-16 — client note: "free position (alt-drag) doesn't work"
Alt-drag itself worked, but a label set to "Free position" in its menu jumped back into the text stack on a plain drag,
and letting go of Alt before the mouse did the same. Now a free label moves freely on any drag (pick a slot in its menu
to put it back in the stack); Alt / Option (⌥) breaks a stacked label out and stays on for the rest of that drag. Hint
text and the menu option say Option for Mac. Tested in Chrome (Playwright): stack drag, Alt let go early, menu free +
plain drag, menu back to a slot.

## 2026-12-16 — ABC Normal .ttf in the downloads
Owner confirmed Minimal Effort holds the ABC Normal licence and the files can go in. All 24 weights (.ttf, from iCloud
2_Recursos/Recursos 2021/05_Fonts 2021/Abc Normal/) are in downloads/fonts/ABC-Normal/ and minimal-effort_fonts.zip; the
Typography card links Heavy, Medium and the zip; README-fonts.txt says "for Minimal Effort work only".

# Minimal Effort — agent guide (the harness)

You are making social assets for **Minimal Effort**, a Los Angeles cultural events label (THE MAZE, and co-produced nights such as Second Wind).
Everything you make must come from this kit's templates so it stays on brand. Read this file fully before rendering anything.

## What the team will ask you
Plain requests like:
- "THE MAZE flyer: Guy Gerber, Lee Burridge, Deer Jade, The Bitar Brothers, Oct 31, Halloween Night, The Train Station, orange, feed and story." (template `maze`)
- "Just announced post for RY X at Second Wind, Jan 2, use the photo they sent, story."
- "SOLD OUT for Second Wind, rainbow loop, feed + story." · "Ticket giveaway, 5× VIP, Second Wind." · "September–October calendar with these dates: …"
- "Now hiring: production assistant." · "Highlight cover for a new event called NOCTURNE." · "The Second Wind flyer in every size, landscape too."
- "A poster like the Wall one for the summer weekender, 11 names, ASCII background from this photo, animated." (template `poster`)
- "Set times for Saturday" (`timetable`) · "Winter series dates" (`tour`) · "Bar menu" (`menu`) · "Cover for mix #04" (`release`) · "An 8-slide recap carousel" (`slide`)

## How to make it
1. Write a spec (JSON) using the fields below. One object per asset; an array for several.
2. Render: `npm run render -- path/to/spec.json` (writes to `downloads/renders/`), or `node tools/render.mjs spec.json --out <dir> --formats feed,story`.
   - Output per format: `<name>_<format>.png` (still), and for loop backgrounds also `<name>_<format>.mp4` (text over the moving loop) and `<name>_<format>_overlay.png` (transparent text layer).
   - Needs Google Chrome + ffmpeg installed, and `npm install` once (Playwright).
3. **Look at every PNG you produce** before handing it over. Check: no text cut off, nothing in the story unsafe zones (top 250 px / bottom 340 px), names spelled exactly as given, one accent colour only.
4. Hand back the files and a one-line summary per file. If the request needs something the templates cannot do, say so and propose the closest template; do not invent a new layout.

The human alternative is `builder.html` (open it from a local server: `npm run serve`, then http://localhost:8790/builder.html; or the live copy on GitHub Pages). Its **Export** menu makes, at the size on screen: PNG · PNG transparent (type, logos and shapes only) · MP4 (the full post, one loop) · Video transparent `.mov` (the moving type alone with alpha: PNG codec in QuickTime, written by `assets/js/xport.js`; Premiere / After Effects read it, Apple apps need ProRes: `npm run prores -- file.mov` or `.zip`, `tools/to-prores.mjs`) · PNG sequence (the same frames in a zip) · Layered PSD · Layers ZIP (PSD + PNG layers + the background alone as MP4). "Export the set" ticks several sizes × several of those files into one zip, a folder per size. Videos last the **loop length** (Motion panel: 5–30 s) or, with an uploaded video, its start / end / length (Video panel). **My versions** keeps flyers in the browser (IndexedDB `me-builder` → `versions`); "Send a copy" saves one `.zip` (`flyer.json` + the uploads it uses + a preview) that anyone opens with "Open a copy someone sent" (or by dropping it on the page). The CLI renders a copy too: `npm run render -- that-copy.zip` (`tools/spec-file.mjs`; builder uploads are left out with a warning). For batches use the CLI.

## Spec fields (defaults in `assets/js/templates.js` → `DEFAULT`)
| field | values | notes |
|---|---|---|
| `name` | string | file name stem, e.g. `the-maze_oct-31` |
| `template` | `lineup` `maze` `announce` `giveaway` `status` `calendar` `hiring` `cover` `highlight` · round 5: `poster` `timetable` `tour` `menu` `release` `slide` | see the examples in `tools/examples/templates.json` (made by `tools/examples/build-examples.mjs`) |
| `formats` / `format` | `feed` (1080×1350) · `story` (1080×1920) · `square` (1080×1080) · `landscape` (1920×1080, lineup and maze) | not every template has every format |
| `layout` | lineup: `center` A · `header` B (co-brands) · `left` C (long lineups) · `headliner` D (one big name) · `split` E (date-led) · `bottom` F (image-led) · `half` G (half image, text across) · `window` H (photo window). maze: `orange` `violet` `night` `ice`. giveaway: `window` `full` `ticket`. status: `low` `centre` `top` `left` `band` `bandhug` `full`. calendar: `rows` `big` `blocks` `grid` `photo`. hiring: `object` `statement` `roles` `big` `pass`. cover: `low` `centre` `top` `quote` `split`. poster (one per reference in ME Refs): `halftone` `square` `glow` `soft` `corners` `stagger` `card` `column` `datecard` `collab` `mono` `gridsheet` `collage` `plusgrid` `wall` `portrait` `gallery` `bands` `beam` `numbers` `bleed` `mirror` `marquee`. timetable: `rows` `faces` `big`. tour: `columns` `residency` `date`. menu: `stagger` `list`. release: `vinyl` `sleeve`. slide: `cover` `text` `quote` `image` `stats` `list` `end` | the composition of that template. Round-5 templates come with their own look (colourway, wrapping, background, shapes); every part can be overridden |
| `size` | `{"artists":2,"title":-1}` | size step per text group, 15% a step (groups per template: `ROLES` in templates.js) |
| `margin`, `spacing`, `offsetY` | 64 · 1 · 0 | side margin in px, multiplier for the gaps between groups, move the main text up (−) / down (+) in px |
| `labels` | true / false | label block behind every line. On by default; off only on calm backgrounds |
| `labelColor` | `#181D20` Black (default) · `#B4F152` Lime · `#A79BEE` Lilac · `#F5F6FC` Ice | text flips to Midnight on light labels |
| `textColor` | `""` (auto) · `#F5F5F5` · `#14141A` · `#B4F152` · `#A79BEE` | leave empty unless asked; never Ice or Lime on Lilac |
| `accent` | `#B4F152` Lime · `#A79BEE` Lilac · `#F5F6FC` Ice | the × star, step numbers, small marks. THE MAZE / Second Wind = Lime |
| `event` | `SECOND WIND` · `THE MAZE` · or any name | presets: SECOND WIND = MNML EFFRT × SBCTLR PRESENTS, ORIGIN logo at the bottom. THE MAZE = a party: THE MAZE PRESENTS, THE MAZE logo on top, every line in Lime (`textColor`/`logoColor` #B4F152), the ME at the bottom. Second Wind is not THE MAZE |
| `logos` | `[{"id":"origin-mark"}]`, ids: `me-mark` `mnml-effrt` `mnml-effrt-square` `wordmark` `lockup` `the-maze` `origin` `origin-mark` `sbcltr` `lee-burridge`; or `{"src":"assets/logo-extra/x.svg","aspect":2.4}` | several allowed; each takes `"scale"` (0.5–1.6) and `"pos"`: `tl` `tc` `tr` `bl` `bc` `br` (no pos = the template's logo row). Defaults: Just announced = ME top left + ORIGIN at the bottom; giveaway / hiring / calendar / cover = ME |
| `logoSize` | 40–100 (default 62) | logos are sized optically: same visual weight whatever their shape |
| `logoLabel` | true / false | default **false**: every logo is plain and takes the colour that reads on the background (Midnight on Lime / light, white on dark). `true` puts our marks only on a tight black box. Venue / partner / event logos are never boxed |
| `bg` | Chrome: `waves` `bluewaves` `bubbles` `ribbon` `flow` · Prism: `rainbow` `spectrum` `bloom` · Film: `holo` `leak` `ember` · Brand light: `lilac` `lime` `glow` · Light fields (below) · Effect: `fx` · Colourway: `cw` · maze only: `maze` (its own colour field) · Texture: `dust` `toner` · Solid: `midnight` `limesolid` `lilacsolid` `icesolid` · `photo` · `custom` | the 27 loops also produce MP4. In `maze` a photo or loop is blurred and tinted under the blocks |
| `bgType`, `bgFile` | `"video"` / `"image"`, path to the file | with `bg:"custom"`: your own background (a video loops for 10 s in the MP4) |
| `photo` | `lee-burridge-1..3` `ry-x` `jamiie` `party-01..07` `venue-01` `extra-01..04`, or a path | announce, giveaway, `bg:"photo"`. Real press photos for artists, party photos for giveaways |
| `presenter` / `partner` / `presents` | `MNML EFFRT` / `SBCTLR` / `PRESENTS` | partner empty = no × co-brand |
| `noteInline` / `noteSize` | `'same'` / `.38` | how an artist note (`RY X | (DJ)`) is set. `''` (default since 2026-12-04): its own small block under the name. `'1'`: small, beside the name, centred on the capitals; the label keeps the same padding as a name without a note. `'same'`: billed with the name, `RY X (DJ)`, every letter one size, colour and style (RY X's billing, 2026-11-19; the published Second Wind flyer and the guideline examples keep it explicitly), inside the same block, instead of its own block underneath; `noteSize` = the note's size as a share of the name (posters: notes are always beside the name, default `.32`). Builder: Words → Notes → Same as the name / Small, beside / Small, under, Note size − / + (or click the name on the flyer) |
| `tex` | `''` | texture over the background: `dust` `grain` `toner` `burn` `paper` `scan` `dots` `noise` (older `dust: true` = `dust`) |
| `extras[]` | `[]` | extra labels on ANY template, in the post's own label style. In the text: `{"t":"A TO Z","size":"m","at":"main","side":"before"}` (`at` = index of the post's block, counted in reading order, or `"main"` = the headliner / biggest block; `side` `before` / `after`), so it takes that stack's alignment. Free: `{"t":"VOL. 2","x":900,"y":64}` (block top-left in post px). `px` = text size in post px (older specs: `size` `s` `m` `l` `xl`); `gapT` / `gapB` = space above / below in post px (in-text labels). Builder: Words → Extra labels → + Add label (lands above the headliner; Size, Space above, Space below steppers), drag it up / down to slot it between blocks or pick from its Where menu; Alt-drag = free, snapping to margins, centre and other blocks |
| `extra` / `extraPos` | `""` / `top` | older single extra label, still rendered (new line = new block; `top` / `bottom` of the main text or a corner `tl` `tr` `bl` `br`); the builder turns it into `extras` |
| `title`, `date`, `time` | `Second Wind`, `Jan 2`, `6pm to 3am` | "Jan 2" style; announce posts always show the date |
| `artists` | `[{"name":"LEE BURRIDGE"},{"name":"RY X","note":"(DJ)"}]` | names UPPERCASE; notes as billed, e.g. (DJ); as many as fit |
| `venue` | `["613 Imperial Street","Arts District Los Angeles","Day to Night"]` | up to 3 lines |
| `status` | `SOLD OUT` `PRESALE LIVE` `TICKETS LIVE` `ON SALE NOW` `FINAL RELEASE` `LAST TICKETS` `DOORS OPEN` | status template |
| `cta` | `Get tickets` · `Link in bio` · `Presale — link in bio` · `Join the waitlist` · `RSVP` | only these words |
| `prize`, `steps[3]`, `deadline` | `Win 5 × VIP tickets` | giveaway; exactly three steps |
| `month`, `rows[]` | `{"d":"SEP 06","w":"SAT","e":"THE MAZE","a":"Guy Gerber · Lee Burridge","v":"Train Station"}` | calendar; ≤6 rows feed, ≤8 story |
| `hireHead`, `role`, `hireBody`, `roles[]`, `object`, `apply` | `NOW HIRING` `WE'RE HIRING` `JOIN THE CREW` `CREW CALL`; object `radio` `case` `headphones` `pass` `tape` | hiring |
| `subtitle`, `pill`, `seed` | `ARTS DISTRICT BLOCK PARTY`, `IN ORDER OF APPEARANCE`, 1–60 | maze: line under the date, the pill, the maze pattern. In maze `date` + `title` make the mono line (`OCT 31,  HALLOWEEN NIGHT`), the first `venue` line is big |
| `highlight`, `icon` | title; icon `maze-logo` (THE MAZE) or `artists gallery tickets calendar pin clock music info arrow plus play link star waitlist`, or `none` (word only) | story format |
| `statement`, `handle` | cover / carousel slide 1 | |
| `cw` | `midnight` `ice` `paper` `lime` `lilac` `limeblock` `lilacblock` `iceblock` `night` `grey` `iron` `orange` `violet` | round-5 templates: the colourway (field, text, label block, accent) |
| `ls` | `block` `tight` `glow` `stripe` `dots` `soft` `outline` `band` `none` | round-5 templates: how the text is wrapped |
| `font` | `normal` (ABC Normal) `quzie` `quzie-c` `quzie-w` `mono` | round-5 templates: display type |
| `shapes` | `["cross","rings"]`; any of `cross plus ticks corners grid rings vinyl square checker blocks trail beam mark ticker side star stripe halfdots frame` | round-5 templates: vector layers between background and type |
| `bg: "fx"` + `fx` | `{"mode":"ascii","grad":"acid","cell":13,"contrast":1.3,"brightness":0,"blur":0,"grain":.1,"invert":false,"chars":" .:ME#","animate":true}`; modes `gradmap duotone posterize halftone dots dither ascii glyph pixel lines thermal none`; grads `lime-lilac lilac acid ice mono paper toner thermal ember violet night-lime blue` | any template: the photo (or `fxSrc`, a path to an image / GIF / video) through an effect. Cell effects move (MP4 via render-anim) |
| `bg: "cw"` | | the colourway's field as a solid |
| `anim` | `none` `blur` `rise` `mask` `slide` `pop` `zoom` `wipe` `type` `flicker` `glitch` `drift` | any template: each block of type builds in one after another, holds, and clears before the loop closes. Built with the Web Animations API by `motion()` in `hydrate.js` (the looks are `MOTION` there). Render with `node tools/render-anim.mjs spec.json` (`--alpha` adds a transparent ProRes 4444 `.mov` of the type alone) |
| `loop` / `animSpeed` / `animStagger` / `animExit` | `10` / `1` / `90` / `true` | loop length in seconds (5–30; also the MP4 length) · build speed (`0.6` fast … `2.5` very slow) · ms between blocks (`0` together, `90`, `220` cascade; squeezed so everything fits the loop) · `false` = the type stays on screen at the end of the loop instead of clearing |
| `texAmt` / `texTop` / `texTopAmt` | `1` / `''` / `1` | strength of `tex` (0–1.5) · a second texture **over the type** (grain, dust, toner… any `tex` key; left out of transparent exports) and its strength |
| `ctaOn` / `noLogo` | true / false | switch the button / the logo off |
| `wrap` | `words` / `line` | status: one block per word or one line |
| `tag` `city` `dow` `support` `pillPos` `slots[]` `dates[]` `menu[]` `relNo` `relKind` `relTitle` `kicker` `head` `body` `quote` `by` `caption` `page` `stats[]` `items[]` | | round-5 fields: poster tag line / city / weekday; maze support line and pill position; timetable `{"t","n","st"}`; tour `{"c","v","d"}`; menu `{"p","n","k"}`; release; carousel slides |
| `shade` | 0–0.8 | darkens the background |
| `dust` | true / false | dust texture over solid backgrounds |
| `tex` | `dust grain toner burn paper scan dots noise xerox riso lines crt vhs grid fold scratch stipple canvas` | a texture over the background, under the type; the darkening ones flip to light specks on dark posts |
| `pad` | `{"artists": 2, "logo": -1}` | per-group block padding steps (0 = the system's 7 px; each step ±35 %, −3 = no padding). The builder sets it by clicking a block |
| `bg: "maze"` + `mazePal` | `orange violet night ice lime` | THE MAZE blocks and blurred colour field behind any template |
| `bg` light fields | `pstreak lstreak estreak istreak` · `pblue pdeep plime bstreak bvortex bfog bglitch bgrain` · `lvortex pfog lfog ifog` · `dglitch mglitch lgrain egrain` | round 7: shapeless light loops from the reference posters (`assets/js/fields.js`) |

## Adding a new artist photo
Save it as `assets/img/<slug>.jpg` (4:5 or taller, ≥1400 px wide, head in the top third), add one line to `PHOTOS` in
`assets/js/templates.js`, then use `"photo": "<slug>"`. Use the artist's approved press photo only; never generate faces.

## Making a new animated background
Loops are made with Higgsfield (model MiniMax H3, 2K, 10 s, aspect 3:4) with **the same still as start frame and end frame**,
prompt: "Seamless looping ambient background… very slow, smooth, calm motion. Locked-off static camera, no zoom, no pan,
no cuts. No text, no objects, no people. The last frame returns exactly to the first frame." Then check the seam (first vs
last frame PSNR ≥ 30 dB; if lower, crossfade the last second into the first), and export `assets/video/<id>.mp4` (810×1080),
`assets/video/<id>.jpg` (first frame) and `downloads/backgrounds/minimal-effort_loop_<id>_master-1440x1920.mp4`.
The Shader shape loops (glass orb, chrome ring, …) were removed on 2026-12-04 at the owner's request: don't bring shapes back as backgrounds (old keys map to light fields via `RETIRED` in templates.js). Light fields (streaks, prism blues, fog, vortex, glitch, grain — no shapes) come from `assets/js/fields.js`: `node tools/render-fields.mjs [prism-blue,…]`. Register a loop in `BACKGROUNDS` (templates.js) with its family (Chrome, Prism, Film, Brand light or a light-field family); the renderer picks it up from there. A new loop must look like it belongs to one of those families. Paid generation needs the owner's go-ahead.

## Brand rules you must not break
- Type: ABC Normal Heavy for display (tracked in), IBM Plex Mono uppercase for labels, Manrope for long text. Never anything else.
- Colour: Midnight #14141A, Ice White #F5F6FC, Lime #B4F152, Lilac #A79BEE. One accent per piece. No white or Lime text on Lilac.
- Logos: three of ours, all in `assets/logo/`: the **ME** mark, **MINIMAL EFFORT** (wordmark) and **MNML EFFRT** (condensed, with or without its square). Event and partner logos (THE MAZE, ORIGIN, SBCLTR) only as given. Don't stretch, don't rotate, no shadows or glows. On white or Ice the wordmark is black. The old bar mark (IIIE) is retired.
- Label blocks hug their words: one block per line, never stretched to full width; stacked lines touch; the text sits in the middle with the same padding on all four sides.
- THE MAZE has its own flyer (`maze`): don't dress a Minimal Effort lineup as THE MAZE. Its display type is 403 Quzie (in `assets/fonts/quzie/`), Saira Stencil One if the files are missing. 403 Quzie may also set any `poster` (`font`).
- Copy: names, dates, places. No exclamation marks, no emoji, no hype words.
- FLOAT and Clinic are on hold until their logos exist: don't make posts for them.
- Motion: backgrounds move. Type either holds still or uses one of the eleven `anim` looks (build, hold, clear within the loop). No other text animation without asking.
- Centring: label blocks get optical padding after render (`balanceTracking` in `hydrate.js`): the letters, not just the block, sit on the centre line. Check with `node tools/dev/centre.mjs <dir> all` (renders the type layers) and measure the ink.
- Label blocks: `labelBoxes` (in `hydrate.js`) gives every label block the same padding, 7 px on a 1080 post whatever the text size, less its own first/last letter side space. In left/right stacks every block hangs out by that padding, so the letters sit on the margin AND the block edges line up 7 px outside it; big names get a tight box. Full-width words (`data-fit="w"`) fill margin to margin with the box 7 px outside.
- Margins: `opticalMargins` (also in `hydrate.js`) shifts each line by its first/last letter's side space so the letters land exactly on the margin (big type starts several px in otherwise); full-width lines grow a touch so the ink touches both margins; filled boxes inside the page keep their box edge. Audit every layout with `node tools/dev/align.mjs <out.json>` (ink of every line against the margins and the centre line).
- Rows: when you add examples to the guidelines, every group fills whole rows of four (`build-examples.mjs` checks).
- Story safe zones: nothing important in the top 250 px or bottom 340 px.

## Files
- `index.html` — the brand guidelines (open via `npm run serve`). Every example on it opens in the builder when clicked. `downloads/minimal-effort-brand-guidelines.pdf` — same, as PDF.
- `builder.html` — template builder. `render.html` — render surface used by the CLI.
- `assets/js/templates.js` — the template engine (single source of truth). `assets/css/templates.css` — template styles.
- `assets/js/compose.js` — round-5 compositions (poster, timetable, tour, menu, release, slide), colourways, shapes. `assets/js/fx.js` — the background lab (effects). `assets/js/hydrate.js` — fits the adaptive text and draws effects after render.
- `assets/js/live.js` — keeps the guidelines page light on phones: videos load and play only on screen, far-away flyers are taken down and redrawn. Any new `<video>` on the page goes through it (use `data-src`, no `autoplay`); previews use `preview(spec, w, { lazy: true })`.
- `assets/js/xport.js` — the builder's file writers: transparent `.mov` (PNG frames), stored zip, unzip. `tools/spec-file.mjs` — reads a spec or a builder copy for the renderers. `tools/fetch-media.mjs` — downloads the git-ignored MP4s, zips and source files from the release (`npm run fetch-media`).
- `tools/render.mjs` — PNG/MP4 renderer. `tools/render-anim.mjs` — MP4 for animated type and moving effects. `tools/render-shaders.mjs` — shader loops. `tools/build-mockups5.py` — street / party mockups. `tools/build-logos.mjs`, `tools/build-kit.mjs` — rebuild downloads. `tools/examples/*.json` — example specs.
- `downloads/` — every asset, also zipped.

## Builder behaviour worth knowing (round 7)
- A link from the guidelines (or a pick in the album) loads through `resolve()` in templates.js: the same per-template
  defaults the renderer uses (background, logos, poster preset), so the builder shows exactly the example that was clicked.
- Click any part of the flyer: an inspector opens beside it (edit the words → jumps to the field with the line selected;
  size; padding; logos: swap, size, add, upload, remove; background: change) and the matching control scrolls into view.
- Uploaded photos, backgrounds, effect sources and logos are kept in the browser (IndexedDB) and listed under Photo as
  "your uploads"; they come back after a reload. They never leave the browser.
- When the background already is the photo (Photo, or Photo + effect on it), a template's own photo frame is dropped, so
  the photo never shows twice. Just announced follows the background: full photo, effect, or a framed photo over a loop,
  colour or the MAZE field.

## Builder behaviour worth knowing (round 8, 2026-12-04)
- The panel folds: click a group's title (Template, Format, Words, Motion and Background start open; the rest remember
  your choice in this browser). Background families are drop-downs that open on the one in use.
- Export menu (top right) replaces the old row of buttons; "Copy spec" and "Copy agent request" are gone (Send a copy
  carries the spec now). Transparent exports leave out the background, the darkening and the texture on top.
- Recording runs frame by frame (html-to-image), about 10–15 frames a second: a 10 s MP4 takes about a minute; a set of
  4 sizes × MP4 + .mov about 8–10 minutes. The strip under the top bar shows progress and has Stop (a set keeps what is done).
- MP4 needs WebCodecs H.264 (Chrome, Edge, Safari 17+ on a computer). The transparent .mov and the PNG sequence work in any browser.
- Versions live in this browser only: clearing site data deletes them. Send a copy of anything worth keeping.

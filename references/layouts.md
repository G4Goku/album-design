# Layouts

Contents: tiles, mosaics, centre rule, backgrounds, sharp on sharp, choosing, inventing, layer reference. Read `style-guide.md` and `patterns.md` first.

## Tiles

Build most pages with one `tiles` layer. `split` describes the block:
- `|` puts parts side by side, `/` puts them under each other. `/` separates rows: `1|1/1|1|1` is two photos over three.
- A number is a share of the space. Brackets split a part again: `2/1(1|1|1)` is one large photo over three small; `1.6|1(1/1/1)` is one tall photo beside three stacked.
- Cells count from 0 in reading order. `cells` changes one: `{"2":{"bw":true}}`, `{"4":{"inset":0.3}}` (smaller, in white), `{"1":{"opacity":0.3,"label":{"text":"BRIDE","size":22}}}` (faded tile with a word), `{"0":{"kind":"rect","color":"deep"}}` (colour tile, takes no photo).

```json
{"kind":"tiles","box":[50,0,50,100],"pad":[0.9,1.2,0.9,1.2],"split":"1(1|1|1)/2(1(1/1)|2)","ids":["P0001","P0002"]}
```
Leave out `pad` for a full page, use the margins in the style guide for a framed one. `gap` is set by page shape; give `"gap":0` for photos that should touch.

Choose the split from the photos: count them, pick the main one, note which are tall or wide, then size the tiles to suit. Change the numbers of a starter freely.

## Mosaics

For steps, pinwheels and tiles that leave the block, which splitting a rectangle cannot make, use one `mosaic` layer per page. Each cell is `[x, y, width, height]` in percent of the spread, plus options if needed. Draw neighbours edge to edge: the gap is cut where cells touch, and only there.

```json
{"kind":"mosaic","cells":[[1.6,0,21.4,30],[23,8.8,21.4,21.2],[1.6,30,42.8,40],[1.6,70,21.4,30,{"opacity":0.35}],[23,70,21.4,22,{"kind":"rect","color":"soft"}]],"ids":["P0001","P0002","P0003","P0004"]}
```
Cells must not overlap each other. A cell that starts at y 0 or ends at y 100 runs off the page.

## The centre rule

The fold is at x = 50. A framed photo or tile ends at or before 50, or starts at or after 50. This includes every cell of a grid: give each page its own grid. Three equal photos in a row always put one on the fold, so use two per page, or three on one page.

## Backgrounds: free to cross and to lie under photos

A background is a photo that carries the leaf while others sit on it. Give it `"backdrop": true`. It may cover both pages, cross the fold and lie under any number of photos. The `scene` layouts are examples, not a closed list: invent others from what the photo offers.

| Kind | How |
|---|---|
| Scene | Sharp photo over both pages, main people on one page, frames on the empty part of the other |
| Darkened scene | The same with a shade under the frames: `{"kind":"rect","box":[0,0,60,100],"color":"#000000","opacity":0.7,"fade":{"side":"right","size":55}}` |
| Melting | Covers 60 to 75% of the leaf and fades into paper or a deep colour (`fade`) |
| Pale | `opacity` 0.2 to 0.4 under one page or both: flowers, cloth, water, crowd, a giant face |
| Black and white | `bw`, often with `opacity` 0.5 to 0.7, under a colour frame |
| Band or roof | Across both pages with paper above or below, or with tiles under it |

What must hold:
1. **No face on the fold, none covered.** The check blocks it. Move the crop with `focus` and `zoom`, or make the background cover less of the leaf.
2. **The photo has room.** Look for one large calm part: water, sky, wall, dark trees, blurred lights. Frames go there and nowhere else.
3. **It is large enough.** Below 130 DPI is blocked and below 200 warned. A leaf 30 in wide needs a photo about 6000 px wide; with a smaller one use a melting background.
4. **It belongs.** Same place, same light or same outfit as the frames on it.
5. **It runs off the page, fades or is pale.** A plain framed photo on the centre is still wrong.

**Colour splash and split.** `{"kind":"photo","again":true,...}` directly after a photo shows that same photo once more in exact register, with its own `bw`, `mask`, `tone` or `opacity`; it takes no photo of its own. Base `"bw":true` plus `{"kind":"photo","again":true,"bw":false,"mask":"M0 24C...Z"}` gives colour inside a shape. Draw the edge with an `svg` layer of the same `box`, `"stretch":true` and the same path. Draw the path for the photo every time: if people stand high, arch it over their heads (`M0 74C16 70 20 17 46 17C72 17 76 62 100 90V100H0Z`). The check does not see where the line runs: look at the page.

**Two photos that melt.** Lay the second over the first by 10 to 20% of the page and fade only the second (`"fade":{"side":"top","size":20}`), both with `backdrop`. If both fade, the paper shows as a pale stripe.

Two touching photos read as one piece with `"gap":0,"round":0.18` on `tiles`: only the outer corners are rounded. White lines round frames (`mat` 0.03 to 0.07) help on busy backgrounds. Text on a scene is white, short, and in the darkest calm part.

A background on about one leaf in three keeps it special; the check warns above 40% crossing the fold. Never the same treatment twice in a row.

## Sharp on sharp: two spreads at most

A framed photo lying on another framed photo is not the studio's taste. Never cascade corners or scatter small photos on a large one to fit more in: use more tiles. If the user asks for more, set `"maxOverlaps"` in `album.json`.

## Choosing

`layouts.mjs list [--photos N] [--group NAME]` shows all starters with their purpose; add `--pattern NAME` to search by idea. Start with the `studio-` groups, which are real leaves from the studio's albums, then `tile`, `band`, `column` and `portrait`. Others: cover (only if asked for), hero, pair, sequence, grid, panorama, family, shape, type, crossing, overlap; and `child`, `rite`, `gather` for other functions.

On wide pages (30x12, 32x12) look at the `b`, `c`, `e` and (for the couple) `d` layouts first, on tall ones (24x16, 24x15) at the `a` layouts, and `f` for couple, bride and groom.

| Moment | Try |
|---|---|
| First leaf of an event | f02-names-upright-beside-slice, e02-eight-poses-two-words, e09-place-with-line, e28-new-day-title, c02-triptych-on-dark, c18-decor-four-welcome-six, c30-card-on-colour, c35-three-even-title-column, b16-tinted-columns, b37-decor-wide-gaps, a07-field-ghost-band, a11-steps-word-gap, a43-venue-story, caption-place, portrait-set, tile-frame-tall-three, hero-facing-frame |
| Couple session | f03-framed-on-colour-then-close, f04-nine-with-colour-heart, f05-two-poses-over-hands, f07-colour-then-dark-room, f15-tinted-page-and-near, f16-walk-close-and-lifted, f17-frame-on-melting-foot, f19-two-embraces-one-light, f20-four-on-open-sky, f21-title-in-sky-and-melted-pair, f23-deep-edge-and-open-page, f27-walk-and-under-the-tree, f28-loose-corners-and-haze, e04-long-shot-and-tall, e16-large-words-pair, e17-three-over-pale, e23-two-thirds-and-small, e27-two-full-pages, e38-three-from-the-close-up, e39-word-on-foot, e51-far-photo-eight-close, d02-four-tall-touching, d03-four-near-far, d04-three-cards-on-foot, d10-near-and-far-in-two-tones, d12-colour-wave, d13-leaf-corners-and-double, d15-triptych-rounded-tint, d20-four-over-two-strips, d21-portrait-melts-in, d22-dark-embrace-and-two, c09-four-frames-one-light, c17-dark-scene-colour-pair, c26-big-and-smaller, c28-glass-title-band, c43-close-pair-calm-page, c46-four-beats-two-scales, c48-four-in-turn, c57-frosted-bands, c60-touching-on-half-field, b02-touching-couple, b03-slits-on-colour, b04-touching-pair-and-full, b32-touching-pair-framed-full, b35-touching-and-rounded, b40-frame-and-film, b42-small-pair-two-giants, b43-film-four, scene-rounded-pair, scene-melts-to-paper, scene-half-and-stairs, a02-pale-page-block, a03-hang-under, a04-ghost-strip-tall, a05-corner-drift, a44-same-pose-two-scales, a56-couple-foot, col-two-and-full, col-full-and-pair, portrait-set, seq-four-columns, strip-foot-columns, field-half |
| Bride, groom | f06-bride-page-groom-page, f08-groom-and-pale-bride, f09-colour-edge-and-quiet, f18-face-and-wide-in-white, f22-haze-and-face, f24-one-wall-three-poses, f25-whole-then-near, f26-sky-into-paper-and-near, e03-groom-and-bride-set, e10-giant-smile-two-frames, e29-words-column-and-portrait, d05-keyline-over-three, d11-colour-split-and-cut-corners, c04-three-bands-and-sisters, c07-portrait-eyes-strip, c36-name-strip-over-portrait, c52-groom-poses-half-field, b05-detail-melts-across, b13-calm-photo-carries-pair, b15-rounded-on-colour, b36-scene-with-slits, scene-giant-portrait, a06-ghost-crown, a27-portrait-steps, a33-portrait-band, a42-window-word, a57-bride-hang, portrait-set, portrait-tint-names, portrait-tint-four, portrait-groom, col-squares |
| Getting ready, home, prayer | e05-prayer-and-titled-family, e06-four-and-pale-moment, e08-leaving-on-colour, e30-family-altar-and-six, d06-rounded-between-full, d07-mirror-shapes, c03-rounded-family, c08-prayer-with-slivers, c37-lead-pair-and-hanging, c38-parents-and-six, b06-full-and-framed-columns, b07-lead-and-seven, b09-contact-strip-steps, a28-hanging-family, a32-lamp-and-offerings, tile-frame-six, tile-inset-cell, tile-masonry, col-tall-mat-tall |
| Arrival, car, entry | e11-wide-to-fold-and-three, e32-cars-edge-to-edge, e33-closed-wall-six, c10-prayer-portrait-arrival, c11-shifted-row-shaded-foot, c39-gate, c40-wide-tint-column-three, c51-six-three-two, b10-broken-cell, b21-crowd-and-four, a45-field-inserts, a58-homecoming, col-dense-car, col-rhythm-framed-full, tile-col-and-hero |
| Ritual in steps | f10-two-tall-two-and-one-below, f12-rite-in-seven, f13-low-over-high-and-pair, e12-keyline-column, e13-two-beats-one-place, e14-four-and-signing, e34-colour-to-shadow, e35-rows-on-pale-hands, e36-growing-columns, d08-lens-and-half-round, d09-garland-turn, c12-hands-between-rows, c15-four-steps-and-group, c19-four-columns-breathing, c41-colour-pillars, c42-detail-strip-edge-to-edge, c44-vertical-words-pillar, c47-crowning-and-communion, c49-register-and-field, b17-edge-strip-pinwheel, b18-three-beats-portrait, b19-words-in-strip, b20-four-in-a-band, b22-hand-strip-across, b23-inset-corner-weighted-four, a34-pinwheel-motif, a35-checkerboard, a36-ritual-two-and-one, a37-eyes-above, a46-lamp-between, a47-two-towers, strip-ritual, strip-rows, tile-seven-and-hero, tile-square-and-band, band-small-to-large, field-four-steps |
| Offerings, blessings, sweets | e18-decor-dance-entry, e19-detail-in-colour-card, e20-four-two-and-words, e41-candles-interlock, c14-lead-low-and-nine, c20-cake-seven-and-corner-lead, c31-card-lead-over-three, c33-shrinking-columns, c53-lead-with-pillar, b11-rows-and-tall-lead, b12-same-frame-two-grids, b14-column-rhythm, a13-quilt-and-aside, a14-staircase, a50-feeding-rows, tile-nine-and-hero, tile-step-up, tile-steps-dense |
| One unforgettable frame | f11-edge-and-deep-paper, f14-slim-bar-and-two-bands, f29-stage-and-small-glance, e21-matted-on-half-colour, e50-frames-both-sides, d17-wide-scene-and-hands, d18-macro-ground, c45-frames-on-pale-bouquet, c50-pale-altar-under-groups, b08-three-and-breath, b47-colour-on-grey-scene, a09-melt-down, a25-two-moods, scene-alone, scene-melts-to-colour, a39-far-and-near, a52-breath, hero-facing-frame, hero-deep-mat, pair-half-and-half |
| Close family | e07-two-leads-with-smalls, e15-tall-then-band, e22-two-families, e31-four-and-slipped-joint, e37-altar-band, e42-four-wide-families, c05-one-and-turned-rows, c13-stacked-on-tint-two-tall, c16-full-and-edge-pair, c21-ritual-pair-and-two-wides, c22-tall-and-pinwheel, c25-couple-then-relatives, c29-pair-and-pyramid, c32-four-and-one-to-edge, c58-full-and-interlock, b24-split-heights-and-group, b25-large-and-edge-pair, b39-group-on-dark, b41-grid-and-side-column, a10-frame-and-tower, a12-low-high, a23-one-tile-up, a38-shared-joint, a40-sink-group, a48-stage-from-behind, a49-wide-wall, caption-under, tile-groups-four, tile-lead-three, tile-two-frames, tile-offset-columns, band-altar |
| Friends, dance, games | d14-friends-posed-laughing, c34-framed-full-three-two, b38-cake-and-crowd, b45-guest-clusters, b46-hanging-clusters-band, a08-groups-and-portrait, a17-hugs-many, a19-pinwheel-micro, a24-dance-steps, a26-frame-tower-friends, a29-hero-corner, a41-glance-and-pair |
| Farewell, homecoming | e48-farewell-and-pale-verse, e49-three-two-and-two-two, c27-four-then-eleven, c59-inset-centres, c61-one-wall-fifteen, b33-full-five-framed-seven, b34-nine-and-eleven, a59-farewell |
| Stage families | e24-wall-nineteen, e25-belt-and-pillar, e26-big-foot-big-corner, e43-lead-and-tapering-row, e44-cross-block-and-nine, e45-wall-eighteen, e46-crossed-weights-and-nine, e47-belt-and-corner, c06-two-three-three-two, c23-five-full-six-framed, c24-white-page-dark-page, c54-centred-block-hanging, c55-large-block-small-block, c56-two-three-three-two-off, b26-mirrored-fours, b27-small-column-tall-right, b28-nine-and-four, b29-two-bands-inset-heart, b30-five-and-eight, b31-full-eight-framed-eight, b44-column-off-and-frame, a20-shifting-joints, a21-families-line, a31-two-ladders, a51-families-dense, a53-roof-and-rooms, a54-roof-uneven, tile-mirror-mosaic, tile-interlock, family-wall-12, family-wall-18 |
| A great place: temple, pond, beach, hall | d16-lens-over-fold, d19-night-scene-rounded-frame, d23-scene-from-dark-pair, scene-alone, scene-letterbox, scene-roof, scene-film-strip, scene-window |
| Decor, jewellery, food | e40-hall-in-interlock, grid-details, strip-thin-details, strip-three-bands |
| Pause, text | portrait-text-column, pair-half-and-half |
| One child, a rite, guests | the `child`, `rite` and `gather` groups |

Match box shape to photo shape. On 30x12 a page is wider than tall, so a full page crops a vertical portrait hard; on 24x16 a page is a portrait. When a vertical photo loses too much, use a tall column or a frame.

## Inventing (about one spread in six)

Stay in the studio's grammar: tiles, aligned edges, white space. Invent by taking a pattern from `patterns.md` to photos it was not used for, by joining two patterns, or by changing proportions; set `"pattern":["stair"]` on the spread so the check can judge variety. Start from the photo:
1. **Find its line.** A gaze, an arm, a pallu, a staircase. Place the next photo where that line lands.
2. **Find its empty space.** Text goes there, or leave it empty. Extend an empty wall or sky into a colour field sampled from it.
3. **Borrow from the place.** Temple steps become stepped frames, church windows become arches, a doorway becomes a narrow slit.
4. **Push scale.** One thing much larger than expected and one much smaller, about 5 to 1.
5. **Leave something out.** One small framed photo with wide white margins is a strong page. Never a page without a photo.

Before keeping it: is there one hero? Do edges align to at most three vertical and three horizontal lines? Would it still work without the decoration? If it needs decoration, change the photos.

Avoid: tilted photos, drop shadows, overlapping corners, more than one special shape per spread, more than three fonts, and gaps that are nearly but not exactly equal.

## Layer reference

A spread file: `{"type":"spread","layout":"custom","bg":"soft","layers":[...]}`. Types: `spread`, `cover-front`, `cover-back`. Later layers sit on top.

`box` is `[x, y, width, height]` in percent of the whole spread (fold at x = 50). `pad` is inches trimmed off that box, one number or `[left, top, right, bottom]`. A box that touches an edge is extended into the bleed automatically. Colours are hex or palette names.

| kind | fields |
|---|---|
| `photo` | `id`, `box`, `pad`, `focus` [x,y] 0 to 1 in the photo, `zoom` 1+, `bw`, `opacity` (under 0.5 counts as a ghost), `radius` in, `mat` in + `matColor`, `fade` {side,size} or a list, `mask` `circle` `ellipse` `arch` or an SVG path in a 100x100 space, `tone` {brightness,saturation}, `backdrop` and `detail` (see the centre rule), `again` (see backgrounds), `corners` [top left, top right, bottom right, bottom left] in |
| `grid` | `box`, `pad`, `rows` [3,3] or weights [[2,1],[1,2]], `rowHeights`, `gap` in, `ids`, `fit:"justified"` to size cells by photo shape (use for groups), `cells` {"4":{...}} to change one cell. For groups; use `tiles` for the rest |
| `tiles` | `box`, `pad`, `split`, `ids`, `gap` in, `cells` (with `inset`, `label`), `mat` in + `matColor` round the whole block, `round` in for its outer corners only; photo fields apply to every tile |
| `mosaic` | `cells` [[x,y,w,h,{options}],...], `ids`, `gap` in; options as for `tiles` cells |
| `rect` | `box`, `color`, `opacity`, `radius`, `corners`, `mask` `circle` or `ellipse`, `fade` (a shade that dies away), `forText` in a starter: left out with the words it carries |
| `frame` | `box`, `pad`, `color`, `weight` pt, `radius` in |
| `text` | `text`, `box`, `font` title/script/body or a font key, `size` pt, `color`, `align`, `valign`, `leading`, `tracking` em, `upper`, `vertical` |
| `svg` | `box`, `svg` markup, `viewBox`, `color` (currentColor), `opacity`, `stretch` fills the box and the bleed (for lines and shapes that follow a photo) |

Without `focus`, the crop keeps the main faces and leaves room for hair. Set `focus` when the check reports a cut face or the framing feels off.

Deliberate exceptions, used rarely: `cropOK:true` when a face is meant to be cropped (hands, eyes, someone at the edge); `allowRepeat:true` when a photo must appear twice.

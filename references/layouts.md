# Layouts

Contents: tiles, centre rule, overlaps, choosing, inventing, layer reference. Read `style-guide.md` first.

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

## The centre rule

The fold is at x = 50. A photo's box ends at or before 50, or starts at or after 50. This includes every cell of a grid: give each page its own grid. Three equal photos in a row always put one on the fold, so use two per page, or three on one page.

**The exception: a designed crossing.** Something soft may travel over the fold when the crossing is itself the idea. There is no fixed recipe: invent a new one for each album. What must hold:
1. The crossing photo has `"backdrop": true` and is soft: it fades, is faint (`opacity` 0.6 or less), or is a black and white shape or band that runs off the page. A plain framed photo on the centre is never a crossing, even in black and white.
2. The middle stays calm. No sharp main photo and no face, hand gesture or ritual object there.
3. Everything sharp keeps to its own page.

Ways to cross, as a start: two photos melting into each other (cross-melt), a ground line of detail (cross-ground), a hand drifting over with a photo on its empty end (overlap-soft-crossing, which also counts as an overlap). Others to invent: a saree border as a band, a garland curve, reflections.

One or two crossings in an album at most, or none.

Best sources: hands, cloth, borders, jewellery, sky, foliage. Bright, simple photos work; dark ones turn to flat grey. If the subject is not a face but blurred bystanders are detected, look at it, then add `"detail": true`.

Colour blocks may cross the fold. A single photo across the whole spread is not used, even without people.

## Overlaps: two spreads at most

A photo lying on another photo, sharp or faint, is a rare accent. The check blocks an album with more than two such spreads. Use one only when the photo underneath has a large empty part (still water, plain wall, dark trees) and the top photo fits inside that part, or for a designed crossing. Never cascade corners, scatter small photos on a large one, or fill a page this way to fit more photos: use more tiles.

Starters: overlap-calm-photo, overlap-faint-portrait, overlap-soft-crossing. If the user asks for more, set `"maxOverlaps"` in `album.json`.

## Choosing

`layouts.mjs list [--photos N] [--group NAME]` shows all starters with their purpose. Use mainly `tile`, `band`, `column` and `portrait`, which come straight from the studio's albums. Others: cover (only if asked for), hero, pair, sequence, grid, panorama, family, shape, type, crossing, overlap; and `child`, `rite`, `gather` for other functions.

| Moment | Try |
|---|---|
| First leaf of an event | caption-place, portrait-set, tile-frame-tall-three, hero-facing-frame |
| Couple session | col-two-and-full, col-full-and-pair, portrait-set, seq-four-columns, strip-foot-columns, field-half |
| Bride, groom | portrait-set, portrait-tint-names, portrait-tint-four, portrait-groom, col-squares |
| Getting ready, home, prayer | tile-frame-six, tile-inset-cell, tile-masonry, col-tall-mat-tall |
| Arrival, car, entry | col-dense-car, col-rhythm-framed-full, tile-col-and-hero |
| Ritual in steps | strip-ritual, strip-rows, tile-seven-and-hero, tile-square-and-band, band-small-to-large, field-four-steps |
| Offerings, blessings, sweets | tile-nine-and-hero, tile-step-up, tile-steps-dense |
| One unforgettable frame | hero-facing-frame, hero-deep-mat, pair-half-and-half |
| Close family | caption-under, tile-groups-four, tile-lead-three, tile-two-frames, tile-offset-columns, band-altar |
| Stage families | tile-mirror-mosaic, tile-interlock, family-wall-12, family-wall-18 |
| Decor, jewellery, food | grid-details, strip-thin-details, strip-three-bands |
| Pause, text | portrait-text-column, pair-half-and-half |
| One child, a rite, guests | the `child`, `rite` and `gather` groups |

Match box shape to photo shape. On 30x12 a page is wider than tall, so a full page crops a vertical portrait hard; on 24x16 a page is a portrait. When a vertical photo loses too much, use a tall column or a frame.

## Inventing (about one spread in six)

Stay in the studio's grammar: tiles, aligned edges, white space. Invent by changing proportions. Start from the photo:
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
| `photo` | `id`, `box`, `pad`, `focus` [x,y] 0 to 1 in the photo, `zoom` 1+, `bw`, `opacity` (under 0.5 counts as a ghost), `radius` in, `mat` in + `matColor`, `fade` {side,size} or a list, `mask` `circle` `ellipse` `arch` or an SVG path in a 100x100 space, `tone` {brightness,saturation}, `backdrop` and `detail` (see the centre rule) |
| `grid` | `box`, `pad`, `rows` [3,3] or weights [[2,1],[1,2]], `rowHeights`, `gap` in, `ids`, `fit:"justified"` to size cells by photo shape (use for groups), `cells` {"4":{...}} to change one cell. For groups; use `tiles` for the rest |
| `tiles` | `box`, `pad`, `split`, `ids`, `gap` in, `cells` (with `inset`, `label`), `mat` in + `matColor` round the whole block; photo fields apply to every tile |
| `rect` | `box`, `color`, `opacity`, `radius`, `mask` |
| `frame` | `box`, `pad`, `color`, `weight` pt, `radius` in |
| `text` | `text`, `box`, `font` title/script/body or a font key, `size` pt, `color`, `align`, `valign`, `leading`, `tracking` em, `upper`, `vertical` |
| `svg` | `box`, `svg` markup, `viewBox`, `color` (currentColor), `opacity` |

Without `focus`, the crop keeps the main faces and leaves room for hair. Set `focus` when the check reports a cut face or the framing feels off.

Deliberate exceptions, used rarely: `cropOK:true` when a face is meant to be cropped (hands, eyes, someone at the edge); `allowRepeat:true` when a photo must appear twice.

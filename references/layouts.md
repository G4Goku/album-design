# Layouts

Contents: choosing, inventing, layer reference.

## Choosing

`layouts.mjs list [--photos N] [--group NAME]` shows all starters with their purpose. Groups: cover, opener, hero, pair, sequence, grid, panorama, shape, family, type, closing.

| Moment | Try |
|---|---|
| New event | opener-title-hero, opener-colour-field, opener-panorama |
| One unforgettable frame | hero-two-thirds, hero-cinema, opener-panorama |
| Portraits | hero-facing-frame, pair-full, pair-offset, hero-deep-mat |
| Ritual in steps | seq-film-band, seq-triptych, grid-hero-left |
| Couple playing, walking, dancing | seq-four-columns, seq-steps, shape-sweep |
| Decor, jewellery, food | grid-details, pano-stack |
| Family stage | family-lead, family-wall-12, family-wall-18, family-two-big |
| Pause | type-monogram, closing-small, pair-half-and-half |

Match box shape to photo shape. On 30x12 a page is wider than tall, so a full page crops a vertical portrait hard; on 24x16 a page is a portrait. When a vertical photo loses too much, use a tall column or a frame.

## Inventing (a quarter of the album or more)

Start from the photo, not the grid:
1. **Find its line.** A gaze, an arm, a pallu, a staircase. Place the next photo where that line lands.
2. **Find its empty space.** Text or a small inset goes there. Extend an empty wall or sky into a colour field sampled from it.
3. **Borrow from the place.** Temple steps become stepped frames, church windows become arches, a doorway becomes a narrow slit.
4. **Push scale.** One thing much larger than expected and one much smaller, about 5 to 1.
5. **Leave something out.** An empty page beside a tiny photo is a strong page.

Before keeping it: is there one hero? Do edges align to at most three vertical and three horizontal lines? Would it still work without the decoration? If it needs decoration, change the photos.

Avoid: tilted photos, drop shadows, more than one special shape per spread, more than three fonts, and gaps that are nearly but not exactly equal.

## Layer reference

A spread file: `{"type":"spread","layout":"custom","bg":"soft","layers":[...]}`. Types: `spread`, `cover-front`, `cover-back`. Later layers sit on top.

`box` is `[x, y, width, height]` in percent of the whole spread (fold at x = 50). `pad` is inches trimmed off that box, one number or `[left, top, right, bottom]`. A box that touches an edge is extended into the bleed automatically. Colours are hex or palette names.

| kind | fields |
|---|---|
| `photo` | `id`, `box`, `pad`, `focus` [x,y] 0 to 1 in the photo, `zoom` 1+, `bw`, `opacity` (under 0.5 counts as a ghost), `radius` in, `mat` in + `matColor`, `fade` {side,size} or a list, `mask` `circle` `ellipse` `arch` or an SVG path in a 100x100 space, `tone` {brightness,saturation} |
| `grid` | `box`, `pad`, `rows` [3,3] or weights [[2,1],[1,2]], `rowHeights`, `gap` in, `ids`, `fit:"justified"` to size cells by photo shape (use for groups), `cells` {"4":{...}} to change one cell |
| `rect` | `box`, `color`, `opacity`, `radius`, `mask` |
| `frame` | `box`, `pad`, `color`, `weight` pt, `radius` in |
| `text` | `text`, `box`, `font` title/script/body or a font key, `size` pt, `color`, `align`, `valign`, `leading`, `tracking` em, `upper`, `vertical` |
| `svg` | `box`, `svg` markup, `viewBox`, `color` (currentColor), `opacity` |

Without `focus`, the crop keeps the main faces and leaves room for hair. Set `focus` when the check reports a cut face or the framing feels off.

Deliberate exceptions, used rarely: `cropOK:true` when a face is meant to be cropped (hands, eyes, someone at the edge); `allowRepeat:true` when a photo must appear twice.

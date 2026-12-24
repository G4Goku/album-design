# Layouts

Contents: centre rule, stacking, choosing, inventing, layer reference.

## The centre rule

The fold is at x = 50. A photo's box ends at or before 50, or starts at or after 50. This includes every cell of a grid: give each page its own grid. Three equal photos in a row always put one on the fold, so use two per page, or three on one page.

**The exception: a designed crossing.** Something soft may travel over the fold when the crossing is itself the idea. There is no fixed recipe: invent a new one for each album. What must hold:
1. The crossing photo has `"backdrop": true` and is soft: it fades, is faint (`opacity` 0.6 or less), or is a black and white shape or band that runs off the page. A plain framed photo on the centre is never a crossing, even in black and white.
2. The middle stays calm. No sharp main photo and no face, hand gesture or ritual object there.
3. Everything sharp keeps to its own page. A photo stacked on the crossing is welcome, not required.

Ways to cross, as a start: two photos melting into each other (cross-melt), a ribbon of cloth or garland (cross-ribbon), a halo (cross-halo), a ground line of detail (cross-ground), sky or sea fading down (cross-horizon), a hand drifting over with a photo on top (stack-soft-crossing). Others to invent: a saree border as a band, a veil or smoke, an arch shadow, a garland curve, reflections, a faint map of temple steps.

Use a crossing on about one spread in five, and do not repeat the same idea in one album.

Best sources: hands, cloth, borders, jewellery, sky, foliage. Bright, simple photos work; dark ones turn to flat grey. If the subject is not a face but blurred bystanders are detected, look at it, then add `"detail": true`.

Colour blocks may cross the fold. A single photo across the whole spread is not used, even without people.

## Stacking

Stacking shows more photos without shrinking them all. Rules:
- Three depths at most: backdrop, main photo, small photo on top.
- Overlap at corners or edges, by 10 to 25 percent of the smaller photo. Cover only quiet areas, never faces, hands, jewellery or the lamp.
- Photos on top get a thin mat (`mat` 0.07 to 0.12); photos underneath do not.
- Vary size clearly: large, medium, small. Same event and same light within one stack.
- Leave one side of each page open, so the stack looks placed and not scattered. No tilting, no shadows.

Starters: stack-soft-crossing, stack-soft-crossing-5, stack-cascade, stack-corner-insets, stack-ghost-wall, stack-river, stack-hero-and-five, stack-mosaic-crown, stack-field-ladder.

## Choosing

`layouts.mjs list [--photos N] [--group NAME]` shows all starters with their purpose. Groups: cover, opener, hero, stack, crossing, pair, sequence, grid, panorama, shape, family, type, closing, child, rite, gather. The last three were made for baptisms, baby functions and family events, but `rite` and `gather` also suit weddings.

| Moment | Try |
|---|---|
| New event | opener-title-hero, opener-colour-field, opener-soft-panorama |
| One unforgettable frame | hero-facing-frame, hero-page-stack, hero-cinema |
| Many good photos of one moment | stack-cascade, stack-river, stack-hero-and-five, stack-mosaic-crown |
| Portraits | hero-facing-frame, pair-full, pair-offset, hero-deep-mat |
| Ritual in steps | seq-film-band, seq-quartet, grid-hero-left |
| Couple playing, walking, dancing | seq-four-columns, seq-steps, shape-sweep |
| Decor, jewellery, food | grid-details, pano-stack |
| Family stage | family-lead, family-wall-12, family-wall-18, family-two-big |
| One child: name, hands, cradle, months | the `child` group |
| Rite in steps, candle, water, white dress, offering | the `rite` group |
| Food and guests, blessings in words, new house, old photos | the `gather` group |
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
| `photo` | `id`, `box`, `pad`, `focus` [x,y] 0 to 1 in the photo, `zoom` 1+, `bw`, `opacity` (under 0.5 counts as a ghost), `radius` in, `mat` in + `matColor`, `fade` {side,size} or a list, `mask` `circle` `ellipse` `arch` or an SVG path in a 100x100 space, `tone` {brightness,saturation}, `backdrop` and `detail` (see the centre rule) |
| `grid` | `box`, `pad`, `rows` [3,3] or weights [[2,1],[1,2]], `rowHeights`, `gap` in, `ids`, `fit:"justified"` to size cells by photo shape (use for groups), `cells` {"4":{...}} to change one cell |
| `rect` | `box`, `color`, `opacity`, `radius`, `mask` |
| `frame` | `box`, `pad`, `color`, `weight` pt, `radius` in |
| `text` | `text`, `box`, `font` title/script/body or a font key, `size` pt, `color`, `align`, `valign`, `leading`, `tracking` em, `upper`, `vertical` |
| `svg` | `box`, `svg` markup, `viewBox`, `color` (currentColor), `opacity` |

Without `focus`, the crop keeps the main faces and leaves room for hair. Set `focus` when the check reports a cut face or the framing feels off.

Deliberate exceptions, used rarely: `cropOK:true` when a face is meant to be cropped (hands, eyes, someone at the edge); `allowRepeat:true` when a photo must appear twice.

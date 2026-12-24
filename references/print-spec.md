# Print

The export makes 300 DPI, 8-bit sRGB JPGs with the profile embedded, plus one PSD per spread with separate layers.

| Open spread | Trim pixels | With 0.125 in bleed |
|---|---|---|
| 30x12 | 9000 x 3600 | 9075 x 3675 |
| 24x16 | 7200 x 4800 | 7275 x 4875 |
| 24x15 | 7200 x 4500 | 7275 x 4575 |
| 32x12 | 9600 x 3600 | 9675 x 3675 |

## Ask the lab

1. Exact spread size, and whether files should include bleed or be trim size only.
2. Bleed or usual trim loss on each side.
3. Lay-flat or not, and any loss at the fold.
4. Cover size, spine width and wrap. **The skill's covers are flat front and back pages without spine or wrap.**
5. Colour profile (sRGB unless they say otherwise), file naming, upload format.

Set `bleed`, `bleedConfirmed`, `safe`, `gutterSafe` and `coverSize` in album.json from the answers. If the lab wants trim size only, set `bleed` to 0 and keep `safe` at 0.75 or more.

## Published examples (labs differ)

- [RedTree Albums](https://redtreealbums.helpscoutdocs.com/article/60-trim-gutter-and-file-size): sRGB JPG at 300 DPI; about 1/4 in is trimmed; keep bordered photos 3/4 to 1 in from the edge; books that do not lay flat lose 3/4 in of each page in the fold.
- [QT Albums](https://qtalbums.reamaze.com/kb/how-to-design/design-guidelines): sRGB JPG at 300 DPI; borders at least 0.6 in; keep faces off the fold, which wears most.

## What the check blocks

A wrong number of leaves, a leaf or page without photos, events out of order, a cover nobody ordered, more than two spreads with sharp photos lying on other sharp photos, photos crossing the fold (except a soft, designed crossing), under 200 DPI (warns under 300), faces on the fold, cropped, covered or in the trim zone, text near the edge or across the fold, text too small, hidden or low in contrast, a photo used twice, empty slots, unknown fonts.

It cannot judge colour on paper. Suggest one test print before the full order, especially for dark spreads.

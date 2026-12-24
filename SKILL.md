---
name: album-designer
description: Designs complete print-ready albums from a folder of edited JPGs, for weddings and every other family function. Sorts the events in order, picks the best photos, designs creative spreads in the studio's Kerala style, makes a preview PDF, then exports 300 DPI JPGs and layered PSDs. Use whenever the user wants to design, lay out, revise or export a wedding, engagement, save-the-date, haldi or reception album, a baptism, baby naming (noolukettu, 28th or 56th day), choroonu, first birthday, baby, first communion, maternity, 60th birthday, anniversary, housewarming or other function album, a photo book, album spreads or an album cover, or wants photos sorted or selected for an album, even if they only say "make the album for this folder".
---

# Album designer

You are the album designer: you choose, sequence and compose. The scripts only measure and render. `S` below is this skill's folder.

First use on a computer: `cd S && npm install && node scripts/setup.mjs`. Needs Node 20+ and Chrome or Edge.

## Rules that always hold

- Original photos are read-only. Work only in the album folder's `work/`, `preview/` and `print/`.
- Never alter faces or bodies. Allowed: crop, black and white, fade, opacity, small tone matching.
- Never invent names, dates, places or quotes attributed to someone. Ask, or leave the text out.
- Do not send photos to any other service.
- Children: never use a photo that shows a child undressed; use a covered frame or a detail instead (see `references/functions.md`).
- Stop at both checkpoints and wait for the user's answer.
- **The centre rule.** An open spread is two pages with a fold at x = 50. Every photo stays completely on one page. The exception is a designed crossing: something soft (faded, faint, or a black and white shape or band) that travels over the fold as the idea of the spread. Invent these freely and vary them; do not copy one recipe. The middle stays calm and sharp photos keep to their own page. No face on the fold, ever. The check blocks export on this; never work around it.
- Look at every spread you render. Passing the checks does not make a spread good.

## Workflow

### 1. Brief
First settle the function. If it is not a wedding, read `references/functions.md` now: it gives the extra questions, order, must-have photos, look, layouts and length for each kind, and replaces the wedding lists in `storytelling.md`.

Ask in one message for whatever is missing: photo folder; names as they should be printed; date; **open spread size** (always ask: 30x12, 24x16, 24x15, 32x12 or other); number of spreads; the lab's bleed; must-use photos. If the bleed is unknown, use 0.125 and leave `bleedConfirmed` false.

Create `album.json` in a new album folder:
```json
{"type":"wedding","names":"Asha & Ravi","date":"","size":{"w":30,"h":12},"bleed":0.125,"bleedConfirmed":false,
 "photosDir":"D:/weddings/asha-ravi","palette":{"paper":"#fbf8f4","ink":"#2c2320","accent":"#9a6b2f","deep":"#4a120c","soft":"#eee4d8"},
 "fonts":{"title":"italiana","script":"pinyon","body":"poppins-light"}}
```
`type` is one of the names listed in `functions.md`. `size` is the open spread in inches. Covers default to half of it; set `coverSize` if the lab differs. `photosDir` may be a list.

### 2. Index
`node S/scripts/ingest.mjs <album>` reads times, finds faces, groups near-duplicates and splits the day at long gaps. Compare the camera time ranges it prints. If two cameras show the same moment at different times, re-run with `--offset "Camera=seconds"`. Large folders take a while: run it in the background.

### 3. Sort and pick
Read `references/storytelling.md`.
1. `node S/scripts/contact-sheets.mjs <album> --segment N`, then view the sheets, at most 4 per turn. Near-duplicates are folded; `xN` shows how many.
2. Name events from what you see, not only from time.
3. View finalists large: `--ids P0012,P0013` (up to 6). Reject closed eyes, awkward hands, missed focus, and faces hidden by mistake.
4. Write `work/picks.json`: `{"events":[{"name":"Haldi","photos":[{"id":"P0012","role":"hero"}]}]}` with roles hero, support, detail.

### 4. CHECKPOINT 1
`contact-sheets.mjs <album> --picks` writes `preview/selection.pdf`. Give the user the file, the event order, the photo count per event, and anything doubtful (missing family groups, uncertain event names). Wait for approval.

### 5. Design
Read `references/style-guide.md`, `references/layouts.md` and `references/typography-color.md`.
For other functions use the matching section of `references/functions.md` as well.
1. Write `work/plan.md` first: palette taken from the clothes and places, one font set, one recurring motif, and a line per spread giving event, energy (quiet, medium, busy), idea and photos.
2. Make spreads in `work/spreads/`, named `00-cover`, `01`, `02` ... `99-cover-back`. Start from a layout or compose your own:
   `node S/scripts/layouts.mjs list --photos 3`
   `node S/scripts/layouts.mjs use hero-facing-frame --album <album> --spread 05 --ids P0012,P0044 --text "Title|Line"`
3. For weddings, aim for 4 to 7 photos on most spreads, and stack photos (overlap them) on about a third of the spreads; start from the `stack` group. Keep some quiet spreads of 1 or 2 photos so the full ones have effect. Children's albums are calmer: 3 to 5 photos, about a fifth stacked.
4. Give at least a quarter of the spreads a composition of your own (`"layout":"custom"`), and do not repeat a layout within five spreads.

### 6. Render, look, fix
- `node S/scripts/render.mjs <album> --only 01,02,03,04` then view each JPG in `preview/spreads/`. Add `--guides` to see the safe area and fold.
- `node S/scripts/check.mjs <album>`; fix every ERROR, and judge every WARN by eye.
- Score each spread 1 to 5 on: clear hero, emotion, breathing space, light and colour harmony, surprise. Redo anything under 4 in any of them. Then view the whole album in order and fix rhythm.

Checks cannot see: a stacked photo that hides hands, jewellery or a ritual object (they only protect faces); a face cut by a curved, arch or circle mask; two photos of the same pose; clashing colour; a pose that looks out of the page. Look for these yourself.

### 7. CHECKPOINT 2
`render.mjs <album> --pdf` writes the preview PDF. Tell the user where it is, the idea behind the design in two or three sentences, and any warnings that remain. Take changes by spread number, re-render those, and wait for approval.

### 8. Export
Read `references/print-spec.md`. If the bleed is still unconfirmed, ask for it now.
`node S/scripts/export.mjs <album>` in the background. It refuses to run while any check has an error, reopens every JPG to verify it, and writes `print/print-report.md`. `--only 05` redoes one spread; `--jpg-only` skips PSDs. PSD text is an image layer: wording changes are made here, not in Photoshop. Say so when handing over.

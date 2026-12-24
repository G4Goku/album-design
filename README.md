# album-designer

A Claude Code skill that designs print-ready wedding albums from a folder of edited JPGs: it sorts events, picks photos, designs spreads, makes a preview PDF, then exports 300 DPI JPGs and layered PSDs.

## Install

Needs Node 20 or newer, and Chrome or Edge. Clone into your Claude Code skills folder:

```
git clone https://github.com/G4Goku/album-design.git ~/.claude/skills/album-designer
cd ~/.claude/skills/album-designer
npm ci
node scripts/setup.mjs
```

`setup.mjs` downloads the fonts (Google Fonts) and the face detector (OpenCV YuNet). Then type `/album-designer` in Claude Code.

## Where to change things

| To change | Edit |
|---|---|
| Workflow, questions, checkpoints | `SKILL.md` |
| Studio taste, story order, fonts, print notes | `references/` |
| Starter layouts | `layouts/*.json` |
| Print and design checks | `scripts/checks.mjs` |
| Crop, bleed and grid maths | `scripts/lib.mjs` |
| Drawing photos, text and shapes | `scripts/engine.mjs` |
| Sorting, faces, near-duplicates | `scripts/ingest.mjs` |
| JPG and PSD export | `scripts/export.mjs` |

## Try the layouts without photos

Create a folder containing `album.json` with `{"names":"Demo","size":{"w":30,"h":12}}`, then:

```
node scripts/layouts.mjs demo --album <folder>
node scripts/render.mjs <folder> --dpi 50
```

## Known limits

- PSD text is an image layer, not editable type.
- Covers are flat front and back pages, without spine or wrap.
- Checks do not see a face cut by a curved, arch or circle mask.
- Tested on a 35 photo sample; not yet on a full wedding.

Never commit client photos or album folders. `.gitignore` blocks the usual files.

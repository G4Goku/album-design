# Design patterns

The ideas behind the studio's pages, recorded leaf by leaf from delivered albums. A pattern is a reason for a page to look the way it does; a layout is one example of it. Pick the pattern from the photos first, then a layout, then change its proportions to suit.

`node S/scripts/layouts.mjs patterns` lists every pattern with its layouts. `list --pattern rise --photos 5-8` narrows it down. Layouts named `aNN-...` are leaf NN of studio album A (24x16, 58 leaves, haldi to farewell, Hindu wedding). `[tall pages]` marks those made for 24x16 or 24x15; on 30x12 and 32x12 pages are wide, so check that single people still fit, or widen their tiles.

## The patterns

| Pattern | What it is | Use it when | Make it work |
|---|---|---|---|
| `rise` | One tile leaves the block and runs off the top edge; its neighbours start about 9% lower | One photo in a set has more feeling: a kiss, a hug, a lamp lit | One riser per page, usually at an outer or middle column. Needs calm space above the head |
| `sink` | One tile or row runs off the foot | Last or widest photo of a page; a floor under small photos | Never cut feet of a posed family; let floor or saree run out |
| `stair` | Tiles climb or fall in steps, leaving clean white notches | Decor to act, dancing, homecoming, hands to face to figure | Two or three steps. A notch is empty on purpose: leave it or put one word in it |
| `pinwheel` | Four to six tiles turn round a small centre; large photos in opposite corners | A ritual or game with one wide, one tall and several details | The centre is a colour tile, motif or tiny photos |
| `quilt` | Rows whose joints never line up, each row split by the shape of its photos | Families and blessings, 8 to 16 photos | Move each joint at least 4% from the one above. Give wide groups the wide share |
| `band` | Photos meet as one continuous strip or roof over both pages | Portrait set, venue, two very large groups | Split exactly on the fold, never a face near it. Small rooms below, or white |
| `foot` | Different heights, one shared line at 90 to 93%, white under it | A group beside a tall portrait; the same people twice | The line must match exactly on both pages |
| `hang` | Everything hangs from the top edge, white along the foot | Close family at home, bride in poses | Good after several framed leaves |
| `tower` | A column of two running off top and foot, white at both sides | Two beats of one act: giving the saree, posed then laughing | Upper part 36 to 50%, lower larger |
| `scene` | One photo over both pages carries the leaf; frames rest on its calm part, often darkened or melting away | A great place, or a couple with much empty space round them | People on one page, frames on the other, nothing on the fold. See backgrounds in `layouts.md` |
| `underlay` | A pale photo (20 to 45%) under a block or page, sometimes across the fold | Rituals, bride and groom, family rows that need warmth | Same event; the pale face stays free or fully hidden, never half cut. Shift scale: giant pale, small sharp |
| `faint-tile` | A pale photo (25 to 40%) as a tile beside the sharp ones | Fill a corner softly: hands, hair, lamp, flowers, the place | One per page, simple subject, same scene. May be black and white |
| `field` | One small frame or pair on a colour block, often running off the foot | Slow down inside a dense page; first of two beats | Colour from the clothes or stage. The field takes a third of the page or less |
| `checker` | Heavy and light quarters swap corners across the fold | Four steps of a ritual | Two quarters full, two small on colour |
| `micro` | Very small black and white candids beside large photos | Crowd reactions, speeches, details | One fifth of the main photo's width or less, 2 to 3 together |
| `pair-of-moments` | The same people posed, then laughing or looking at each other | Any group with a good second frame | Order: posed first. Make the second larger, or equal in one column |
| `twin-scale` | One pose twice, far in colour and near in black and white, touching | Couple rest | Really different sizes; only once in an album |
| `melt` | A photo fades into the paper and the closer frame follows below it | Parent and child embrace | The frame starts where the fade ends |
| `word-gap` | A missing tile carries the event name or one short line | First leaf of an event, or a tired mosaic | 12 pt or more, only words the client supplied |
| `shape` | One pale circle behind the corner of a tile | Dance, haldi | Once or twice in an album |
| `full` | One whole page of one photo | Couple, bride, groom, the peak | The other page must be quieter |
| `rest` | One or two photos in deep white | After every two or three family leaves | Margins differ: one large, one small |

## How the ideas are combined

- **Two patterns per leaf at most.** One page does something, the other stays calm and framed. `rise` left with even rows right is the most common pairing.
- **Something breaks the frame on about two leaves in three**: a tile off the top or foot, a page full, a notch. When everything stays inside the same margins for more than two leaves, break it.
- **Size contrast.** Largest tile 3 to 10 times the area of the smallest on active leaves; near equal on family leaves.
- **Lines carry over the fold**: a shared foot, a shared middle joint, or a shared top edge ties two different pages into one leaf.
- **White is a tile.** It sits at the foot, in a notch, or as one deep margin, not spread evenly.
- **Margins are uneven**: outer side 1 to 3% of the leaf, inner side 4 to 7%, top and foot 8 to 11%.
- **Colour stays in the photos.** Paper is white; one pale field per leaf comes from the scene (sage for a garden, grey blue for the sea, blush for the hall).

## Pace of album A

| Leaves | Event | Main patterns |
|---|---|---|
| 02 to 05 | Couple session, garden then sea | underlay, rise, faint-tile, sink |
| 06 to 07 | Bride at haldi, with mother | underlay, band |
| 08 to 12 | Friends, father, small family, decor | foot, melt, tower, stair |
| 13 to 17 | Haldi blessings and hugs, dense | quilt, stair, micro, rise |
| 18 to 19 | Couple among friends, games | rest, pinwheel |
| 20 to 24 | Families, then dancing | quilt, field, rise, stair |
| 25 to 27 | Couple, friends outdoors, bride | rest, tower, stair |
| 28 to 32 | Morning at home, lamp, blessings | hang, rise, stair |
| 33 to 38 | Groom, temple, thali, garlands, parents | scene, pinwheel, checker, underlay, foot |
| 39 to 42 | Couple, families, bride | full, sink, rise, foot |
| 43 to 47 | Hall, welcome, stage rituals | underlay, stair, tower |
| 48 to 51 | Families on stage | rise, band, quilt |
| 52 | Couple | rest |
| 53 to 55 | Large groups, feast | band |
| 56 to 57 | Couple, bride | full |
| 58 to 59 | Homecoming, farewell | stair, rise |

A shorter album keeps this wave: open with a couple, never more than three dense leaves without a couple or single portrait, and end on the farewell.

## Changed on purpose

About 20 leaves of album A lay photos on a pale or wide background; they are stored that way (`underlay`, `scene`). Framed photos that crossed the fold by a few percent now end on it. A few sharp photos that lay on other sharp ones were moved to touch instead. Long paragraphs in tiny type became one short line or nothing. Clip art was left out.

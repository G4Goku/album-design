# Design patterns

The ideas behind the studio's pages, recorded leaf by leaf from delivered albums. A pattern is a reason for a page to look the way it does; a layout is one example of it. Pick the pattern from the photos first, then a layout, then change its proportions to suit.

`node S/scripts/layouts.mjs patterns` lists every pattern with its layouts. `list --pattern rise --photos 5-8` narrows it down. `aNN-...` is leaf NN of studio album A (24x16, 58 leaves, haldi to farewell, Hindu wedding); `bNN-...` is leaf NN of album B (30x12, 46 leaves, couple session to reception, Hindu wedding); `cNN-...` is leaf NN of album C (30x12, 60 leaves, engagement, sweet ceremony and church wedding, Christian); `dNN-...` is leaf NN of album D (30x12, 22 leaves, almost only the couple, temple wedding); `eNN-...` is leaf NN of album E (32x12, 50 leaves, church engagement and church wedding on two days); `fNN-...` is leaf NN of album F (24x15 and 24x16, 28 leaves, a couple album: only portraits and the temple rite, one to three photos a page). For 30x12 and 32x12 start with albums B, C and E, and D for couple leaves, for 24x16 and 24x15 with album A, and F for couple leaves. `[tall pages]` marks layouts made for the tall sizes; on wide pages check that single people still fit, or widen their tiles.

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
| `touching` | Two to four photos of one scene meet with no gap at all (`"gap":0`), often colour beside black and white, or like film frames | Couple sessions; one movement in several frames, motion blur welcome | Same light and place, clearly different crop. Never for families |
| `slit` | A very narrow tall or wide piece of a photo, several at different heights | One moment told in parts: face, hands, ring | 8 to 11% of the leaf wide. One person or one detail each, never half a face |
| `strip` | A thin black and white detail between two rows, or a column of tiny photos down the page edge | Long rituals; hands, thali, bangles, faces of the crowd | Row strip 15 to 16% high. It may run over both pages as a `backdrop`; words sit on its dark end |
| `columns` | The page read as columns that alternate: full height, then inset in white, then full | Blessings and ceremony with many small acts | Split each column into a different number of photos |
| `mirror` | Both pages have exactly the same outer frame with different tiles inside | Families and blessings, 8 to 19 photos | Top, foot and side margins identical to the hairline; one page has a lead, the other is even |
| `broken-cell` | One cell of a tight block holds a smaller photo standing in white, tinted paper or on a colour block | A quiet or tender photo inside a busy page | One per leaf. It is the photo to look at, not the weakest |
| `tinted-paper` | The whole leaf in a very pale tint (lilac, pale blue) instead of white (`"bg":"soft"`) | One ceremony, to set it apart from the rest | Set `soft` from the clothes or sky. Keep it for that event only |
| `triptych` | Three touching photos, the middle one taller and black and white, on a dark page | One person in three poses | Same outfit and place. The centre is the full figure; the name fits under it |
| `pyramid` | One smaller photo centred above or below a wide one, white in both corners | Two groups of different size, posed and close | The small one is 55 to 60% as wide. Both share one centre line |
| `gate` | Tall photos at both outer edges, a framed pair between them, one strip under the pair | Bride and groom arriving apart, two families | The two gate photos match in width and look inwards |
| `pillar` | A slim bar of colour, 2 to 6% of the leaf wide, stands between photos or fills a row that is too short | Long ceremonies; it separates without another photo | One colour through the event. May carry vertical words |
| `half-field` | A framed photo lies half on a colour field and half on white | A wide portrait or touching pair that needs a second beat | The field runs off top, foot and outer or inner side; its edge never meets a face |
| `card` | A whole block with one thin white edge, on a page of colour | Decor and food, a small ceremony at home | `mat` 0.07 to 0.10 in on the `tiles` layer, field from the stage or cloth |
| `glass` | A see-through band, white or black, over the foot or top of a photo carries the words | A title on a photo without empty space | 13 to 18% high, opacity 0.7 to 0.8, over ground or cloth, never over a face |
| `rounded` | Softly rounded photos with wide even gaps (0.24 in) | Close family, children, home | One leaf or one short event, not mixed with hairline gaps |
| `colour-split` | One photo, part black and white and part in colour, divided by a white line or a sweeping curve (`"again": true`) | Couple small in a great place | Everyone lies wholly on the colour side, clear of the line. Never through a face or body. Once or twice in an album |
| `lens` | A circle or large round edge cuts a photo; it may stand over both pages with a different moment inside | One place, several moments; the peak of a ritual | All photos share horizon and light. A fine line marks the edge |
| `blend` | Two photos of one background melt into each other, or a giant black and white portrait melts in from the edge | Couple in one light, near and far | Only backgrounds meet in the melting zone; at least a head's width between people |
| `macro-ground` | A tight detail (hands, garland, cloth) fills the page and carries the whole photo in a rounded frame | An embrace, thali, ring | The detail shows no face. Same moment as the frame |
| `keyline` | One thin rounded line runs just inside the edge of the whole leaf | Tie two or three portraits together | 1 pt, white on dark photos, crosses no face. One leaf in ten |
| `organic` | The photo is cut along a soft shape that is in the picture: mirror, lamp, veil | Getting ready at the mirror | Draw the path for that photo; the sample shape is only a start |
| `word-tile` | One or two tiles of a block are pale photos carrying one word each | Bride or groom set, first leaf of an event | Opacity about 0.35, same person or scene as the sharp tiles; the word clear of the face |
| `text-column` | A narrow white column between photos holds the names or a title and one line | First leaf of a day, couple portraits | 9 to 22% of the leaf wide, words centred, nothing else in it. Not across the fold |
| `caption` | A title or one line stands under a photo or on its dark foot | Family, arrival, a blessing | The photo ends 15 to 24% above the foot to make room. One per leaf |
| `long-shot` | One very wide photo fills 55 to 75% of the leaf and runs over the fold, a small or narrow one stands opposite | Couple with much green, sky or wall round them | A `backdrop` that runs off the page; people on one page, only calm ground on the fold |
| `twin-frames` | Both pages hold a block of exactly the same size and margins | The two families; one calm photo against many small | Same frame, different content or count |
| `wall` | One even block of photos over both pages with only hairlines | Stage groups of one size, 15 to 19; six photos of a service | The fold falls in a gap. Change the widths of one row for a large group. Two walls in an album at most for families |
| `interlock` | Tiles whose joints step, one rising above its row | Decor, cake and entry in one tight block | One step per page, at least 5% high |
| `inset` | A small second view in a white edge on the foot of a large photo | The peak of a rite | Sharp on sharp: counts to the limit of two leaves. On cloth or floor, never near a face |
| `near-far` | Same people, place and light on both pages: the whole figure framed on one, close on the full other page | Bride, groom, couple sessions with good far and near shots | The framed page has wide margins, white or colour. Change sides from leaf to leaf; at least twice the size between the two |
| `colour-edge` | A photo fills the page but for a thin even edge of colour, 0.2 to 0.45 in | A strong close portrait opposite a quiet page | The colour comes from the photo: a pillar, brass, silk. The same width on all four sides |
| `offset-line` | Thin loose line corners stand out behind a framed photo, top one side and foot the other | One black and white frame on white or on a melting photo | 1 pt grey or white, 0.25 in away. One frame per leaf, two leaves per album |
| `open-sky` | Photos with a white or very pale sky lose their edges: skies join each other or the paper | Beach, sun behind the couple, bright sky | Only with skies that are really near white, and paper of the same tone. Words may stand in the sky |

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

## Wide pages: what album B teaches

- **A page is 15x12, wider than tall.** One upright person needs a column of 7 to 9 in, not a full page. Three columns fit where album A uses two.
- **Nearly every leaf is full against framed.** One page runs off all edges, the other stands in white with side margins near 3% and top and foot near 13%. The side changes from leaf to leaf.
- **When both pages are framed they share one frame** (`mirror`), or differ clearly (margins of 1% against 4%). Never almost the same.
- **Couples touch, families get a hairline.** No gap for couple photos, 0.09 in for groups, about 0.25 in for decor and details.
- **Black and white is a beat, not a filter**: the middle one of three, the crowd, the hands. One or two on a leaf.
- **Colour fields come in one leaf in eight**, from what is worn or from the place, and touch the page edge.
- **Repeated acts are allowed to look alike.** Blessings run in even rows; the hug or the smile at the end gets the large tile.
- **Crowd, venue and food are clusters**: each subject its own small block with more white between blocks than inside them.

## Pace of album B

| Leaves | Event | Main patterns |
|---|---|---|
| 02 to 04 | Couple session, beach and garden | touching, slit |
| 05 | Groom | underlay, melt |
| 06 to 09 | Groom's home and family | mirror, quilt, full, strip |
| 10 to 12 | Meeting, temple blessings | broken-cell, mirror |
| 13 to 15 | Groom, blessings, groom | underlay, columns, field |
| 16 to 19 | Temple ceremony | tinted-paper, strip, columns |
| 20 to 23 | Register, hall entry, stage ritual | band, mirror, strip, broken-cell |
| 24 to 31 | Families, 5 to 16 photos a leaf | quilt, mirror, band |
| 32 to 35 | Couple, farewell, homecoming, couple | touching, quilt, columns |
| 36 to 40 | Reception: bride, decor, cake, family, couple | scene, micro, quilt, field, touching |
| 41 to 43 | Families, couple | columns, micro, touching |
| 44 to 46 | Guests, venue, food, music | tower, quilt, hang |
| 47 | Last dance | scene |

Portraits interrupt the ceremony too (13, 15), not only the families. The densest leaves come just before the last, quiet one.

## What album C teaches

- **Colour is quiet and belongs to the event.** Grey and charcoal for the engagement, brown and gold for the evening ceremony, blush, sage and beige for church. One tone per leaf, and most leaves have none.
- **The four-column leaf is the workhorse of a ceremony**: framed tall, three full height, three framed, two full. Neighbouring columns never have the same count and height.
- **One wide group may run from the fold to the outer edge** with white above and below. It makes a large family photo feel large without cropping anyone.
- **Rows that mirror each other** (wide, narrow, narrow over narrow, narrow, wide) turn six ordinary groups into a design.
- **A middle row may shrink** and stand free in white, so a block of eight can breathe.
- **One dense leaf gets one inset** in white on each page, usually the couple.
- **The couple returns every four to eight leaves**, in one light, touching, mostly black and white, and never in the same layout twice.
- **Macro strips** (eyes, hands, thali, bokeh) are cut 5:1 or flatter and lie between two rows.
- **Three ceremonies, three openings.** Each event starts with a leaf of one to five photos: a portrait, decor on a card, or the bride with ring and bouquet.

## Pace of album C

| Leaves | Event | Main patterns |
|---|---|---|
| 02 to 07 | Engagement day: bride, family at home | triptych, rounded, strip, quilt |
| 08 | Prayer before leaving | pillar |
| 09 to 10 | Couple, arrival | touching, columns |
| 11 to 16 | Church service, blessing, families | quilt, strip, tinted-paper, full |
| 17 | Couple | scene |
| 18 to 25 | Decor, welcome, candles, cake, families | quilt, columns, mirror |
| 26 to 28 | Couple, homecoming, couple | twin-scale, quilt, glass |
| 29 to 34 | Sweet ceremony in the evening | pyramid, card, quilt, columns |
| 35 to 38 | Bride, bridesmaids, parents | band, strip, hang, rest |
| 39 to 42 | Cars, arrival, start of the service | gate, columns, pillar, strip |
| 43 to 45 | Couple, thali, ring | touching, pillar, underlay |
| 46 to 50 | Veil, communion, couple, register, altar | touching, columns, underlay |
| 51 to 56 | Hall, candles, cake, families | columns, half-field, pillar, band, quilt |
| 57 to 61 | Couple, family, new home, couple, farewell | glass, full, broken-cell, half-field, band |

## What album D teaches

For an album, or a part of one, that has few events and many couple portraits:

- **One to four photos a leaf, every leaf another idea.** 22 leaves, only three with more than six photos. No ordinary grid.
- **Far, then near.** Nearly every leaf holds one photo with the couple small in the place and one close.
- **Colour beside black and white is the main rhythm**: the same walk twice, a strip under the colour photos, a slice of one photo.
- **The place is a character.** Pond, steps, temple roof and trees fill a third or more of the leaf, darkened when frames lie on them.
- **Soft corners belong to this kind of album**: 0.12 to 0.25 in, or one or two large corners of 0.65 in with the others square.
- **A haze or shade grows from the foot** of close-ups; it grounds them and gives words a place.
- **Words are two or three, in script**, on about one leaf in three.
- **Special shapes keep apart**: lens, wave, triptych and organic cut never on neighbouring leaves.

## Pace of album D

| Leaves | Event | Main patterns |
|---|---|---|
| 02 to 04 | Couple session in the old town | touching, scene |
| 05 to 07 | Groom, getting ready, mirror | keyline, columns, organic |
| 08 to 09 | Thali and garlands | lens, quilt |
| 10 | After the ceremony | full |
| 11 to 13 | Pond and old house | colour-split, rounded, blend |
| 14 | Friends | rounded, pair-of-moments |
| 15 to 20 | Couple: walk, pond, close | triptych, lens, scene, macro-ground, touching |
| 21 to 23 | Couple, last scenes | blend, full, scene |

## What album E teaches

- **White paper almost throughout.** Colour fields appear on five of 50 leaves, taken from the clothes or the hall. The clothes carry the colour: navy on the first day, maroon and pink on the second.
- **One small idea per leaf.** A word on a pale tile, a photo taller than its row, a step in the joints. Never two of them on facing pages.
- **Each day opens with portraits and closes with the couple.** The second day gets its own title leaf, like a new book.
- **Small to large tells a ceremony.** Tiny, medium, then one very large photo of the act, read from left to right as one band.
- **Repeat the frame, change the inside.** The same margins (4% at the sides, 11% at top and foot) return through all family leaves.
- **Rites use both pages as one strip**: two beats from the same spot touch on the fold.
- **Words are single**: a name, "Family", "Together". They sit on pale tiles, in white columns or on a dark foot.
- **The couple leaf after families is the emptiest one**: two full pages, or one photo and a small frame.

## Pace of album E

| Leaves | Event | Main patterns |
|---|---|---|
| 02 to 04 | Bride, groom, couple | word-tile, columns, long-shot |
| 05 to 08 | Prayer, blessings, family, leaving | quilt, caption, field |
| 09 to 12 | Arrival, groom, entering, church | caption, underlay, band, keyline |
| 13 to 16 | Rings, register, altar, couple | band, quilt, text-column |
| 17 | Couple outdoors | touching, rest |
| 18 to 21 | Hall, candles, cake, toast | columns, card, text-column, half-field |
| 22 to 26 | Two families, couple, stage groups | twin-frames, long-shot, wall, quilt |
| 27 | Couple | full |
| 28 to 29 | New day, bride | text-column, word-tile |
| 30 to 32 | Prayer, parents, cars | band, quilt, columns |
| 33 to 37 | Service, thali, communion, priests | wall, underlay, columns, band |
| 38 to 39 | Couple | underlay, half-field |
| 40 to 41 | Hall, candles, cake | interlock |
| 42 to 47 | Families and friends | twin-frames, quilt, wall |
| 48 to 49 | Farewell, new home | word-tile, quilt |
| 50 to 51 | Couple | scene, twin-frames |

## What album F teaches

For a small couple album on tall pages:

- **One photo a page is enough.** 28 leaves with little more than two photos each, and it never looks empty because every photo is strong.
- **Full page against framed page, nearly always.** The full page is close, the framed one shows the whole figure. The framed side changes from leaf to leaf.
- **The frame is the design.** Wide deep colour, thin colour edge, deep white, pale tint: a different frame each time, the same photo grammar.
- **White margins are large and uneven**: 6 to 11% of the leaf at the sides, up to a quarter of the height above a small photo.
- **Outfits set the order.** Each outfit is a chapter of four to nine leaves with its own colour: maroon, slate and gold, red and sand, orange and black.
- **The rite is told in a few denser leaves** (10, 12, 13), then the album is quiet again.
- **Thin lines, haze at the foot and melting** are the only effects, one per page.
- **A closing leaf is calm**: posed on a full page, the glance small in deep white.

## Pace of album F

| Leaves | Chapter | Main patterns |
|---|---|---|
| 02 to 07 | Couple session at the old house | keyline, field, quilt, band, full |
| 08 to 09 | Groom, bride at the temple | keyline, underlay, colour-edge |
| 10 to 13 | Prayer and rite | band, colour-edge, quilt, hang |
| 14 to 19 | Couple after the rite, at night | pillar, tinted-paper, touching, melt, full |
| 20 to 24 | Second outfit: beach and studio | open-sky, melt, colour-edge, blend |
| 25 to 28 | Evening outfits: groom, bride, couple | near-far, open-sky, offset-line |
| 29 | Stage | near-far, rest |

## Changed on purpose

About 20 leaves of album A lay photos on a pale or wide background; they are stored that way (`underlay`, `scene`). Framed photos that crossed the fold by a few percent now end on it. A few sharp photos that lay on other sharp ones were moved to touch instead. Long paragraphs in tiny type became one short line or nothing. Clip art was left out. In album B the second large photo of leaf 42 ran across the fold and now starts on it, and words on strips got a dark shade behind them. Its run of eight family leaves is too long: put a couple leaf in after every two or three. In album C two wide photos crossed the fold and now end on it, one framed photo that lay on another now hangs under it, and a name strip over a portrait needs a face-free lower third. Quotes in tiny type were left out. In album D the grey bars across tiles, the leftover colour block over a photo, the logo-like word art and the small paragraphs were left out; words no longer run over the edge of a photo. In album E framed photos that crossed the fold became backgrounds that run off the page (04, 21, 23, 29) or end on it (12, 15, 19, 34, 36, 37, 39, 40), two overlapped tiles became stepped joints (40, 41), and paragraphs, initials and drawn flowers were left out. Its six family leaves in a row (42 to 47) are too many: put a couple leaf in the middle. In album F the four steps that lay on a large photo (12) now hang under it, the framed hands (05) run off the page, the pale face behind a frame (08) has to stay free, names over the joint of two photos (17) and the monogram on a photo (16) were left out, and tiny script paragraphs became one short line in plain type.

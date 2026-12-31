# q106 "Jesus Says to Leave Your Gift at the Altar and Go" (Matthew 5:21-26) — director notes, 31 Dec 2026

## Render (nothing rendered yet: stills only)
Bundle is built: /home/claude/bundle_q106 (rebuild after any edit: `rm -rf /home/claude/bundle_q106 && npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q106`, from remotion/).
From remotion/:
`npx remotion render /home/claude/bundle_q106 Episode /home/claude/bwdtbs-studio/work/q106/q106_raw.mp4 --props='{"ep":"q106"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast`
Then (repo root): `python3 ka_docs/v5_capsegs.py work/q106` (episodes/q106_segs.json is already the copy of the line timings), then
`python3 ka_docs/v5_finish.py work/q106/q106_raw.mp4 work/q106 remotion/src/ka5/episodes/q106.ts remotion/src/ka5/episodes/q106_finish.json work/q106/q106_fin.mp4`
`python3 ka_docs/rc/sfx_mix.py work/q106/q106_fin.mp4 work/q106 scripts/q106/sfx_cues.json work/q106/q106_final.mp4`
Stills at chosen frames: `node tools/q106_frames.mjs /home/claude/bundle_q106 q106 <outdir> 0,30,75 [scale]` (from remotion/).

## Numbers
- 1616 frames = 53.87 s (voice 52.76 s + 1.1 s tail). 33 shots, all rig 'card'. `node tools/check_paths.mjs src/ka5/episodes/q106.ts` = paths OK.
- Share of frames per set: altar court 661 (40.9%), hill 442 (27.4%, high noon RCNOON; q104 was first light), brother's door 174 (10.8%), tablet 75 (4.6%), map 70 (4.3%), road 68 (4.2%), judge / prison 64 (4.0%), Paul's room 62 (3.8%).
- Jesus = the same `jesus` card on the same rock; `talk` only in s04a, s04c (line 4) and s08a, s08g (line 8). Nobody else has `talk`.
- Corner label A PICTURE JESUS PAINTS (camera-fixed, about y 115-200, left of centre) is on every shot with the worshipper, lamb, brother, door, road, map walker, judge, prison: s01a, s01b, s04b, s05b, s06, s07a-b, s08b-f, s08h-i, s09a-b, s10a-c, s12a-b. The map adds BACKGROUND: DAYS ON FOOT under it. s10a-c add a small PARAPHRASE tag just above the badge. s11a and s11b carry PAUL · 2 CORINTHIANS 5:18 / A LATER LETTER.
- Badges (finish.json): MATTHEW 5:21 on the tablet (9.75-10.95), MATTHEW 5:22 (11.2-17.9), MATTHEW 5:23-24 (25.04-40.0), MATTHEW 5:25-26 (42.29-45.4). Hook title LEAVE YOUR GIFT / AND GO. to 2.7 s at y 250 (under the corner label, over the altar wall; no face). Question card 51.1 s to the end at y 300.
- Hook: f0 he is bent at the altar's foot with his hand toward the lamb's rope (rope 70% drawn, done by f9); stands by f20; turns and walks by f32; cut at f56 (1.87 s); from f56 he strides against the stream, at f75 (2.5 s) he is mid-frame, the only one going that way, a man with a lamb stopped and staring, the lamb alone at the rail behind him.
- Music: This Too Shall Pass (Scott Buckley), offset 40 (mood "bittersweet" in finish.json; sfx_cues.json names the same track). No whoosh inside either quote (11.2-17.7, 25.0-39.8): only footsteps and cloth there.

## New in the engine (all behind new names; other episodes render as before)
- remotion/src/rc/Temple.tsx (own file), options on the new `shot.tpl`:
  - `altar`: temple court (paving, great altar with four horns, a RAMP on the south side and no steps, inked smoke puffs, tie-rail with bronze rings, north and south colonnades, sanctuary facade, east gate, Mount of Olives, balustrade). `lamb` (keyframed position), `lambDir`, `lambLook`, `rope` 0..1, `ring`. Stone is slightly self-lit so shadow sides stay pale.
  - `door`: basalt village house with the brother's doorway, vine, bench, jar, neighbours, hills.
  - `road`: dusty road north (terrace walls, rocks, cypress, olive, far hills).
  - `judge`: town-gate court, stone seat on a dais, iron-bound prison door, barred window with a sill, torch; `coin` = one small dull bronze coin on the sill.
  - `map`: parchment map (GALILEE, JERUSALEM, dotted road); `walk` 0..1 colours the dots and lights three campfires; `mapPos(t)` gives the road for a tiny card walker.
  - `tablet`: stone tablet, fixed carved texture "You shall not murder"; `tick` 0..1 = a green tick beside the stone.
  - `study`: Paul's room (arched dusk window, table, lamp, parchment with unreadable strokes).
  - `TplTags`: `tags` = paper labels fixed to the camera (u, v, width), `mem` = a soft lavender frame for a remembered picture.
- remotion/src/rc/Lamb.ts (own file): `drawLamb`, `drawBasket`.
- Engine.tsx: one import, 'study' in INDOOR, `TplSet` in the set union + `tpl?: TplO`, one RC_FIRES line, one render branch, one TplTags line.
- Card.tsx: import of Lamb.ts; cards `giver` (red robe, white head cloth with a red band), `brother`, `judge`; `holds: 'lamb' | 'basket'` (drawn in both arms).
- obstacles.ts: `altar`, `door`, `judge`, `study`. Root.tsx: Q106.
- Why: no RC set existed for the temple altar court, a village door, a road, a judge's seat, a map, a tablet or Paul's room, and the used sets were ruled out.
- Type check with explicit flags (no tsconfig): no error in Temple.tsx, Lamb.ts, q106.ts, Card.tsx, obstacles.ts, Root.tsx.

## Stills
Five rounds (scratch folder, not kept in the repo): frames 0, 30, 54, 75 and at least one frame of every shot, looked at as contact sheets with caption / badge guide marks; the hook title was composited on 0, 30, 75. Fixed from what was seen: dark grey-green stone (now pale), a foreground walker hiding him at 2.5 s, invisible smoke (now inked puffs), Jesus cropped (camera pulled back in all four speaking shots), 3a cramped, 8c too tight, 8e leaning the wrong way, 8f him hidden behind walkers, 8i a wall of stone (now the altar head-on with the sanctuary), 9b and 10a people at the frame edge, 10c orange coin (night light, browner bronze), 11a Paul hidden behind the table, 5b empty court.

## Could not solve / weak (honest list)
1. The ramp is not in the hook frames (the camera is on the north-east and the ramp is on the south). It reads in s05b (establishing) and partly in s12b; in s08i it is just out of frame left.
2. Smoke is above the frame in the low hook shots; it shows in s05b, s08i and the pull-backs.
3. s12b does not show the small figure far off through the gate that the script asked for: cards always face the camera, so a man walking away would walk backwards. The last image is the lamb, the altar and worshippers still coming.
4. Never seen in motion. To watch: the kneel in s01a / s08e is the small `down` drop plus a lean (reads as bending, not a full kneel); the lamb billboard sliding from his arms to the ground in s08e (f6-24); the tiny map walker's slow steps; the stop-and-stare timing in s01b.
5. Walkers in the long-lens s08f are small; he is found by the red robe only.
6. Bearded resting mouths (the smile in the beard gap on Jesus in s02a / s11b, Paul in s11a) can read slightly open; this is the existing card drawing, not changed.
7. s10b / s10c are dark (night, one torch); the coin reads bronze but the bars behind it are nearly black.
8. In s08c the lamb's head sits in the badge / caption band (his own face is above it). In s10a the PARAPHRASE tag crosses a walker's robe (not a face).
9. Road shots are plain (flat hills); 9b and 10a are each about 1.1-1.2 s.
10. Sound not listened to: the track choice, levels and the coin clink at 44.6 s are untested. No lamb bleat exists in the library (none faked).
11. v5_capsegs.py has not been run on work/q106 (it rewrites work/q106/segs.json; run it before v5_finish.py).

## Executive round 1 fixes (31 Dec, after REWORK 6.6) — stills only, frame counts unchanged (1616, 33 shots), paths OK, bundle /home/claude/bundle_q106 rebuilt
Re-render these frame ranges (first frame to last frame, inclusive), then splice with ka_docs/rc/splice.py and re-run v5_finish.py and sfx_mix.py:
- 0-201 (s01a, s01b, s02a + its tail under s02b's dissolve)
- 292-297 (s03b's incoming dissolve, now 3 frames)
- 330-335 (s04a's incoming dissolve, now 3 frames)
- 503-545 (s04d whole + s05a's incoming dissolve, now 3 frames)
- 668-711 (s07a + tail under s07b)
- 835-890 (s08c + tail under s08d)
- 935-1008 (s08e + tail under s08f)
- 1203-1239 (s09a + tail under s09b)
- 1266-1537 (s10a, s10b, s10c, s11a, s11b, s12a + tail under s12b)
Total 740 frames.
What changed:
1. finish.json: MATTHEW 5:22 badge now ends at 16.55 s. s04d: the tick stays beside the tablet for the whole shot.
2. s08e: camera looks down at the paving (lamb, rope and ring sit mid-frame from f957), he really drops (card sinks 0.34 m on top of `down`), closed mouth (`shut`), leans toward the lamb.
3. s01a: kneel with his hand at the rope held to f13, standing by f21, walking from f23; lamb moved clear of the rail and nearer the camera; faster camera move in f0-f20.
4. s01b: restaged side-on from the south: he crosses left to right, seven gift-carriers cross right to left behind him and three in front; one man stops and stares, a boy points.
5. Closed rest mouths with the q105 card option `shut` (not edited): Jesus in s02a and s11b, Paul in s11a, the worshipper in s01a, s07a, s08e.
6. s10b: officer is the olive `eliezer` card with a staff, judge on the seat, prison door in frame from the first frames; s10c: new `tpl.fill` (cool fill light, lit sill, visible bars, moving glint on a browner coin, weaker torch).
7. s09a, s12a, s08c: camera tilted down / pulled back so the lamb is above the caption band.
8. xin 3 on s03b, s04a, s04d, s05a (no tablet ghost on His face). s10a: new `tpl.cool` greys the hills and ground.
New options (other shots identical): Temple.tsx `tpl.cool`, `tpl.fill`. sfx_cues.json: not changed (the 1.87 s cut and the steps still fit).
Still weak: the s08e kneel is the card sinking into the paving (reads as kneeling, not a drawn kneel); s10c's sill top is still warm from the torch; the hook's frame 0 is wider than before for the first 6 frames.

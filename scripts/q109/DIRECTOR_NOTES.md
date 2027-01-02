# q109 "Angels Grabbed His Hand. He Was Still Stalling." (Genesis 19:1-29) — director notes, 2 Jan 2027

## Render (nothing rendered: stills only)
Bundle built: /home/claude/bundle_q109 (rebuild after any edit, from remotion/: `rm -rf /home/claude/bundle_q109 && npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q109`).
From remotion/:
`npx remotion render /home/claude/bundle_q109 Episode /home/claude/bwdtbs-studio/work/q109/q109_raw.mp4 --props='{"ep":"q109"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
Then (repo root): `python3 ka_docs/v5_capsegs.py work/q109`, then
`python3 ka_docs/v5_finish.py work/q109/q109_raw.mp4 work/q109 remotion/src/ka5/episodes/q109.ts remotion/src/ka5/episodes/q109_finish.json work/q109/q109_fin.mp4`
`python3 ka_docs/rc/sfx_mix.py work/q109/q109_fin.mp4 work/q109 scripts/q109/sfx_cues.json work/q109/q109_final.mp4`
Stills: from remotion/, `node ../work/q109/tools/frames.mjs /home/claude/bundle_q109 q109 <outdir> 0,30,75 [scale]`; sheet with the bands marked: `python3 work/q109/tools/sheet.py <dir> <out.jpg> 0,30,75 [cols] [tile_w]`; title / badge / question card drawn on stills: `python3 work/q109/tools/overlay.py`.

## Numbers
- 1662 frames = 55.4 s (voice 54.24 s). 42 shots, all rig 'card'. `check_paths` = paths OK. `npx tsc`: nothing reported for the new or changed files.
- Shot starts: s01a 0, s01b 40, s01c 77, s02a 113, s02b 159, s02c 206, s03a 245, s03b 284, s03c 314, s04a 349, s04b 383, s05a 420, s05b 442, s06a 473, s06b 513, s06c 545, s06d 593, s07a 653, s07b 699, s07c 730, s08a 764, s08b 799, s09a 852, s09b 894, s09c 921, s10 979, s11a 1019, s11b 1051, s12a 1117, s12b 1154, s12c 1181, s13a 1237, s13b 1261, s14a 1293, s14b 1334, s14c 1371, s15 1402, s16a 1459, s16b 1483, s16c 1507, s16d 1541, s17 1578.
- Set share: `sodom` 823 frames (49.5%: lane, doorway, gate; dawn / evening / night), `zoar` 602 (36.2%), `jroad` 237 (14.3%). All new; no barred set; the ridge view is not reused.
- No hard cut. xin 2-4 between large faces and hands, 6 elsewhere.
- Badges: GENESIS 19:16 15.89-21.7; 19:17 25.6-28.4; 19:26 37.51-41.1 at y 190 (sky: the salt starts at her hem, under the usual place); LUKE 17:32 46.93-48.6. Labels (never badges): GENESIS 19 · THE EVENING BEFORE (s02a), CENTURIES LATER (s14a); tags LOT, ABRAHAM'S NEPHEW; signs SODOM, ZOAR.
- Hook title HE WAS / STILL STALLING. to 2.55 s, y 165. Question card 52.78 s to the end, y 190.
- Music: This Too Shall Pass, offset 200 (not used in q102-q108), mood bittersweet. Mean level of that stretch measured (-16.3 dB, like the rest of the track); not listened to. 87 sound hits; no whoosh inside the four quotes. The far fire uses the mixer's soft synthetic crackle bed (no fire recording in the library).

## Mouth list (every shot is under a voiced line; `shut: true` is the default of the cast helper A(), T() = talk)
| shots | line / speaker | visible | talk | shut |
|---|---|---|---|---|
| s01a | 1 narr | Lot | no | yes |
| s01b, s01c | 1 narr | Lot, visitor1 (+ visitor2 in s01b) | no | yes, all |
| s02a, s02b | 2 narr | Lot | no | yes |
| s02c | 2 narr | nobody | - | - |
| s03a | 3 narr | Lot, visitor1, visitor2 | no | yes, all |
| s03b | 3 narr | Lot (off-centre) | no | yes |
| s03c | 3 narr | Lot, wife, 2 daughters, visitor1 | no | yes, all |
| s04a, s04b | 4 narr | Lot, 2 sons-in-law (they laugh with closed mouths) | no | yes, all |
| s05a, s05b | 5 narr | Lot | no | yes |
| s06a-s06c | 6 narr (19:16) | hands and bodies, no faces | no | yes, all |
| s06d | 6 narr (19:16) | Lot (left) | no | yes |
| s07a-s07c | 7 narr | all six (s07b: visitor2 + daughters) | no | yes, all |
| s08a | 8 angel (19:17) | visitor1 = SPEAKER | YES | only before the first word |
| s08b | 8 angel (19:17) | visitor1 = SPEAKER; wife, left | visitor1 YES | wife yes |
| s09a | 9 narr | Lot, visitor1, visitor2 | no | yes, all |
| s09b, s09c | 9 narr | Lot | no | yes |
| s10 | 10 narr | visitor1, Lot | no | yes, both |
| s11a | 11 narr | Lot, daughters, wife far off | no | yes, all |
| s11b | 11 narr | nobody | - | - |
| s12a-s12c | 12 narr (19:26) | wife (profile from f1143: the side view draws the closed expression line) | no | yes |
| s13a, s13b | 13 narr | pillar | - | - |
| s14a, s14b, s14c | 14 narr | Jesus + disciples / Jesus, James / Peter, John, Andrew | no | yes, all |
| s15 | 15 jesus (Luke 17:32) | Jesus = SPEAKER | YES | before and after the words |
| s16a | 16 narr | pillar | - | - |
| s16b | 16 narr | hands | no | yes |
| s16c, s16d | 16 narr | Jesus | no | yes |
| s17 | 17 narr | pillar | - | - |

## New in the engine (all behind new names; other episodes draw as before)
- rc/Sodom.tsx (own file), options on `shot.sod`: sets `sodom` (Lot's house with a real open door, lane, city gate with arch and carved SODOM; `lamps`, `door`, `dawn`, `line`), `zoar` (plain, road, mountains, little walled ZOAR, far city; `fire` = far streaks, glow, smoke; `sun`, `sunP`, `prints`, `shadow`), `jroad` (country road with olives and stone walls). Props in any set: `clasp` (big hands), `open` (big open hand), `puff`, `skid`, `grains`.
- rc/Hands.ts (own file): drawClasp (a hand that closes over another HAND, turned to follow both arms; any two cast members' skin and sleeve colours), drawOpen, drawMini, drawSalt. Why not HrtProps `hands`: those are in the q108 man's yellow sleeves and cannot hold each other.
- Engine.tsx: lights RCFIRST and RCRISE; `shot.links` = two cards hold hands (both arms go to one point, with a small clasp on it); Act `handL` / `handR` / `handK` (arm to a world point; -1 = the thin arm is left out because the set draws that arm big in front), `salt`; no engine clouds while `sod.fire` is set.
- Card.tsx: cards `lot` (peacock blue, no other card wears it), `lotwife`, `lotgirl1`, `lotgirl2`, `soninlaw1`, `soninlaw2`; expression `longing` (for a profile). The two men are visitor1 and visitor2 unchanged.
- obstacles.ts: `sodom`, `zoar`, `jroad`. Root.tsx: Q109.

## Stills looked at
Round 1: all 42 shots (one frame or more each); round 2: the changed shots; then single checks. Consecutive-frame stills: the pull (f44-66, every 2nd frame), the first grab (f0-12), the hand taking Lot's hand (f476-488), her turn (f1136-1150), the salt (f1185-1216). Kept in work/q109/stills/final, seq, r1-r3. Stills before the last fixes remain in r1 / r2: trust final.

## Staging choices for the Bible check
- Lot on the bench in the gate the evening before, and two sons-in-law, daughters as grown young women: Genesis 19:1, 8, 14. His hand on his doorpost (s05b), his bargaining hands and the wife's glance on "behind" (s08b) are staging.
- s11a shows his wife small on the road behind him; s11b shows the fire before s12, in the order of the voice-over.
- s16b repeats the 19:16 hand as a memory in a soft lavender frame, no badge. No wounds on Jesus' hand (He is still teaching).

## Weak / not solved (honest list)
1. No render exists: only the frame sequences above were checked as motion; walks (s07a-c, s11a, s14a) were never seen moving.
2. s01b: feet stay near y 1250; in the drag the camera follows, so the pull reads mostly from the floor, the dust and the door sliding past.
3. s12c: at about f1198-1206 the head is a plain white shape for a few frames before the crust covers it; the white legs in profile are thin.
4. s06c: the two small clasps sit near the left and right edges, and the second man's sleeves run straight down his front.
5. s16d: the sleeve of the big open hand starts at the shoulder as a short tube (no elbow); the fingertips touch the badge band and the top of the caption.
6. s07c: the people are small (about 20% of the frame height) and their feet are in the badge band. s02a: Lot is small, near the caption.
7. s08b-s10: the mountains are large plain pink masses; the plain is very orange in s12-s13.
8. s09a: Lot's hand passes close to the man's sash. s03c: five people in a narrow frame, one daughter mostly behind her mother.
9. s17 is one 84-frame shot: camera drift, blowing salt and the growing shadow carry it.
10. Random blinks can still catch a closed eye on cards without `noblink`. Captions were not composited; sound and music not heard; v5_capsegs.py not run.

## Fix round 1 (Bible PASS, executive REWORK 7.3), 2 Jan 2027 — stills only; 42 shots and 1662 frames unchanged, nothing split or reordered; paths OK; bundle rebuilt
Re-render (first-last, inclusive), then splice onto work/q109/q109_raw.mp4, `splice.py --check`, finisher, sfx_mix:
0-43, 206-211, 245-250, 284-287, 314-319, 349-354, 383-386, 1019-1122, 1181-1242, 1483-1583 = 343 frames.
- 1483 (not 1507): s16b's lavender frame and hands keep the camera turn of the frame on which a render first mounts them, so a patch that starts inside its tail would shift them a few pixels at the join.
- s16c / s16d: one unbroken blue sleeve, drawn by the card itself from the shoulder to the wrist (Act `armW`, with `handR`), its top behind the robe and hair; the big hand has only a cuff in the same blue (`open.cuff`). He faces the same way in both shots and the hand lifts forward in s16c to the place and size where s16d starts.
- s01a: Lot's held arm is drawn the same way, behind the robe (`armBack`, `clasp.cuff`); the grip is a little smaller and always clear of his body. Camera lowered his head; title y 150, scale 0.85.
- s12c: one line climbs; the crust follows 34 card units (about 4% of her height) under it; no blank head.
- s11b: `fields: false` (no green patches). s11a: daughters moved left, his wife nearer (z -52.5), in the gap between them and Lot.
- xin 3: s02c (the SODOM over LOT ghost), s03a, s03b, s03c, s04a, s04b.
- finish.json: GENESIS 19:16 in two parts, y 190 from 19.77 s (the cut to s06d).
- Clasp and open hand now take a fresh camera turn every frame (they kept the first frame's turn in the first render, about 3 px off).
- Outside the ranges the stills were compared with q109_raw.mp4: same pictures, apart from that 3 px in the big-hands shots, which are not re-rendered.
Still weak: not seen as a moving picture; the far edge of the big hands in s01a comes within about 10 px of the frame edge at f10-34; the line numbers in "Weak / not solved" 3 and 5 above are fixed by this round.

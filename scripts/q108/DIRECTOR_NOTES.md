# q108 "Clean Hands? Jesus Looks at the Heart." (Matthew 5:27-30) — director notes, 1 Jan 2027

## Render (nothing rendered: stills only)
Bundle is built: /home/claude/bundle_q108 (rebuild after any edit, from remotion/: `rm -rf /home/claude/bundle_q108 && npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q108`).
From remotion/:
`npx remotion render /home/claude/bundle_q108 Episode /home/claude/bwdtbs-studio/work/q108/q108_raw.mp4 --props='{"ep":"q108"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
Then (repo root): `python3 ka_docs/v5_capsegs.py work/q108`, then
`python3 ka_docs/v5_finish.py work/q108/q108_raw.mp4 work/q108 remotion/src/ka5/episodes/q108.ts remotion/src/ka5/episodes/q108_finish.json work/q108/q108_fin.mp4`
`python3 ka_docs/rc/sfx_mix.py work/q108/q108_fin.mp4 work/q108 scripts/q108/sfx_cues.json work/q108/q108_final.mp4`
Stills: from remotion/, `node ../work/q108/tools/frames.mjs /home/claude/bundle_q108 q108 <outdir> 0,30,75 [scale]`; contact sheet with band guides: `python3 work/q108/tools/sheet.py <dir> <out.jpg> 0,30,75 [cols] [tile_w]`.

## Numbers
- 1560 frames = 52.0 s (voice 50.08 s). 30 shots, all rig 'card'. `node tools/check_paths.mjs src/ka5/episodes/q108.ts` = paths OK.
- Shot starts: s01 0, s02a 110, s02b 155, s03a 203, s03b 245, s04 287, s05a 346, s05b 406, s05c 466, s05d 514, s06a 567, s06b 610, s07a 651, s07b 692, s08a 742, s08b 790, s08c 826, s09a 884, s09b 930, s10a 974, s10b 1022, s10c 1066, s11a 1122, s11b 1162, s12a 1211, s12b 1270, s13a 1310, s13b 1366, s14a 1414, s14b 1466.
- Share of frames per set: washing courtyard 791 (50.7%; 84 of them are the slab alone), hill 499 (32.0%, RCAFT afternoon light, not used on the hill before), weed wall 140 (9.0%), lane at dusk 130 (8.3%).
  The hill is 2 points over the "about 30%" on the sheet: line 5 stays on Jesus until the pause before "has already" (f466) and line 8 is all hill.
- Cuts: no hard cut. xin 2 into and out of the slab (s03a, s03b, s04); xin 3-4 between large faces; default 6 elsewhere.
- Badges (finish.json): MATTHEW 5:27 7.0-9.45 (slab on screen 6.77-9.57, nobody in frame); MATTHEW 5:28 11.81-15.4 (Jesus on screen to 15.53; never over the man); MATTHEW 5:29 25.0-29.2 (cut to line 9 at 29.47); MATTHEW 5:8 43.92-47.0 (hill to 47.13).
- Hook title CLEAN HANDS? / JESUS LOOKS AT THE HEART. to 1.75 s, hook_y 170, scale 0.72 (over the wall top and sky, above the fingers; A PICTURE label is above it at y about 75-155). NOT composited on a still: check the title against the fingertips on the first finished frames.
- Question card 48.4 s to the end, y 190-490, two lines (WHICH IS HARDER TO KEEP CLEAN: / YOUR HANDS OR YOUR HEART?); his head is below it from 48.4 s.
- Labels (camera-fixed TplTags, all above y 1200): A PICTURE on every man / weed / lane shot (s01, s04, s05c-d, s06a-b, s07a-b, s09a-b, s10a-c, s11a-b, s12a, s14a-b); THE COMMAND THEY KNEW (s03a-b); IN PLAIN WORDS (s06a-b); HOW THESE WORDS ARE UNDERSTOOD (s09a-b, s11a-b) and with the colon + STRONG WORDS, DEADLY SERIOUS POINT (s10a-c); THE REST OF THE BIBLE: A CLEAN HEART IS GOD'S GIFT (s12a-b); MATTHEW'S GOSPEL / THE SERMON ON THE MOUNT (s02a); EARLIER IN THE SAME SERMON (s13a-b). Signs: GALILEE, JESUS, a gold "?".
- Music: This Too Shall Pass (Scott Buckley), offset 95, mood "bittersweet". The loudness at 95 s was not measured (the check printed nothing) and nothing was listened to.
- Sound: no whoosh inside the three quotes (11.81-18.6, 25.0-29.17, 43.92-46.96); a soft ceramic tick at 17.4 s is the chalk falling.

## Mouth list (every shot is under a voiced line)
| shot | line / speaker | visible | talk | shut |
|---|---|---|---|---|
| s01_hook | 1 narr | cleanman | no | yes (smirk) |
| s02a_hill | 2 narr | 4 disciples + 17 crowd | no | yes, all |
| s02b_jesus | 2 narr | Jesus | no | yes |
| s03a, s03b | 3 narr | nobody | - | - |
| s04_tick | 4 narr | cleanman | no | yes |
| s05a, s05b | 5 Jesus | Jesus | YES | - |
| s05c, s05d | 5 Jesus | cleanman | no | yes |
| s06a, s06b | 6 narr | cleanman | no | yes |
| s07a, s07b | 7 narr | nobody | - | - |
| s08a, s08c | 8 Jesus | Jesus | YES | - |
| s08b_listen | 8 Jesus | 4 disciples + 8 crowd | no | yes, all |
| s09a, s09b, s10a-c, s11a | 9-11 narr | cleanman | no | yes |
| s11b | 11 narr | nobody | - | - |
| s12a | 12 narr | cleanman | no | yes |
| s12b_gives | 12 narr | Jesus | no | yes |
| s13a, s13b | 13 Jesus | Jesus | YES | - |
| s14a, s14b | 14 narr | cleanman | no | yes |
The man's closed mouth is the new `smirk` line (with `shut`): it curves up or down but never opens.

## New in the engine (all behind new names; other episodes render as before)
- remotion/src/rc/Heart.tsx (own file), options on the new `shot.hrt`:
  - set `wash`: washing courtyard (ochre plaster wall, stone basin with rippling water, jars, drying line with cloths, palms, roofs). A dark slate slab high in the wall, pale cut letters, exactly ‘You shall not commit adultery.’ (fixed texture). `tick` 0..1 = chalk tick on the plaster beside the slab; `crumble` 0..1 = it flakes off; `bird` = a sparrow.
  - set `weed`: house wall in section with the ground cut away: `leaf`, `grow` (the dark root under the footing), `pulled` (the weed comes out root and all and lies on the lane; the empty channel stays).
  - set `lane`: lane at dusk with one lit doorway, empty (light only); `cord` = a knotted cord; `door` = brightness.
  - `HrtProps` (any set): `hands` (two big drawn hands on 3D sleeves from a card's shoulders; positions [screen-right, up, toward camera], roll, palm / back flip, open, drip, splash, shine, chalk), `root` (the dark root over the heart; `k` growth, `pulse`), `glow` (a soft light in the sky, light only).
- Card.tsx: card `cleanman` (sunflower robe, plum sash, chestnut curly hair and short beard); arms `back` (both arms behind the robe); `smirk` (with `shut`: a closed mouth line that curves).
- Engine.tsx: one import, `HrtSet` in the set union + `hrt?: HrtO`, one render branch, one `HrtProps` line, `smirk` on Act and passed to the card. obstacles.ts: `wash`, `weed`, `lane`. Root.tsx: Q108.
- Why: none of these places existed, and every set of 29-31 Dec was ruled out. Cards have ink-dot hands, so the hook needed real hands.
- No type check was run (the bundle compiles).

## Stills
Four rounds, looked at as contact sheets with band guides; kept: work/q108/stills/final (one frame per shot + 0, 30, 75) and final_a.jpg, final_b.jpg, final_c.jpg. Fixed from what was seen: slab hidden behind its own frame; a dark beard hiding the mouth; hands too small at frame 0; the root drawn striped; the slab forcing a wide shot (now high on the wall, the man under it); cut-off Scripture words in s05d and s06b; the doorway glow near white; jars that read as a bag in his hand; Jesus' face under the badge band in s13b; labels over his forehead in s10c; the walker leaving frame in s11a.

## Weak / not solved (honest list)
1. Never seen in motion: the hand flips, the push between the hands, the chalk stroke, the weed coming out and the walk in s11a are untested as movement. The sleeves are straight tubes (no elbow).
2. s04: the man is only about 40% of the frame height, and his chalk arm reaches up behind his own head.
3. s10c: the STRONG WORDS label touches the top of his hair; the root sits just above the y 1200 line.
4. s11a: the cord lands at about y 1400, inside the caption band; the man's lower body is under the caption too.
5. s11b: the pulled weed lies as a long dark line; its leaves are near the left edge.
6. s08b: John (white robe) is front-on near the centre of the group under Jesus' line; it is a group shot, not a close-up, and his mouth is shut.
7. s03a: a lot of empty wall round a small slab. s07a: the hatched wall section and pale footing stones look plain.
8. Hill share 32%. Blinks are random: a still can catch eyes shut where it is not acted.
9. The hook title, captions and badges were not composited on stills; sound and music not heard; v5_capsegs.py not run.

## Fix round 1 (1 Jan 2027, after Bible FIX + executive REWORK 6.6) — stills only; 1560 frames and 30 shots unchanged, no shot added or split; paths OK; bundle /home/claude/bundle_q108 rebuilt
Re-render these frame ranges (first-last, inclusive), splice with ka_docs/rc/splice.py onto work/q108/q108_raw.mp4, then v5_finish.py and sfx_mix.py again:
203-205, 245-247, 287-289, 346-354, 466-580, 742-932, 1066-1127, 1162-1216, 1270-1275, 1310-1317, 1408-1419, 1466-1559 = 561 frames.
(splice.py --dry reads a "dissolve 6" for the wipe shots because it does not know `wipe`; the wipes are 3 frames at 203 / 245 / 287 and 4 elsewhere, and each range covers the old dissolve's length. Ranges that end or start inside a shot (354, 580, 1317, 1408) are safe: only those frames of the shot changed.)
What changed:
- R2: new shot option `wipe: N` (Engine.tsx): the incoming shot comes in from the left behind a wide slanted paper-coloured band; no pixel is ever a mix of two pictures and the two pictures are never both large in one frame. On s03a, s03b, s04 (3 frames), s05a, s05c, s08a, s09a, s12b, s14a (4 frames). No `cut: true` anywhere: 0 hard cuts expected (each wipe is 3-4 frames of large change in a row, which qa_motion.py does not count as a single-frame spike; not measured on a render).
- R1: s08b restaged in open grass low on the slope, no arrival swing: five people of the crowd standing in profile, turned up the hill, eyes open. New Act option `noblink` (Card.tsx) on Jesus in s08a / s08c and on all of s08b.
- R3: Jesus has `shut` in s08a / s08c (rest mouth closed between and after the words; the lip-sync shapes still win while He speaks) and the new `shutT` (shut for part of a shot) before the line in s05a and s13a and after it in s13b.
- R4: keys now run to the last frame and a small handheld drift (`cine.hand`) is on s05c, s05d, s09a, s10c, s11b, s14b; s05d pushes in and the chalk is still falling at its end; s14b's pull-back no longer eases to a stop. 56 of the 78 dead frames were in the shots re-rendered; not measured.
- R5: new `hrt.near` on s11b: the weed lands curled by the wall, the camera ends low and close with the empty channel under the footing in frame, soil keeps trickling.
- Optional: s06a has no arrival swing now, so the slab stays out of frame at 18.9 s.
- R6: ka_docs/v5_finish.py: a caption chunk with no letter or digit joins the chunk before it (FROM YOU; …”). 5:29 badge ends 29.17.
- R7: hook_scale 0.6, hook_until 1.5, y 170. On stills with the band drawn the gold line's lower edge sits just above the fingertips at f30-35 (a few pixels): look at the finished frames.
- R8: sfx_cues.json: 60 hits (17 whooshes), drips, shine, chalk scrape, low thumps on the root pulses, "?" tap, cloth on the hand flips, weed pop, earth creak, soil burst, wing flutter, low hit on "empty". Still nothing but the chalk tick (17.4) inside the quotes.
Could not fix / still weak: no sparrow chirp exists in remotion/public/sfx (none faked); the wipe shows a mostly cream frame for 1-2 frames at each of the nine joins; s10c label still touches his hair; s12b -> s13a (Jesus to Jesus) is still a 3-frame dissolve with the two labels ghosting; s01 -> s02a (man to the crowd, Jesus not in frame) is still a 4-frame dissolve. Stills: work/q108/stills/fix1_joins.jpg, fix1_shots.jpg, fix2.jpg, fix3.jpg.

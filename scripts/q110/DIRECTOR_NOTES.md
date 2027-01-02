# q110 "He Swore on His Own Head. Over a Cracked Jar." (Matthew 5:31-37) — director notes, 2 Jan 2027

## Render (nothing rendered: stills only)
Bundle is built: /home/claude/bundle_q110 (rebuild after any edit, from remotion/: `npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q110`).
From remotion/:
`npx remotion render /home/claude/bundle_q110 Episode /home/claude/bwdtbs-studio/work/q110/q110_raw.mp4 --props='{"ep":"q110"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
Then (repo root): `python3 ka_docs/v5_capsegs.py work/q110`;
`python3 ka_docs/v5_finish.py work/q110/q110_raw.mp4 work/q110 remotion/src/ka5/episodes/q110.ts remotion/src/ka5/episodes/q110_finish.json work/q110/q110_fin.mp4`;
`python3 ka_docs/rc/sfx_mix.py work/q110/q110_fin.mp4 work/q110 scripts/q110/sfx_cues.json work/q110/q110_final.mp4`
Stills: `node work/q110/tools/frames.mjs /home/claude/bundle_q110 q110 <outdir> 0,30,75 [scale]`; sheets `work/q110/tools/sheet.py`; finisher text drawn on stills `work/q110/tools/over.py`.

## Numbers
- 1695 frames = 56.5 s (voice ends 55.41 s, tail 1.09 s). 31 shots, all rig 'card', no hard cut. check_paths = paths OK.
- Starts: s01a 0, s01b 46, s01c 88, s02a 136, s02b 190, s03a 230, s03b 280, s03c 328, s04a 386, s04b 441, s04c 486, s05a 530, s05b 604, s05c 704, s06a 784, s06b 845, s07 882, s08 966, s09 1020, s10a 1082, s10b 1130, s11 1174, s12a 1233, s12b 1292, s13a 1344, s13b 1440, s14a 1484, s14b 1530, s15a 1558, s15b 1588, s16 1640.
- Share per set: market 817 (48.2%), hill 500 (29.5%, RCDAWN early morning, not used on the hill on 31 Dec or 1 Jan), aloft 230 (13.6%), nook 148 (8.7%).
- Hook title to 1.5 s (y 158, scale 0.68); badges 5:34-35 17.82-26.0 (shot ends 26.13), 5:36 29.55-32.1 (32.2), 5:37 36.27-39.0 (39.13), 2 CORINTHIANS 1:19 44.94-49.3 (49.47). Question card 54.0 s to the end, y 190.
- Music: Resolutions, offset 215 s (this week used 30, 40, 95, 110, 150, 172; the two defaults are 70 and 40). Measured -11.0 LUFS, LRA 2.6 there: an even, full passage. Not listened to.

## Picture rules
- A PICTURE (camera-fixed) is in every market shot, including s04c (handshake) and s12a (the three shoppers). In s06a it sits under the plank (y about 600) because the plank fills the top.
- Divorce: only a rolled, tied certificate (s04a). Line 5: s05b is clouds and light, s05c land and lake: no figure, no throne. 2 Cor 1:19: page shows “…the Son of God, / Jesus Christ … / was not Yes / and No, each word from its onset; the last words (“but in Him was Yes.”) are spoken over Jesus, front view, light behind Him.
- On-screen words that are OURS, not Scripture: the plank BY HEAVEN! / BY EARTH! / BY MY HEAD! and the tags YES / NO.

## Mouth list (every shot under a voiced line; `talk` only where written)
| shots | line / speaker | visible | shut |
|---|---|---|---|
| s01a-c, s02a | 1-2 narr | seller (+ 4 passers-by in s02a) | yes, all |
| s02b | 2 narr | buyer, crowd7, crowd13 | yes, all |
| s03a | 3 narr | nobody | - |
| s03b | 3 narr | Jesus, 4 disciples, crowd | yes, all |
| s03c, s04a, s04b | 3-4 narr | Jesus | yes |
| s04c | 4 narr | crowd9, crowd11 | yes |
| s05a | 5 JESUS | Jesus `talk` | speaker (shut between words) |
| s05b, s05c | 5 JESUS | nobody | - |
| s06a, s06b, s08, s11 | 6, 8, 11 narr | seller | yes |
| s07, s10a, s10b | 7, 10 JESUS | Jesus `talk` | speaker |
| s09 | 9 narr | crowd7, buyer | yes |
| s12a | 12 narr | the three shoppers | yes |
| s12b | 12 narr | Paul | yes |
| s13a | 13 narr | a writing hand only | - |
| s13b | 13 narr | Jesus | yes |
| s14a-s16 | 14-16 narr | seller, buyer | yes |
Nobody but Jesus is in frame under His three quotes.

## New in the engine (behind new names; other episodes draw as before)
- rc/Market.tsx (own file), options on `shot.mkt`. Set `market`: lane with striped awnings, cloths, fruit, houses both ways, the potter's stall, balance; cracked jar (`rot`, `leak`, `jet`, `jetUp`, `jetAt`, `wob`), `wet`, `drip`, `pud`, `board` / `strike` / `fall`, `tags`, `evening`. Set `aloft`: clouds and the land of Galilee. Set `nook`: Paul's green corner, `page` (words by onset). MktProps: `arms` = big hands on JOINTED sleeves (shoulder, elbow, cuff; the hand follows the forearm; `eL` / `eR` place an elbow by hand; `pt` = pointing finger; `pen`), `lock`, `roll`, `glow`.
- Card.tsx: cards `seller` (emerald robe) and `buyer` (coral robe), `streak` (streaked hair and beard, temple tufts, pale moustache). Engine.tsx: import, MktSet + `mkt`, one set branch, one MktProps line, `nook` and `aloft` in INDOOR. obstacles.ts: market, aloft, nook (the counter box starts at z 0 because the seller stands against its back edge). Root.tsx: Q110.
- Every card with arms 'back' has its `arms` drawn in the same shot: no stumps, no hidden arms.

## Stills looked at
Six full or part rounds, then work/q110/stills/final (one per shot + 0, 30, 75, last) and final_text.jpg (title, badge, card and a caption drawn on). Near-consecutive frames in motion/: the squirt and hand swap (26-40) and the jar turn (1594-1624). Fixed from them: water that read as jointed pipes, arms passing through the jar, a pointing finger that read as a rude gesture, beard streaks that read as teeth, a bird filling the frame, page words behind the table.

## Weak / not solved
1. No render: the walk in s02a and s14a, the plank falling and the dissolves were not seen in motion. The raised hand turns over in 2-3 frames (31-33), a fast flip.
2. Frame 0: the hand to heaven is beside his head, not high above it (the title is there); it can read as a wave.
3. s05b: 100 frames of cloud only, one big cloud covers most of the frame near its end; the birds are mostly hidden.
4. Jesus and the disciples still have ink-dot hands next to the market's big hands; His hands run off the frame edge in s05a, s10a, s10b.
5. s09: the tall shopper's raised palm is at the left frame edge. s12a: arms cross in front of the man behind while they unfold.
6. s08: his eye is partly behind the lock of hair; the hand covers his beard. s11: his chin is in the badge band (no badge there).
7. s14b: the buyer is front-on (cards never turn to profile standing), so she points without really facing him.
8. Sound: cues placed by time, not heard. No breath sound: the only one in the library is 10.9 s long.

## Fix round 1 (2 Jan 2027, after Bible FIX + executive REWORK 7.4) — stills only; 1695 frames and 31 shots unchanged, paths OK, bundle rebuilt
Re-render these ranges (first-last inclusive), then splice onto work/q110/q110_raw.mp4, v5_finish.py and sfx_mix.py again:
328-333, 386-443, 604-789, 882-969, 1020-1025, 1174-1179, 1233-1297, 1344-1441, 1484-1694 = 724 frames.
18 frames outside these ranges were compared with the first raw render: the same picture (only codec noise).
- s13a: badge at y 110 for 44.94-48.0 (finish.json), lines moved up, each word whole before the next starts. s13b: `cut: true` at f1440, the only hard cut.
- s15b: `l` stays on the jar's left flank with a hand-placed elbow to local f29, `r` turns the jar, the buyer's hand draws back first. Every frame 1593-1624 looked at.
- s14a: the buyer walks with her big sleeves (WALK_ARMS follows the card's walk cycle); s14b starts from the same arms.
- s04a: smaller scroll, seal in its middle, wider lens. s12a: `r` folded, `l` on his cheek; the man behind stays folded. s07: seen from low right, the raised finger against the sky.
- s05b / s05c: `mkt.high` (other clouds, sharper field texture); on "His footstool" the lake is the upper third, land the rest.
- s16: starts on s15b's camera and poses; new shot option `rollIdx` (Engine.tsx) gives it s15b's slow roll; `fo: 52` keeps the blinks running. s15a: no arrival swing, so the label is whole.
- Dissolves: xin 3 on s03c, s09, s11, s14b, s15a, s15b; xin 2 on s16.
Left: s07 has a dark tree at the left edge (clear of the hand); s12a's forearm enters from the left near the frame edge; the clouds in s05b share one shape.

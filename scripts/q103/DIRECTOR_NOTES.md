# q103 "He Fell on His Face Laughing" (Genesis 17) — director notes, 30 Dec 2026

## Render
From `remotion/` (bundle already built at /home/claude/bundle_q103; rebuild with `npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q103` if any source changes):

    npx remotion render /home/claude/bundle_q103 Episode /home/claude/bwdtbs-studio/work/q103/q103_raw.mp4 --props='{"ep":"q103"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast

Then captions and finish as usual (`v5_capsegs.py work/q103`, `v5_finish.py ... remotion/src/ka5/episodes/q103_finish.json`), sound with
`python3 ka_docs/rc/sfx_mix.py <finished.mp4> work/q103 scripts/q103/sfx_cues.json <out.mp4>` (a copy of the cue sheet is in work/q103/).

- Total frames: 1710 (57.0 s at 30 fps; the voice ends at 54.63 s, tail 2.37 s). Shots: 40, all rig 'card'. `check_paths` = paths OK.
- NOT rendered (stills only, as briefed). Stills: work/q103/stills (40 shots at 60% + frames 0, 13, 75, 1709); five rounds looked at.
- Mood hopeful (music Resolutions from 70 s; q104 uses the same track from 110 s).

## What is in the cut
- Hook: frame 0 = the old man already tipping over, arms up, staff spinning out of his hand; impact + dust ring at frame 13 (0.43 s); the flock bolts;
  1.0 s high angle on the ring and the scattering flock, the light starting down; 2.07 s low angle: shaft of light through the dust, the staff
  sticks upright by the board ABRAM at 2.33 s, tag 99 at 2.4 s.
- Poses change INSIDE shots: fall -> prone (s01a), head lift (s03b, s04a), push-up (s07a), drop flat + shaking (s07b), head up (s10),
  kneel -> half up (s14a), kneel -> standing + brushing his beard (s17a), hand onto the board (s17b). A grip: `holds: 'rest'` curls fingers over the board edge.
- God: light and voice only; the shaft is in frame in s04a-d and s13a-b and pulses with the voice track. Line 8 lips closed + thought bubble
  (cradle + 100); line 11 lips move. Nothing is addressed to Sarah (no shaft at the camp; only a soft glow on the empty cradle).
- Bible-check picture fixes applied: no badge on lines 14 and 16; label PAUL, IN GALATIANS / SEE GALATIANS 3:16 is a scroll in the picture;
  the one bright light stands apart from and above the line of ridge lights; no figure of Jesus; no COVENANT stone and no Mamre sign (not on the list).
- Badges (finish.json): GENESIS 17:5 (8.9-15.66), 17:17 (26.3-29.47), 17:18 (32.47-34.85), 17:20 (37.86-40.03). In s11b and s13a (boy's face
  low in the foreground) the badge goes to y 250 and the caption to y 1430.

## New in the engine (all behind new options; other episodes render as before)
- rc/Pasture.tsx (own file), set `pasture`, options on `shot.pas` (every value keyframable): spring-grass hill, big terebinth, flock of 24 sheep
  and goats (`scat` bolts them, `calm`, `stare` / `stareYaw` one staring sheep, `goat` / `goatPull` / `rope` a stubborn goat), dust ring `ring`
  and `puff`, the LORD's presence as light only (`glow`, `glowY`, `glowP`, `wide`, `pool2K/P`, `haze`; pulses with the `god` mouth track),
  name board `name` 0..1 (ABRAM -> ABRAHAM, two gold letters drop in), flying / stuck `staff`, ridge `lights` and the `seed` light,
  goat-hair camp with door `flap`, empty `cradle` basket, thought bubble `thinkK/P/S`, scroll label `scrollK/P/S`, face-`print`, `canaan` stone.
  Why: no RC daylight pasture existed and the last three days used camp, hill, spring, shore, house, hilltown.
- rc/CardProne.ts (own file): card pose `prone` (fallen on his face; `up` lifts head and shoulders, `shake` = laughing). It reuses the card's own head.
- rc/Card.tsx (small insertions): `tip` (card falls over about its feet), `down` (sinks to / rises from the knees inside a shot), `pose2` + `poseT`
  (pose change inside a shot), `dusty`, `holds: 'rest'`, arms `rest`, `brush`, `flail`, `shade`, card `ishmael`.
- ka5/Engine.tsx (small insertions): set `pasture` + `pas`, lights RCNOON and RCAFT, Act fields up / shake / tip / down / dusty.
- rc/obstacles.ts: `pasture` footprints. Root.tsx: Q103 registered.

## Could not solve / open
1. `npx tsc --noEmit` only prints the help text: there is no tsconfig.json in this checkout. I checked with explicit options instead
   (`npx tsc --noEmit --jsx react --esModuleInterop --skipLibCheck --resolveJsonModule --moduleResolution bundler --module esnext --target es2022 --lib es2023,dom --strict false src/Root.tsx`):
   0 errors in the files I wrote or touched; the many old errors in other files are untouched.
2. No sheep or goat recording in the sound library: the bolting flock is fast dirt footsteps only. A CC0 bleat would lift the hook.
3. The ground is flat (cards stand at y = 0), so "down the hill" is staged as distance, not slope. Ishmael is near the camp in line 5 and out on
   the pasture in lines 11 and 13.
4. s11b / s13a are reverse long-lens shots (boy large in front, Abraham small behind with the light) because cards cannot be seen from behind;
   the script had the boy small in the distance.
5. The kneeling card is the standing card sunk to the ground without legs; the pose switch at fall impact (frame 13-14) is a one-frame swap hidden by the dust.
6. The light sits 1.35 m ahead of him; in s04b it is moved behind the board (glowP [1.0, -2.5]) so it stays in frame during God's line.
7. Staff shadow (line 15, "same day") is drawn but small in frame; the hook never shows it closely, so the callback is weak.
8. White check on stills (pixels >= 248): light itself stays small; the highest stills are s08a 9.9% and s08b 7.0%, which is the white thought bubble, and clouds give about 3% everywhere.
9. Not verified in motion (no render): walk cycles in s14b / s15b, the 3-frame dissolve into s09, dead-frame and hard-cut numbers. s05a is the one deliberate hard cut.

## Executive round 1 (REWORK 7.3): all 8 fixes applied, 30 Dec
Re-render ONLY these frame ranges (inclusive; each includes the shot's own incoming dissolve and its 6-frame tail under the next shot), bundle /home/claude/bundle_q103 (rebuilt):
104-149 (s02a), 183-226 (s03a), 260-323 (s04a), 670-753 (s07a+s07b), 1012-1057 (s11b), 1130-1175 (s13a), 1430-1566 (s16b+s16c+s17a). 467 frames. Frame counts unchanged (40 shots, 1710).
1 s04a reframed (cam [2.3,1.0,4.6]->[2.0,1.05,4.2], look [0.65,0.9,-0.2], fov 50, glow 2.3): shaft stands against the sky right of the board; white 1.7-1.9%.
2 s07a starts on his knees; s07b tips from the knees to prone (frames 3-10 of the shot, flat by f718 = 23.93 s), dust ring k 0.55, then shaking.
3 clay ABRAM tag removed from s03a. 4 canaan off in s02a, s11b, s13a.
5 s17a: prone push-up (13 frames) -> knees -> standing by frame 34 -> beard brush.
6 s16b/s16c: look y 13.5-13.9, fov 38-36, scroll slides to [1.9,25.5,-50] at scale 5.2: ridge lights, bright light and whole scroll in frame to the end.
7 finish.json: 17:18 badge to y 250 and caption to 1430 from 33.5 s; 14.3-15.66 s caption y 1250, badge y 1180.
8 sfx_cues.json (scripts/q103 and work/q103): no per-line voice gain exists in sfx_mix.py, so music and beds are ducked 3 dB more under both God lines (duck_out) and the hits inside them lowered to -20; banjo moved to 16.15 s.
Engine: one change in my own rc/CardProne.ts (the head cut-out ignores `down`), which only affects prone shots that also set `down` (s07b, s17a). check_paths OK. Check stills: work/q103/stills/r1.

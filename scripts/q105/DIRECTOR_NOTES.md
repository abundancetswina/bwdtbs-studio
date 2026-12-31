# q105 "She Laughed Inside. Someone Heard." (Genesis 18:1-15) — director notes, 31 Dec 2026

## Render
From `remotion/` (bundle built at /home/claude/bundle_q105; rebuild with `npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q105` if any source changes):

    npx remotion render /home/claude/bundle_q105 Episode /home/claude/bwdtbs-studio/work/q105/q105_raw.mp4 --props='{"ep":"q105"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell

Then captions and finish as usual (`v5_capsegs.py work/q105`, `v5_finish.py ... remotion/src/ka5/episodes/q105_finish.json`), sound with
`python3 ka_docs/rc/sfx_mix.py <finished.mp4> work/q105 scripts/q105/sfx_cues.json <out.mp4>` (a copy of the cue sheet is in work/q105/).

- Total frames: 1611 (53.7 s at 30 fps; the voice is 52.59 s, tail 1.11 s). Shots: 39, all rig 'card'. `check_paths` = paths OK.
- NOT rendered (stills only, as briefed). Stills: work/q105/stills (39 shots at 60% + frames 0, 30, 75, 1610, scale 0.35); five rounds looked at.
- Music: mood hopeful = Resolutions with music_offset 172 (not 70 / 110 / 150): the quiet passage first, the track opens up at about 28 s, just before God's first line.
- Set share: `mamre` 100% (new). Inside the tent 13 shots / 527 frames (33%); outside by day 22 shots / 904 frames (56%); the same place at night for the Luke scroll 4 shots / 180 frames (11%).

## What is in the cut
- Hook: frame 0 = from inside the dark tent, camera rushing to the bright door, Sarah already laughing into her hand (eyes creased, shoulders
  shaking, lips hidden), the three and Abraham small in the glare. 1.47 s: low angle, gold light swells through the doorway, the curtain billows in;
  2.2 s she freezes, eyes wide; 2.53 s snap push-in on her eyes. Hook title on the dark tent roof until 2.5 s.
- Acting inside shots: laugh / freeze (s01a-b, s11), hand comes down (s01d, s12c), run + kneel + bow to the ground (s04c), run in and hand-flapping,
  kneading (s05a), run, stop, point, servant leads the calf off (s05b), puffing on the pole (s05c), eating (s06), thumb over the shoulder (s08),
  turn to the tent (s12a), spread hands (s12b), step into the door (s14), head shake (s15), hand off the curtain, eyes drop (s16).
- Bible-check picture rules: Sarah always IN the door, curtain gathered to the post; visitors = cards visitor1-3, identical but for the seed, never `talk`,
  out of frame in s07, s08, s12a-c, s13a-b, s14-s17; God's lines = `din` (doorway full of light, from inside) or `glow` (light in the air), in frame
  from the first frame of s12a, s13a, s16 and pulsing with the `god` track; 99 tag carries GENESIS 17:1; Luke 1:37 on a scroll headed
  LUKE · THE NEW TESTAMENT · LATER under stars, no figures, whole words only; last shots: lidded lowered eyes, straight mouth; plain woven basket.
- Badges (finish.json): GENESIS 18:9 18.49-21.34, 18:13 29.43-33.73 (y 250 during s12b, where Abraham's beard reaches the default place),
  18:14 34.08-36.16, 18:15 38.05-41.22, LUKE 1:37 47.18-49.08. The optional 18:10, 14 badge on line 9 is NOT used.

## New in the engine (all behind new names; other episodes render as before)
- rc/Mamre.tsx (own file), set `mamre`, options on `shot.mam` (all keyframable): goat-hair tent with a real dark interior (liner, rugs, poles, jars,
  kneading trough with three measures, plain woven basket), door curtain `flap` / `ripple`, awning, terebinths, dry summer ground, mat + `meal`,
  `wash` jar and basin, `stone` MAMRE · CANAAN (blank back: on only in s03c), cattle `herd` + `calf`, heat `shimmer`, the LORD's light `din` (doorway,
  seen from inside) and `glow` / `glowP` / `wide` (in the air), `cradle` (light in the basket), scroll `scrollK/P/S` + `verse` + `lamp`.
  Why: camp (27, 29 Dec) and pasture (30 Dec) may not be reused, and no set could be filmed from inside a tent.
- ka5/Engine.tsx (6 small insertions): import, light RCHEAT, set name `mamre` + `mam`, the Mamre branch, RCHEAT in the daylight rim list, holds `'hush'`.
- rc/Card.tsx (5 small insertions): cards visitor1-3; arm `thumb` (+ a drawn thumb); `holds: 'hush'` (flat hand over the mouth, used with arm `taste`);
  `shake` now also bobs a standing card (prone cards never reach that line; q103 only keys shake on prone frames).
- rc/obstacles.ts: `mamre` footprints. Root.tsx: Q105 registered. Episode file maps the card `sarai` to the voice key `sarah` for mouth and shapes.
- Episode helper `inCam`: interior cameras keep their look point 2.2 m ahead so the engine's arrival move cannot push the lens through the tent wall.

## Could not solve / open
1. s02b (the second Genesis wide) is the weakest picture: the great tree's dark crown fills the top third and the herd is not in it.
2. s04c: from the side the three visitors overlap into a stack (cards at one depth); the bow is the q103 prone pose after a 5-frame kneel.
3. The LORD's light outside reads as a sunburst with rays (s12a, s12b, s16); in s16 it sits above the awning, near real clouds.
4. s13a: the basket is very large and pale in the gold light; the weave is soft.
5. Abraham's resting mouth (the beard's mouth opening) still reads slightly open in s05a-c, s07, s12a-b (old card design; not redesigned).
6. s14 / s15 start: Sarah's arm goes straight out to the curtain (`rest`), a stiff line; there is no real grip on cloth.
7. Heat shimmer is pale wavering bands far off, hardly visible in close shots; no real refraction.
8. Not verified in motion (no render): the run cycles (s04c, s05a, s05b), the 5-frame kneel-to-prone switch, the curtain billow, word-by-word
   timing of the verse (keyed to about 0.2 s a word from 47.3 s), dead-frame and hard-cut numbers. No hard cuts are set (xin 6, or 3 on s01c and s17).
9. No calf / cattle recording in the sound library; the meal has a 1.3 s low murmur bed only.
10. `npx tsc` (explicit options, as on 30 Dec): only the usual JSX-intrinsic errors that every rc file gives; none of another kind in my files.

## Executive round 1 fixes (REWORK 6.3), 31 Dec — stills only, frame total unchanged (1611); shots now 40 (s04c split in two, same 49 frames)
Re-render ONLY these frame ranges (inclusive; bundle /home/claude/bundle_q105 rebuilt from scratch; each range holds the changed shot, its incoming dissolve and its tail under the next shot):
0-49 (s01a), 141-181 (s02a), 358-519 (s04c_runs, s04c_bows, s05a, s05b, s05c), 552-599 (s07), 780-831 (s10b), 878-980 (s12a, s12b), 1186-1248 (s16), 1411-1610 (s19a, s19b, s20, s21a, s21b). 730 frames.
1. s12b: wide and low; the light (glow 1.3, wide 3.5) is the biggest thing, upper centre; Abraham small lower-left (head about 200 px), eyes and head toward the light, one hand shading his eyes, `shut` mouth, no hand-spread.
2. New card option `shut` (Act + Card): the beard's mouth opening is covered and one dark line drawn. Set on Abraham in s02a, s04c, s05a-c, s07, s12a, s12b, s16, s21b (never on s08, his talk shot). s07: eyes and head turned to the tent for the whole shot; incoming dissolve cut to 2 frames so no visitor ghost lies under the quote.
3. s02a: the pull-out starts looking down at the threshold, so his face is above the caption band from f141; the plaque rises into frame by f160.
4. s04c is two shots: s04c_runs (358-381) low by the guests' feet, he sprints at the lens from the door; s04c_bows (382-406) low from the side, 11-frame kneel (f386-397), bow to the ground f398; the three stand apart, not stacked.
5. New card expression `caught` (raised inner brows, small down-turned mouth, sweat bead) on Sarah at the end of s16, in s20 (from f18), s21a, s21b; s21a: a glance up at the light and down again. New set option `cloth2`: a folded cream cloth standing above the basket rim (s20, s21a, s21b only).
6. s05a: he is in by f8 and flaps both arms four times, Sarah tips over the trough and kneads; s05b: a small pale calf led across the foreground by the servant while Abraham runs up and jabs a finger (set option `calfLight`); s05c: heave every 10 frames, heavy lean on the pole, the 99 tag spins up and overshoots.
7. s16: camera at door height pushing in (Sarah about half the frame height), Abraham by the door post, the light low between and in front of them (glowP [-0.42, 1.25, 1.3], wide 1.25).
8. s01a: push-in doubled (2.0 m), shake 1.7, faster sway. s19a -> s19b is a clean cut; the scroll shows only the words already spoken (4 at the cut, then will / be / impossible.”). s10b: no arrival swing (the pole no longer crosses her face).
Engine: `shut` (Engine.tsx Act + prop; Card.tsx), `caught` (Card.tsx), `calfLight`, `cloth2` (Mamre.tsx): all new names; shots that are not re-rendered draw exactly as before.
finish.json: unchanged. sfx_cues.json (scripts/q105 and work/q105): the bow thud moved 12.9 -> 13.27 s, run steps extended to 12.85 s.
Still weak: s04c_bows has the dark tree crown over the top third and a guy rope across the foreground; Abraham ends near the right edge. s05b: the servant leaves frame by f462; far cattle are still brown ovals. s12b: the shading hand is small at that size. Stills: work/q105/stills/r1, r1b, r1c, r1d.

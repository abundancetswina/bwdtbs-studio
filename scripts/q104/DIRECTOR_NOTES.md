# q104 "Not One Pen-Stroke" (Matthew 5:17-20) — director notes, 30 Dec 2026

## Render (one pass, nothing rendered yet: stills only)
Bundle is built: /home/claude/bundle_q104 (rebuild after any edit: `rm -rf /home/claude/bundle_q104 && npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q104`, from remotion/).
From remotion/:
`npx remotion render /home/claude/bundle_q104 Episode /home/claude/bwdtbs-studio/work/q104/q104_raw.mp4 --props='{"ep":"q104"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast`
Then (repo root): `cp work/q104/segs.json` is already copied to episodes/q104_segs.json; run `python3 ka_docs/v5_capsegs.py work/q104`, then
`python3 ka_docs/v5_finish.py work/q104/q104_raw.mp4 work/q104 remotion/src/ka5/episodes/q104.ts remotion/src/ka5/episodes/q104_finish.json work/q104/q104_fin.mp4`
`python3 ka_docs/rc/sfx_mix.py work/q104/q104_fin.mp4 work/q104 scripts/q104/sfx_cues.json work/q104/q104_final.mp4`

## Numbers
- Total 1794 frames = 59.80 s (voice 58.69 s + 1.1 s tail; under the 60.0 s limit). 34 shots, all rig 'card'. `node tools/check_paths.mjs src/ka5/episodes/q104.ts` = paths OK.
- Hill set: 559 frames = 31% (s02a-b, s04a-b, s06a, s08a-b, s08d, s09, s10c), first light (RCDAWN) instead of day/gold, new angles (side crane, low track, from above).
- Jesus = the same `jesus` card as q100/q102, seated on the same rock; talk only in s04a, s04b, s06a, s08a, s08b. Nobody else has talk.
- Badges only on the three quotes (5:17, 5:18, 5:20); the 5:20 badge drops to y 1500 for 43.5-44.67 s (crowd faces). Question card 56.6 s to the end over the last spoken line, held.
- Hook (s01_hook, one unbroken 112-frame shot): f0 pen nib on the parchment, stroke 16% written; f9 stroke done, wet, glinting; f16-44 pen lifts off; f46 (1.53 s, on "stays") whip-back; f46-76 desk, ink pot, lamp, letters and wall erode to dust; from f74 (2.47 s) the stroke stands lit over lake, hills and sky. Labels THE LAW (clay) and A PICTURE (paper) in the picture.

## New in the engine (all behind new names; other episodes render as before)
- remotion/src/rc/Scribe.tsx (own file), sets `desk`, `synagogue`, `gate`, options on the new `shot.scr`:
  - `desk`: macro scribe's desk in macro units (1 MU = 1.67 cm; near plane stays 0.1). The page is Genesis 1:1-5 in Hebrew square script (Cardo font, one plane per letter, sharp at any distance; no Tetragrammaton in these verses); `pagePos(line, word, letter)` gives any letter's place. `pen` (nib path), `ink`, `wet` (ink redrawn every frame with moving glints), `blow: [at, frames]` (noise-mask erosion of every desk part + 640 dust sprites + the "vista" of lake, hills, sky that stays), `lit`, `rings` (gold ring on a letter), `full` (finished page), `rest` (pen lying), `real` (the same desk at 1/60 in a small room for a card scribe). Unlit materials, so it looks the same under any light preset.
  - `synagogue`: lamp-lit Galilean hall (benches, columns, beams, hanging lamps, light shafts with dust), scroll cabinet (`doors` 0..1, `tags` 0..2 = THE LAW / THE PROPHETS), reading table and scroll (`scroll` position, `unroll` 0..1). Lamps reuse the q102 `OilLamp b` model, so every lamp is the same model.
  - `gate`: stone wall with an arched gateway filled with warm light (gradient, not white), steps, path, pre-dawn sky; `gl` light level, `out` for the view from inside (long shadow on the path).
  - `ScrProps` `fg`: soft blurred foreground fixed to the camera ('olive', 'grass', 'lamp', 'col', 'arch').
- Engine.tsx: import, the three set names (+ INDOOR), `scr?: ScrO`, three render branches, the ScrProps line, RC_FIRES for the new sets (warm flicker on cards), Act.holds 'pen' | 'scroll'.
- Card.tsx: cards `scribe`, `pharisee`; arms `write`, `count` (draws 1-4 fingers, one more every 7 frames), `carry`; holds `pen` and `scroll` drawn IN the hands (they move with the arms: the answer to "cards cannot grip").
- obstacles.ts: `synagogue`, `desk`, `gate`. Root.tsx: Q104 in EPS.
- Why: no RC set existed for a scribe's desk, a synagogue or a gateway; the hook needed a real dissolve to dust.
- Type check: there is no tsconfig in remotion/, so `npx tsc --noEmit` only prints help. Checked with explicit flags (script in the notes of the run): no error in Scribe.tsx, Engine.tsx, Card.tsx, obstacles.ts, Root.tsx or q104.ts; the older errors in ka/Actor.tsx, HandsV6.tsx and judas4.ts are not from today.

## Motion inside shots (executive notes of 29 Dec)
Every shot has a camera move (arrival + drift, `cine.hand` on the new sets). Poses change inside shots, not on cuts: arms blend (open, bless, extend, offer, carry->offer, write<->hold, count->offer), head pitch/yaw keys, emotion mixes; one walking shot (s04c, the attendant carries the scroll down the step). Gold rings and tags pop in mid-shot.

## Could not solve / to watch
1. No pen-scratch recording in remotion/public/sfx (none synthesized). Frame 0 uses the dramatic hit + a real wood tap + riser (rate 1.6) into the impact on "stays". Scroll sounds use the page-turn recording. A reed-on-parchment recording would be worth adding to the library.
2. Stills only: the blow-away (f46-76) was judged from 8 stills, never in motion. If the erosion reads as blotches rather than dust, raise the dust count or shorten `blow` to [46, 24].
3. s12a / s06e: the pen lying by the stroke reads dark in the tight macro (only its stained nib is in frame); it reads as a reed once s12b pulls back.
4. s07b: seated cards on the stone bench still show the `sit` legs, so they read as perched rather than seated.
5. Sprite/particle sets (640 dust sprites, ~200 letter planes) made stills about 4-6 s each while the lf10 render was running; expect the full render to be slower than q102's 32 min.
6. In s11a the arch is a soft dark vignette (camera-fixed), not real stone in focus.
7. finish.json uses "music_offset": 110 (Resolutions) so the bed differs from q100 (70) and q102 (150); not listened to.
8. Hebrew page: letters come from the system font Cardo; if a render machine lacks it the fallback is FreeSerif / DejaVu (still Hebrew, plainer).
Helper for stills at chosen frames: copy work/q104/frames_still.mjs into remotion/ and run `node frames_still.mjs /home/claude/bundle_q104 q104 <outdir> 0,30,60`.

## Executive round 1 fixes (30 Dec, after REWORK 6.7) — stills only, frame counts unchanged (1794), paths OK
Re-render these frame ranges (bundle /home/claude/bundle_q104 is rebuilt), then splice with ka_docs/rc/splice.py:
- 0-117 (s01_hook + its tail under s02a's dissolve)
- 462-557 (s04c_lift, s04d_open)
- 644-691 (s05c_tittle)
- 758-951 (s06b_heaven, s06c_jot, s06d_tittle, s06e_page)
- 1652-1793 (s12a_stroke, s12b_page)
What changed: (1) letters never erode: in a `blow` shot the written lines stand up whole with the stroke and leave frame as the camera pushes in; (2) `blow` shots use a small shader (fine world-space noise, front running right to left with the wind, thin sand rim), 1500 dust sprites of constant screen size, lamp and pot out of the whip-back frame; (3) reed stays in frame to f34, glint sweeps the stroke f21-29, THE LAW pops at f22, A PICTURE sits above the stroke / upper left; (4) s06b is the real hill set at first light (hill share now 621 frames = 34.6%, just over a third, by the executive's request); hook vista has a full-width lake, inked far hills, tufts and flowers; (5) s12a = the hook camera, yod alone, no pen; lying pen in s06e/s12b is tan; (6) A PICTURE removed from s06c/s06d; `cap: true` lowers parchment and lamp gain in s06e and s12b; (6b) attendant is the beardless `winner` card, mouth closed; a hair of space before the dalet (moves only that letter: s05c re-rendered).
Finish: sfx whooshes moved to 10.80 / 22.50 / 36.30, boing 47.35 and banjo 47.5 removed; 5:20 badge at y 300 for 43.5-44.67 s; ka_docs/v5_finish.py has two new optional keys (default off): "cap_long": 9 (a caption chunk closes at 2 words when one has 9+ letters) and "cap_hide": [[56.6, 61]] (no caption under the question card). Re-run v5_finish.py and sfx_mix.py after the splice.

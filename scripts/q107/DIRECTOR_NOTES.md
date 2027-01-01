# q107 "He Haggled With God. God Never Said No." (Genesis 18:16-33) — director notes, 1 Jan 2027

## Render
From `remotion/` (bundle built at /home/claude/bundle_q107 from the final sources; rebuild with `npx remotion bundle src/index.ts --out-dir /home/claude/bundle_q107` if any source changes):

    npx remotion render /home/claude/bundle_q107 Episode /home/claude/bwdtbs-studio/work/q107/q107_raw.mp4 --props='{"ep":"q107"}' --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell

Then captions and finish as usual (`v5_capsegs.py work/q107`, `v5_finish.py ... remotion/src/ka5/episodes/q107_finish.json`), sound with
`python3 ka_docs/rc/sfx_mix.py <finished.mp4> work/q107 scripts/q107/sfx_cues.json <out.mp4>` (a copy of the cue sheet is in work/q107/).

- Total frames: 1620 (54.0 s at 30 fps; the voice is 52.98 s, tail 1.02 s). Shots: 38, all rig 'card'. `check_paths` = paths OK.
- NOT rendered (stills only, as briefed). Stills: work/q107/stills/final (38 shots at 60% + frames 0, 20, 30, 39, 75, 1619; scale 0.35; contact sheets sheetNN.jpg with the badge and caption bands marked). Rounds looked at: r0 (4 test frames), r1 (all), r2 (all), r3 (22 frames), final (all).
- Music: mood hopeful = Resolutions, music_offset 30 (not 70 / 110 / 150 / 172). Not listened to.
- Set share: `ridge` 100% (new). Mamre's trees are seen only in s02a (frames 100-145, 1.5 s, far off on a rise; option `trees`); no tent anywhere.
- Light: RCLATE shots 1-19 (0-789), RCEVE shots 20-35 (790-1499), RCBLUE shots 36-38 (1500-1619).
- Hard cuts: none (`xin` 6 by default; 3 between two shots of Abraham; 2 into and out of the Scripture scroll, s16).
- Word timings used for the beats: work/q107/tools/words.json (ka_docs/v6_words.py on voice.wav).

## What is in the cut
- Hook: frame 0 = Abraham (about 37% of the frame height) already mid-step toward the light, staff in hand, the other hand coming up; the hazy knot of cloaks goes down the path behind his left shoulder; the camera pans with him and the gold shaft comes into the right of the frame (clear by f39). f48: the staff plants with a puff (s01b). f65-72: chalk "50" slams over the far city, then the heading WHAT IF…? (s01c). Hook title HE HAGGLED / WITH GOD. at y 190 until 2.05 s (ends on the cut to s01c, so it never lies on the chalk).
- Acting inside shots: step toward the light (s01a), staff plant with a knee dip (s01b, s05b), hand up with five fingers (s01c, s07a), hand to chest + bowed head (s02b), looks up, hands open (s02c), host's gesture while walking (s03a), head bows at the voice (s04a), eyes turn from the men to the light (s05b), turn + two steps + hand to chest (s05c), hand opens to the light (s06a), swing to the city and back (s06b), hand sinks, worry (s07b), breath out, shoulders drop, smile (s08a), finger creeps up again (s08b), finger / look round / nod (s09a, s11a), half step + bow in stages knees-back-head + palms down (s10a), rises, finger (s10b), scales mime with head and eyes (s11b), finger on "once more" (s12a), ten fingers (s12b), hands down + bow in stages (s13a), looks at each hand, then up (s14b), hands to chest, head bows / lifts (s15a, s15b, s16), watches the light go (s17a), turns, two steps, hand on staff, pulls it with a puff (s17b), walks home, one look back (s17c).
- Bible-check picture rules: "the men" are never cards: one merged, hazy mass of hooded cloaks from behind (set options `men` / `menP`), no outline between figures, no face, never lit; in s04a the light is in the middle, Abraham left, the men far right and half hidden by the lip. God's lines: shaft of light in frame from the first frame of s04a (f340), s08a (f708), s13a (f1156), biggest thing in frame, Abraham small, off-centre, turned to it, `shut`. Outcry = six thin wavy ink lines rising over the city (s04b). No smoke, fire or glow; last frames = window lamps only, ring gone by f1594. Chalk: heading WHAT IF…?, numbers, ticks (narrated Yes), figure-marks in a dotted box with "?", dotted gold ring. Line 8: breath out (s08a f718-732), finger up again (s08b f777-787). Line 16: scroll fixed to the camera, heading HEBREWS · THE NEW TESTAMENT · LATER, whole words only after each is spoken (keys at word ends f1431, 1442, 1452, 1457, 1462, 1478, 1483, 1491), then the plain note "them = all who come to God through Jesus" (f1494); camera drifts sideways, no push on city or ring; Jesus is not drawn.
- Badges (finish.json): GENESIS 18:20 11.47-14.29; 18:23 17.65-20.61; 18:26 23.72-26.11 (y 200: the ring's lower edge reaches the default place in s08b); 18:30 28.75-31.27 (ends before the "30" and "20" ticks); 18:32 34.83-41.33 (off before line 14 at 41.83); HEBREWS 7:25 47.57-49.73. No staging badge. Question card from 50.17 s to the end at y 200: WHO WOULD YOU / STAND THERE AND / PLEAD FOR?

## Mouth list (every shot under a voiced line; Abraham is the only card in the Short)
| shots | line / speaker | Abraham | shut |
|---|---|---|---|
| s01a-s01c, s02a-s02c, s03a | 1-3 narrator | visible | yes (s03a is a side-view walk: the side view draws the closed expression mouth) |
| s03b, s03c | 3 narrator | not in frame | - |
| s04a | 4 god | small, left, turned to the light | yes |
| s04b | 4 god | not in frame (light + city + lines) | - |
| s05a | 5 narrator | not in frame | - |
| s05b, s05c | 5 narrator | visible | yes |
| s06a, s06b | 6 abram | SPEAKER, `talk` | no (never `shut` with `talk`) |
| s07a, s07b | 7 narrator | visible, off-centre | yes |
| s08a, s08b | 8 god | small right of the light / lower right under the chalk | yes |
| s09a | 9 narrator | lower right | yes |
| s09b | 9 narrator | not in frame | - |
| s10a, s10b | 10 abram | SPEAKER, `talk` | no |
| s11a, s11b | 11 narrator | visible | yes |
| s12a, s12b | 12 abram | SPEAKER, `talk` | no |
| s13a | 13 god | small, left of the light | yes |
| s13b, s14a | 13 god / 14 narrator | not in frame | - |
| s14b, s15a, s15b, s16, s17a-s17c | 14-17 narrator | visible | yes |
`shut: true` is the default of the cast helper AB(); AT() (talk) is used only in s06a, s06b, s10a, s10b, s12a, s12b.

## New in the engine (all behind new names; other episodes render as before)
- rc/Ridge.tsx (own file), set `ridge`, options on `shot.rdg` (all keyframable): plateau, cliff lip, grassy spur with the path, plain of the Jordan 48 m below (fields, river, road), small walled Sodom with `lamps`, far mountains, wind (bending grass, chaff), `marker` (SODOM + arrow; blank back, on only in s03b), `trees` (s02a), `staff` / `staffY` / `puff`, `men` / `menP` / `menA`, the light `glow` / `glowP` / `wide` / `pulse` / `lift` (pulses with the `god` track), chalk `head` / `nums` / `ticks` / `flash` / `bump` / `solo` / `marks` / `chalkA`, `ring` / `ringA`, `outcry`, `nation` (fan of tents), camera-fixed scroll `scrollK` / `scrollY` / `scrollS` / `verse` / `note`, `dim`. Why: every set of 29-31 Dec was barred and no set had a height to look down from.
- ka5/Engine.tsx (6 small insertions): import, lights RCLATE / RCEVE / RCBLUE, set name `ridge` + `rdg`, the Ridge branch, RCLATE / RCEVE in the warm-rim list.
- rc/Card.tsx (3 small insertions): arm poses `finger`, `five`, `ten`, `scaleA`, `scaleB`, `calm`, `host`, and one block that draws their fingers / palms. No new card: Abraham is the existing `abram`.
- rc/obstacles.ts: `ridge` footprints. Root.tsx: Q107 registered.
- Helpers of my own: work/q107/tools/stills.mjs, sheet.py, mksheets.sh.

## Could not solve / weak (honest list)
1. "The men" read as a brown hazy lump with dust rather than clearly as cloaked walkers (s01a, s03b, s04a, s05a); in s03a the mass is large at the left edge and reads almost as a boulder. It obeys the "never countable" note but is the weakest drawing in the Short.
2. Hook: the hero is about 37% of the frame height at frame 0 (bar 35%) and the light is only a pale band at the right edge until about f30; the walk is one step in front view.
3. s01b (staff plant) is a macro of staff foot, hem and sandals; the staff passes down through a resting hand, there is no grip.
4. The spur's top is unlit and a little browner than the plateau (s03b, s13b, s14a); far mountains are big smooth lavender masses with a visible seam between two of them.
5. In the wide count shots (s07b, s08b, s09a, s11a) the chalk numerals are about 12% of the frame width and the figure-marks box is too small to count; they are large in s01c, s09b, s13b, s14a.
6. s04b: the city is small under the ink lines and the light is a broad pale band; s13b and s14a have no light in frame (it is there from the first word in s13a).
7. s15a / s15b: the scroll is empty except for its heading for 3.2 s before the verse starts.
8. Dusk (s17b, s17c): the ground is dark plum; the engine's 120 stars are more than "first stars"; the staff-pull puff is grey.
9. Turns are card flips; the bows are `down` + `tip` + head pitch (a leaning card). Not verified in motion (no render): walk cycles, flips, chalk pop timing, dead-frame numbers.
10. White clouds of the engine sit behind the chalk heading in some count shots; measured near-white area 3.3-4.3% of the frame in the light shots, mostly those clouds.
11. No chalk or tick recording in the sound library: a ceramic tap stands for chalk and a pitched wood tap for each tick.
12. `npx tsc` on my two files: no errors other than the usual JSX-intrinsic ones.

## Fix round 1 (Bible check of the cut + executive round 1, REWORK 6.8), 1 Jan 2027 — stills only; 38 shots, total 1620 unchanged
Re-render ONLY these frame ranges (inclusive; bundle /home/claude/bundle_q107 rebuilt; each range ends on the last frame of the next shot's incoming dissolve):
0-105, 234-309, 340-467, 626-829, 944-995, 1300-1619 = 886 frames. No shot added, removed, split or reordered.
New shot lengths at the end (everything from s14b on is re-rendered anyway): s16 1424-1539 (116 f), s17a 1540-1561 (22 f, `cut: true` on the word onset "finally" = the Short's only hard cut), s17b 1562-1591 (30 f), s17c 1592-1619 (28 f).
- B1: the note "them = all who come to God through Jesus" comes in at f1490 with the last word and stays to f1539 (50 frames, 1.67 s); the scroll is left by a clean cut at f1540, no dissolve over its letters. Question card starts 51.5 s.
- B2: the men are one merged mass of rounded hoods seen from behind: each piece filled on its own (the old single path left eye-shaped holes), one outer line, no discs with faces, no inner marks; long folds and stepping legs in dust. Visible in s03a, s03b, s04a, s05a. They are no longer in the hook (s01a).
- E1: s08b is filmed from far back on the plateau (fov 50): the gold shaft fills the right of the frame for the whole shot, Abraham small beside it, turned to it (a glance at the tick at f764-772), finger from f777; city + ring + "50 ✓" on the left.
- E2: s01a: Abraham 51% of the frame height at f0, free hand up with spread fingers (new arm `price`), gold shaft in the right of the frame from f0, push 0.9 m in 10 frames. s01b: whole figure with staff, gripping hand, both sandals and a larger puff (f48-61).
- E3: set option `bold` (s01c, s07b, s08b, s09a, s11a only): numerals and ticks 1.5x (1.75x in s08b), row spacing 6.2, solid plum outline, heading in #ffcf4a; figure-marks box removed in those wide shots (kept in s09b, s13b, s14a, which are not re-rendered and draw as before).
- E4 (finish only): 18:23 and 18:30 at y 200; 18:32 34.83-40.00 at y 200 and 40.00-41.33 default; HEBREWS 7:25 at y 880 (between the scroll and Abraham).
- E5: xin 3 on s07a, s07b, s14b (and s15a).
- E6: dusk: extra blue-violet ambient light, warm rim (RCBLUE added to the engine's warm-rim list), windows 1.7x with a 4.6 m halo, sand-coloured puff, 30 camera-fixed stars drawn by the set (the engine's 120 are off for the `ridge` set), s17c zooms from fov 46 to 36 so the city grows about 1.3x; ring gone by f1588.
- E7: s15a has no scroll and no dim (camera rises, chalk fades, hands come down); in s15b the scroll unrolls f1410-1421, first verse word f1431. Page-turn cue moved to 47.0 s.
- E8 (finish only): "cap_long": 1 in q107_finish.json = every caption chunk closes at 2 words. The finisher has no character limit; a 2-word chunk can exceed 16 characters (for example "intercession for").
- Also: outcry (s04b) is now rising sound arcs instead of wavy lines. Where `shaftK` is set (s01a, s08b) the shaft is drawn with normal blending, so it stays gold: near-white area measured 1.6% (f0) and about 1% (s08b).
- Engine (fix round): Engine.tsx 2 tiny insertions (stars off for set `ridge`; RCBLUE in the warm-rim list); Card.tsx arm `price` + its fingers (my own lines); Ridge.tsx options `bold`, `shaftK`, `puffK`, new men drawing, sound arcs, dusk changes. Shots outside the ranges use none of these.
- Stills: work/q107/stills/fix (31 frames + sheets; chk.jpg has the hook-title and Hebrews-badge boxes drawn).
Still weak after the fix round: the men are a hooded mass that can still read as a bush at small size (s03b, s05a) and are a hazy shape at the frame edge in s03a; the hook no longer shows them walking away; s16 is one 3.9 s shot; the light in s01a / s08b is a broad gold veil rather than a tight shaft; chalk numerals are 84-96 px high in the wide shots only by calculation, not measured on a full-size frame; nothing verified in motion.

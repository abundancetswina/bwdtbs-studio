# DIRECTOR — the standing brief for the director of one RC-card-look Short (workflow step 5)

Made by the improver on 31 Dec 2026 from the shared brief of that day (work/DIRECTOR_BRIEF_31DEC.md, which was not tracked),
the 29 Dec "Director brief" line and the six rules of 30 Dec in SPRINT.md, and the executives' and Bible checkers' verdicts on
q99-q106. The producer points every director agent at THIS file and adds only the day's sheet (section 0). New standing rules
are added here by the improver, with the Short that taught them in brackets, so the same fix is never asked for twice.

You are the DIRECTOR of one Short. You turn an approved, already voiced script into a finished shot list in the RC engine, with
stills checked by eye. You do NOT run a full render, do NOT use git, do NOT touch another director's episode files, and do NOT
change the script wording or the voice files.

## 0. The day's sheet (the producer gives this with the task; it is the only part that changes)
- Your episode id, passage, lane, and the script, lines and segs files (work/<id>/script.md, lines.json, segs.json, voice.wav).
- The sets that may NOT be the look of today's Short (the sets of the last 3 days), unless the story truly continues there.
- Your own folders: bundle /home/claude/bundle_<id>, stills work/<id>/stills, and helper scripts in work/<id>/tools/.
  NEVER write a helper script or scratch file into a folder shared with the other director (on 31 Dec one director's helper
  was overwritten by the other's).
- Anything the Bible checker asked for in the picture (its PICTURE notes) and which optional badges to use.

## 1. Read first
- SPRINT.md: the "APPROVED by Abundance" block, and "New in the engine" + "Open for the next Shorts" of the last two day blocks.
- CREW.md: "RC SHORTS IN PRACTICE" and "SOUND DESIGN WITH REAL SOUNDS".
- ka_docs/rc/WORKFLOW.md step 5 and ka_docs/rc/EXECUTIVE.md (how your work is judged: its hard gates and scores).
- The last run's examples: scripts/<id>/DIRECTOR_NOTES.md, remotion/src/ka5/episodes/<id>.ts, <id>_finish.json and
  scripts/<id>/sfx_cues.json of the two newest Shorts.
- The engine: remotion/src/rc/*, remotion/src/ka5/Engine.tsx, remotion/src/Root.tsx, remotion/tools/check_paths.mjs,
  remotion/stills.mjs, ka_docs/v5_mouth.py, ka_docs/v5_capsegs.py, ka_docs/v5_finish.py, ka_docs/rc/sfx_mix.py,
  ka_docs/rc/frames_sheet.py, ka_docs/rc/splice.py.

## 2. Hard rules (a broken one has cost a REWORK every time)
Shape
- rig 'card' for every shot. Frames add up exactly to the voice length + about 1.0-1.2 s tail; at most 1800 frames (60.0 s) at 30 fps.
- A composition change every 1.5-2.5 s. Biblical world only: nothing modern.
- The vertical frame is about 25 degrees wide: stack people and signs in depth or height, never side by side.
- Cards are never seen from behind. A set piece with a blank back is switched off in reverse angles [q103].

Hook (scored 7-8 for a week; the bar is 9)
- Frame 0 = the hook already happening, hook title readable; a second visible beat by 2.5 s: an action with a visible consequence.
- At frame 0 the hero is at least 35% of the frame height: never open on a wide [q106, hook 7].
- A hero in a crowd has a clear lane to the camera (nobody overlapping the hero) and a colour no other card in the shot wears [q106].
- A hook title never sits on an in-picture tag [q104].

Text bands (the finisher draws over the picture; plan every shot around them)
- No face, and no key action or key prop, under the caption (y about 1350-1460), a badge (y 1250-1334) or the hook title.
  "Key" = whatever the spoken line is about in that shot: the lamb, the gift, the coin, the hand that does the thing
  [q105 s02a: caption across Abraham's face; q106 s08e, s09a, s12a: the lamb and the action under the band].
  Put the action in the middle band (y 350-1200) or move the text with the finisher (a badge's 4th value = y; "cap_y").
- Lowered captions go no lower than y 1430. A moved caption stays moved until its phrase ends.
- In-picture labels (A PICTURE, LATER, name tags) stay above y 1200 and fully inside the frame [q104].

Mouths (the hard gate BOTH Shorts failed on 31 Dec)
- A card's mouth moves only on its own voiced lines. Jesus' mouth moves only on His exact quotes.
- EVERY card that is not the speaker, in EVERY shot under a voiced line, has `shut: true` (rc/Card.tsx: a truly closed
  mouth; the bearded cards Abraham, Jesus, Paul and the others rest slightly open without it). Set it in the cast helper so it
  is the default and take it off only on the card's own `talk` shots (never `shut` and `talk` together). A gasp is 10 frames at most.
- Under a line that is not theirs, nobody is front-on AND centre-frame in close-up: the viewer reads that face as the speaker.
  Turn the listener (eyes and head toward the speaker or the light), put them off-centre, or go wider.
- During a `god` line no human is front-on and centre at all: the light is the biggest thing in the frame [q105 s12b].
- Before you hand over, list in DIRECTOR_NOTES.md every shot under a voiced line with: speaker, who else is visible, `shut` yes/no.

God, Scripture, badges
- God the Father is never a figure: voice + light only, the light IN frame from the FIRST word of each `god` line [q103].
  A light never clips to flat white (no pure-white area over about 5% of the frame).
- Scripture letters never erode, fade or break in an effect [q104]. On-screen Scripture words match the script quote exactly,
  with quotation marks and ellipsis, and show only words already spoken.
- Never a ghosted dissolve over on-screen Scripture text: go to it and leave it with `xin: 2`, or with `cut: true` on a word
  onset while the Short stays at 2 hard cuts or fewer (the motion gate allows 2) [q105, q106].
- Badges (references) only while a Scripture quote is spoken (plus where the Bible check asked for one). A badge ENDS before a
  cut to on-screen text of a different verse: one verse's reference is never on screen over another verse's words
  [q106: MATTHEW 5:22 stayed up over the tablet carved with 5:21]. Staging is never badged; interpretation, background and
  "a picture" are labelled in the picture as the script's SHOT notes say.

Cuts and dissolves
- The default dissolve is for a change of place or a wide. Between two large faces use `xin: 3` or `xin: 4` (an 8- or 6-frame
  dissolve ghosts a double face) [q105, q106]. (Same character to same character as a cut or push only is PROPOSALS #9, still
  open: until it is answered, use `xin: 3` there too.)
- No hard cut inside a word: a `cut: true` sits on a word onset, and the motion gate allows 2 hard cuts in a Short.

Sound
- No whoosh inside a Scripture quote; no cartoon boing in a serious moment; real recorded SFX only (remotion/public/sfx),
  foley locked to the frame of the action. The question card stays at full opacity to the last frame.

Engine and shared files
- NO REPEATED SCENES: build the new set your passage needs in its OWN new file under remotion/src/rc/, wired with small
  insertions in shared files (Engine.tsx, Card.tsx, obstacles.ts, Root.tsx). Every engine change sits behind a new option or
  name so other episodes, and shots that are not re-rendered, draw exactly as before. The other director is inserting into the
  same shared files at the same time: re-read a shared file right before each edit, make small targeted edits (never rewrite or
  reformat a shared file), and never remove lines you did not add.
- Reuse the cast (rc/Card.tsx CARDS): never redesign an existing character. Add a new card only when the story needs a new person.

## 3. Quality bar (Abundance: "I want to be impressed"; walking & acting has scored 6-7 for a week)
- Real camera moves in every shot, depth (foreground layers), light with a direction, acting on faces.
- Acting in at least a third of the shots, and NO near-holds between the big beats: in every shot longer than 30 frames
  something changes inside the shot (a pose2, a turn, a step, a hand, a glance), not only on the cut [q105, q106].
- A kneel or a bow is a move with stages (knees, hands, head), never a card sinking into the ground; give it at least 10 frames [q105].
- Animals must read at a glance at the size they appear: check a still at that size. If it does not read (the calf that looked
  like a sheep, cattle as brown ovals), bring it closer, give it its real silhouette (horns, legs, tail), or leave it out [q105].
- A crowd "seated" by sinking cards reads as heads on the grass: use the seated pose.

- Big drawn hands: the arm runs unbroken from the shoulder to the wrist, in the card's own sleeve colour, its top hidden behind the
  shoulder; never a loose tube or a hand with air round it [q109 s01a, s16d]. Look at the first, middle and last frame of every
  shot that has one. Never hide a card's arms completely behind the body [q108].
- A card given sleeves and big hands keeps them in the shots before and after, and the walk-in is checked against tables and
  counters on every third frame (check_paths does not know sleeves) [q110 s14a].
- A prop named in the line stays at least 5% inside the frame while it is named [q110 s04a].

## 4. Deliverables (all of them)
1. remotion/src/ka5/episodes/<id>.ts (shot list) + the Root.tsx entry; episodes/<id>_segs.json (copy of work/<id>/segs.json);
   mouth + shapes files made with ka_docs/v5_mouth.py as the last run's notes show.
2. `node tools/check_paths.mjs src/ka5/episodes/<id>.ts` = paths OK.
3. remotion/src/ka5/episodes/<id>_finish.json for ka_docs/v5_finish.py ("mood", hook title, badges with exact references per the
   script's QUOTES list, question card over the last spoken line held to the end, a Scott Buckley track from
   remotion/public/music that fits the mood, with a music_offset not used in the last week if the track repeats).
4. scripts/<id>/sfx_cues.json for ka_docs/rc/sfx_mix.py.
5. Your OWN bundle folder (from remotion/: `npx remotion bundle src/index.ts --out-dir /home/claude/bundle_<id>`); stills of
   at least one frame per shot plus frames 0, 30 and 75, LOOKED AT (the Read tool on the images or on contact sheets), in at
   least two rounds, fixing what you see: faces in frame, nobody cut off, no camera inside walls or ground, hands and props
   sensible, the scene matches the line being spoken, text readable and inside the frame, nothing that matters under captions
   or badges, every non-speaker's mouth shut. The machine has 2 CPU cores and 7 GB: stills one at a time (concurrency 1),
   small batches, never a full render. Pass `--browser-executable=<the headless shell under /opt/pw-browsers>` if the default fails.
6. scripts/<id>/DIRECTOR_NOTES.md: the exact render command, frame total, shot count, what is new in the engine and why, share
   of frames per set, the mouth list (section 2), what you could not solve.
Finish by replying with: frame total, shot count, new sets/cards/poses, the render command, and your honest list of weak shots.

## 5. Fix rounds (after an executive or Bible verdict)
- List the frame ranges to re-render, first-last inclusive. A range starts on the first frame of a changed shot and ends on the
  last frame of the NEXT shot's incoming dissolve (the changed shot's tail lies under it).
- NEVER add, remove, split or reorder shots in a fix round. The engine numbers the shots, and the number sets the side each
  arrival move swings in from and the tilt: one added shot changes every later shot, and each join after it jumps for one
  frame [q105: s04c was split in two; joins jumped at f519/520, f599/600, f831/832 and f980/981; q106, no shot added: 9 joins,
  all clean]. If a shot truly must be split, the range is everything from that shot to the end of the video.
- Keep the frame total and every shot's length unless the voice changed.
- Before the producer renders, run `python3 ka_docs/rc/splice.py <base.mp4> <episode.ts> x.mp4 <ranges>=<files> --dry`: it
  says where each range ends. After the patches are rendered, `--check` measures every join without writing anything; a
  join marked JUMP must be looked at (frames_sheet.py) before the finisher runs.
- Engine changes for a fix sit behind a new option, so shots that are not re-rendered look the same.

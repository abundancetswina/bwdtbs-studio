# lf11 "The Fall Explained: Genesis 3 Verse by Verse" — director notes, 2 Jan 2027 (first long video in the RC card look)

Nothing is rendered: stills only. Earliest posting day: Sunday 10 Jan.

## Numbers
- Voice (Kokoro, free): speech ends at 441.69 s (7:21.7). Cut: **13311 frames = 443.7 s (7:23.7)**, 30 fps, 1920x1080, composition `EpisodeWide`.
- 152 shots, all rig 'card'; average 2.92 s (the brief asked 3-5 s: it is at the fast end), longest 8.7 s (s080, Genesis 3:15). check_paths = paths OK.
- Share: garden 75%, tomb 6%, outside 6%, gate 3%, cross 3%, Paul's nook 3%, emblem 2%, Bethlehem 1%, tree of life (Rev 22) 1%.
- Only the gaps of the voice were changed (work/lf11/lines.json); the words are identical to script.json (compared by script).

## Render (bundle: /home/claude/bundle_lf11), 27 chunks of 500 frames
From remotion/ (skips chunks that are complete; the last chunk is 13000-13310):
```
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell; W=/home/claude/bwdtbs-studio/work/lf11/chunks; mkdir -p $W
for i in $(seq 0 26); do a=$((i*500)); b=$((a+499)); [ $b -gt 13310 ] && b=13310; F=$W/c$(printf %02d $i).mp4
 [ "$(ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $F 2>/dev/null | tr -d ,)" = $((b-a+1)) ] && continue
 npx remotion render /home/claude/bundle_lf11 EpisodeWide $F --props='{"ep":"lf11"}' --frames=$a-$b --concurrency=1 --gl=angle --crf=16 --x264-preset=veryfast --muted --browser-executable=$B --log=error
done
```
Time: not measured. q109 ran at about 1 frame a second with the same number of pixels, so count on roughly 4 hours or more.
Then (repo root): join the chunks with a re-encode (as for lf10) -> work/lf11/lf11_raw.mp4, and
```
mkdir -p work/lf11/fin; cp work/lf11/voice.wav work/lf11/segs.json work/lf11/fin/; python3 ka_docs/v5_capsegs.py work/lf11/fin     # a COPY: the shot generator needs the unsplit segs.json
python3 ka_docs/v5_finish_wide.py work/lf11/lf11_raw.mp4 work/lf11/fin remotion/src/ka5/episodes/lf11.ts remotion/src/ka5/episodes/lf11_finish.json work/lf11/lf11_fin.mp4
python3 ka_docs/rc/sfx_mix.py work/lf11/lf11_fin.mp4 work/lf11 scripts/lf11/sfx_cues.json work/lf11/lf11_final.mp4     # real sounds; replaces the finisher's sound
bash ka_docs/longform/encode_under.sh
```
(encode_under.sh <in.mp4> <out.mp4>.)

## Changing something
`bash work/lf11/tools/build.sh [all]` = words -> ka_docs/longform/lf11_shots.py -> lf11.ts -> path check -> own bundle (`all` also mouth and shape files). Then `python3 work/lf11/tools/mkfinish.py` (finish.json + chapter times in script.json) and `mkcues.py`. Stills: `work/lf11/tools/round.py <dir> <share of the shot> [ids | a-b]`; finisher text on stills: `over.py`. work/ is not tracked by git.
Shots hang on phrases of the voice, so a new voicing moves every cut by itself. Word times are estimated (pauses + syllables), not recognised.

## New
- rc/Eden.tsx (own file), options on `shot.edn`: sets gden, gout, ggate, gcross, gtomb, gbeth, glife, gpap; the light of God's presence (`glow`, follows the god voice), wind, snake, fruit, hoe, falling dust, tunics, foliage close to the camera, and paper cards (`papers`: verse word by word, list, big, two columns).
- rc/EdenCard.ts: what Adam and Eve wear is drawn on the card itself, so no camera angle can show them uncovered. Cards: adam_bush / eve_bush (plants from the chest down, before 3:7), adam / eve (fig leaves), adam_hide / eve_hide (tunics, from 3:21).
- Small insertions behind new names: Card.tsx (the 6 cards, `outfit`, `mane`, `armC`, closed mouth in the side view only for cards with an outfit), Engine.tsx (import, `edn`, set branch, props line, `edn.fires`), obstacles.ts (gden, gout, ggate, gtomb), Root.tsx (LF11), Market.tsx (`cap`: round shoulder for bare arms).
- v5_finish_wide.py: `cap_off` (no caption while the same verse stands on a paper). sfx_mix.py: `music` may be a list of pieces. Both only act when the new key or form is used. Neither script was run end to end here.

## Picture rules
- God the Father: light and wind only. In both god lines (s005, s057) the light is in the picture from the first frame and no person is in the shot.
- The fruit is a plain violet drop, never named; the word apple is never on screen (it is only spoken). The serpent is an ordinary snake. One empty cross. The tomb is empty. Revelation 22: no throne, no figure.
- On paper with its reference, each word from its onset: Gen 3:9 (twice), 3:1, 3:3, 3:4, 3:15, 3:19, 3:21, Rev 12:9, Rom 5:19 (two halves, marked with an ellipsis), 1 Cor 15:22. Gen 3:6 = caption plus label; 3:1 (the question), 3:12, 3:13 = caption plus badge.
- INTERPRETATION stands on s090, s091 (death "that day") and s099 (tunics); s111 says HOW CHRISTIANS HAVE LONG READ IT; every emblem shot says A PICTURE OF GENESIS 3:15.
- Our own words on papers (not Scripture; passed the Bible check on 2 Jan): A GENEROUS YES / A STINGY NO, WHAT THE SERPENT PROMISES, WHAT SHE SEES, THE BIBLE SAYS "FRUIT" / It never says which one, ALL OF IT IS NEW, CALLED CURSED IN GENESIS 3, "CURSED" IS NOT SAID OF THEM, HOW MANY UNDERSTAND IT, THE TEXT DOES NOT SAY, PLAINLY STATED, POWER BROKEN, ADAM | CHRIST, the recap and step cards, CAN GOD BE TRUSTED? / WHO DECIDES WHAT IS GOOD?
- "Revelation 22:2, 14" was added to the reference line of the description (label on screen in s132; named in the script's own notes).

## Mouth list (voiced lines)
| shot | speaker | visible | shut |
|---|---|---|---|
| s005, s057 | god | nobody | - |
| s023, s035 | serpent | the snake (head sways, tongue) | - |
| s024 | serpent | the woman | yes |
| s063, s064 | adam `talk` | the woman | yes |
| s068 | eve `talk` | Adam | yes |
Everyone in every narrator shot has `shut`.

## Stills looked at
Round 1: every shot once (at 66% of the shot), fixes; round 2: every shot again at another moment (32-40%), fixes; round 3: the changed shots; finisher text on 9 frames (stills/final_text.jpg). Nothing was seen in motion.

## Polish pass (2 Jan 2027, before the render; frame total and shot count unchanged, bundle rebuilt)
- On-screen wording passed the Bible check; s037 title WHAT THE SERPENT PROMISES, s132 tag A PICTURE OF REVELATION 22; description and credit line changed as the checker asked.
- s001: the light sweeps across behind them and they drop behind the bushes within the first second, edge light on both faces (`edn.faceRim`). s042-s045: same jointed arms on both sides, hand and fruit stay at one depth. s051: thorn needle, vine thread, stitches running down the seam (`edn.sew`). s077: head joined to the neck. s086: reframed on the hand scooping up earth; s087 cropped tighter. s108: the two about twice as large, no thistle in front.
- s085 / s104: 5 stills through each swing: the hoe goes from raised to the ground without a jump, dust on the strike.

## Fix round after QA (2 Jan): re-render these frames, first-last inclusive
186-278 (s003), 4288-4386 (s051), 7879-8088 (s093-s094), 8962-9015 (s103), 9256-9308 (s108), 10414-10745 (s124-s126). Shot count, order and lengths unchanged. New options: `edn.deep`, `gateX`, `softPath`; `title_dy` in v5_finish_wide.py.

## Weak
1. Three quarters of the video is in the garden; s062-s075 stay in one clearing.
2. s045: the fruit is large and hides the hand. s087: he still kneels as a shortened card, cropped.
3. s152 holds 5.7 s on the garden for the Subscribe card.
4. Sound cues are placed by time, not heard; the music offsets were not listened to. Nothing was seen in motion.

## Unfinished
Full render, joining, finishing, sound mix, size-capped encode, thumbnail, QA in motion, booking. pipeline/longform_topics.json has no lf11 status yet.

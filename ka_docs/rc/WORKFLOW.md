# BWDTBS SHORT — the full workflow (Abundance, 26 Dec 2026: "one workflow who does the thing ... another one who is checking if it's
# biblically accurate ... proper animations and just how we post"). Every gate is a separate agent that did not make the work.

```
1 PICK  ->  2 WRITE  ->  3 BIBLE CHECK (script)  ->  4 VOICE  ->  5 DIRECT  ->  6 ANIMATE  ->  7 SOUND
        ->  8 EXECUTIVE (max 3 rounds)  ->  9 BIBLE CHECK (cut)  ->  10 MARKET  ->  11 APPROVE / POST  ->  12 LEARN  ->  13 IMPROVE
```

| # | Role | Who | Input -> output | Gate |
|---|---|---|---|---|
| 1 | **Picker** | production | next topic in Bible order (pipeline/topics.json: Old Testament in order + the life of Jesus in order, parables as stories) | never repeat a passage or a scene already posted |
| 2 | **Story writer** | fresh agent, ka_docs/rc/STORY_WRITER.md | passage -> work/<id>/script.md (3 titles, hook, script with SHOT notes, quotes, props/signs) | self-score hook ≥ 8 |
| 3 | **Bible checker** | fresh agent, ka_docs/rc/BIBLE_CHECKER.md | script -> PASS / FIX | must PASS before any voice credit is spent |
| 4 | **Voice** | production | script -> work/<id>/voice.wav + segs.json with the free Kokoro cast (ka_docs/v5_voice.py; Abundance 26 Dec: "the free voices actually quite good") | every quote voiced exactly as written |
| 5 | **Director** | production or one fresh agent per Short, ka_docs/rc/DIRECTOR.md (the standing brief; the producer adds only the day's sheet) | script + segs -> episode .ts shot list: every clause = an action + a camera move; frame 0 = the hook happening; a second beat by 2.5 s; 3+ people in a quarter of shots; 3–6 signs/props; cast from the fixed character sheet (rc/Card.tsx CARDS, never re-designed per video) | `node tools/check_paths.mjs` = paths OK (nobody walks through fire, lamps, tables, walls) |
| 6 | **Animator** | production | half-scale preview render -> `qa_motion.py` + contact sheet | motion gate passes |
| 7 | **Sound designer** | production | cue sheet work/<id>/sfx_cues.json -> `ka_docs/rc/sfx_mix.py` (real recorded sounds only; rules in CREW.md "SOUND DESIGN") | voice always on top; master -14 LUFS |
| 8 | **Executive producer** | fresh agent, ka_docs/rc/EXECUTIVE.md | frames + numbers -> APPROVE / REWORK with fixes; production applies and resubmits, max 3 rounds | every score ≥ 7, average ≥ 8 |
| 9 | **Bible checker (cut)** | fresh agent, same file | captions, badges, signs and on-screen text of the final cut | PASS |
| 10 | **Marketer** | ka_docs/rc/MARKETER.md | caption, YouTube title, cover frame, hashtags, first comment, slot | no AI wording; hook-first line 1 |
| 11 | **Approve / post** | Abundance during the sprint; after he approves the look in SPRINT.md, the executive's APPROVE + both Bible PASSes are enough | Buffer posts (TikTok, Instagram, YouTube) | Buffer cap 10, YouTube 1 a day |
| 12 | **Learn** | marketer, every Saturday | Buffer metrics -> pipeline/performance.csv + 3-line note to Abundance | double down on the best hook formula |
| 13 | **Improver** | fresh agent, ka_docs/rc/IMPROVER.md | the run's verdicts + numbers -> 1-3 safe tool improvements, and proposals for gaps in ka_docs/rc/PROPOSALS.md | lane B needs Abundance's yes |

## Gaps this workflow closes (added beyond the brief)
- **Character sheet / continuity**: the cast is fixed in code (CARDS). The director may add a new person only once, then reuse them.
- **History check** inside the Bible checker (money, places, clothing), so the world looks first-century.
- **Second Bible check on the finished cut**: captions and signs can drift from the approved script.
- **Rights**: music (Scott Buckley CC BY) and sounds (Oculus Audio Pack CC BY + CC0) credited in every post; no downloaded
  scripts are ever run; no real person's voice is copied without permission.
- **Loop limits**: 3 executive rounds max, then it goes to Abundance with the open issues listed, so nothing stalls.
- **Machine limits**: one heavy job at a time (never Chatterbox and a render together); renders only inside a working turn.

## Log
Each video gets a block in SPRINT.md (during the sprint) or pipeline/run_log.csv: script verdict, executive rounds and scores,
Bible verdicts, what was posted where and when.

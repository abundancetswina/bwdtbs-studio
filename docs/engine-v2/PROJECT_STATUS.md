# Animation Engine 2.0 — project status

Branch: `engine-v2` (the daily production pipeline on `main` is untouched and keeps running on the old system).
Last updated: 1 Dec 2026, end of the first Phase 1 session.

## Where we are
Phase 1 (Foundation) is **partly done**:
- [x] Audit of the existing system (see ANIMATION_ENGINE.md, "Audit").
- [x] Render benchmark of old and new systems (PERFORMANCE_REPORT.md).
- [x] Skeletal rig v0.1 (`remotion/src/v2/Rig.tsx`): connected joints, IK legs with planted feet, FK/IK arms, kneel, lean, head tilt/turn.
- [x] Real phonetic lip sync (Rhubarb Lip Sync 1.14, offline): `pipeline/lipsync.py` + 9 mouth shapes in the rig.
- [x] Face controls: eye direction, lids, blinks, two-part brows (raise + worry), nose, 10 expression presets.
- [x] Two individual characters: Jesus and Peter (CHARACTER_BIBLE.md).
- [x] Technical test render: `RigTest` composition (10 s, Luke 5:8–10 staging).
- [ ] Multiple viewing angles (3/4 and profile heads/bodies) — not started.
- [ ] Hands with fingers / gesture shapes — hands are still round mitts.
- [ ] Hooking lip sync into the daily `make_quick.py` pipeline — not started (engine is test-only so far).

## Honest quality scores (technical test, judged from rendered frames)
| Category | Score | Evidence |
|---|---|---|
| Character design consistency | 6 | Same style as the series; Jesus and Peter now differ in build, hair, beard, nose, hands and sleeves. Only 2 characters exist. |
| Natural body movement | 5 | Walk keeps feet planted (no sliding) with heel lift and body bob; kneel reads as a crouch more than a true kneel; no anticipation on the walk start. |
| Lip-sync accuracy | 7 | Rhubarb shapes follow the words (F on "Do", G on "From", A on "men"); mouth rests on silence. Not yet checked frame-by-frame against audio by a person. |
| Emotional acting | 5 | Fear → wonder change on Peter's face and posture works; Jesus' gestures are still few. |
| Character interaction | 5 | Jesus' hand reaches and stays on Peter's shoulder through IK (follows his breathing); net is held between Peter's hands and dropped. No hugs/hand-holding yet. |
| Cinematography | 5 | Wide → two-shot → close-up with slow push-ins; no over-the-shoulder or eyeline-matched reverse shots yet. |
| Lighting integration | 5 | Characters have light-side shading and contact shadows; no rim light or colour matching to each scene yet. |
| Environmental realism | 5 | Moving water sparkles, bobbing boat, swaying reeds, birds; very simple. |
| Biblical accuracy | 8 | Line is NKJV Luke 5:10 word for word; staging follows Luke 5:8–10; inferred staging is labelled in code. |
| Rendering performance | 8 | 10 s test rendered in 39 s wall time on a 2-CPU cloud machine, incl. bundling. |
| Code maintainability | 6 | Small, pure, frame-based modules; no tests yet; RigTest hand-written rather than generated from a scene file. |
| Reusability | 6 | Rig, motion and character modules are reusable; the scene-direction format does not exist yet. |

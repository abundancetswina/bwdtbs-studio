# KA cinematography (v3)

## Camera
A real perspective camera (`Shot` in Kit3D: from/to position, look/lookTo, fov, eased with in-out sine). Tracking shots compute the camera position from the subject's position each frame (see `p3_run`).

## Shot vocabulary (with the reference behaviour each is based on)
| Shot | Use | Reference basis |
|---|---|---|
| Low-angle hero push | Introduce a character's status | Stall opening, push-ins |
| Low 3/4 front tracking | Running or arrival; see the face | Messenger walk, kings |
| Over-the-shoulder push | Dialogue and emotional moments | Close reaction shots |
| Close-up reaction | "The smile faded" | King close-ups |
| Crane up and back | Endings, departures, scale | 0–12 s single take |
| Overhead | Scale, crowds, maps | Army overheads |
| Insert / demonstration | Make an idea physical | Blueprint, counter |

## Timing rules
- Change the shot or the camera move every 2.5–4 s (the reference averaged 3.75 s per shot, with continuous camera motion 44% of the time).
- Let emotional beats run 2.5–3.5 s.
- The camera never passes through geometry. Check stills at the first, middle and last frame of every shot (the v3 lab caught three collisions this way).
- First frame: subject plus caption plus motion already in progress.

## v4 shot grammar (8 Dec 2026, Rich Young Ruler proof)
| Beat | Shot | Move |
|---|---|---|
| Opening | High wide over rooftops | Crane down to the subject (ease in-out, 1.5 s) |
| Action (run) | Low tracking at hip height | Track, then ease into a two-shot as the action lands |
| Dialogue | Over the listener's shoulder, f 40 | Slow push-in; shallow focus on the speaker |
| Emotion (love) | Low close-up past a blurred foreground shoulder, f 32 | Slow push-in, warm rim light |
| Reaction | Tight close-up, f 30 | Small push-in while the expression changes |
| Ending | Wide, sunset, long shadows | Crane up and back |
Rule learned: check the first, middle and last camera position of every shot against every actor (v4's first ending render put the camera inside John's head).

## v5 lessons (8 Dec 2026)
- Taller characters change every framing. Re-check close-ups for headroom (eyes about one third down from the top).
- Check each shot's first and last camera position against every actor, including background walkers (`life`). A walker crossed the sunset camera in v5's first cut. Use `life: false` on tight or low shots near the road edge.
- The reference keeps the camera moving in 44% of frames. Every dialogue shot needs a push, arc or crane of at least 0.5 m over its length.
- End on a face (the closing image), not an empty wide.

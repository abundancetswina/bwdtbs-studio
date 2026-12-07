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

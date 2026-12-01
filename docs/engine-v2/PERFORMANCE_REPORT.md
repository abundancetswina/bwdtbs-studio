# Performance report

Reference machine: Anthropic cloud workspace, 2 vCPU, 7 GB RAM, no GPU, Chromium headless, Remotion 4, concurrency 2.

| What | Frames | Wall time | Notes |
|---|---|---|---|
| Old system: one 8 s library scene (Scenes5.tsx) | 240 | ~40 s | renderMedia, 1 bundle shared across 20 scenes |
| Old system: full 60 s video (make_quick.py) | ~1,790 | 7 min 44 s | voices already made; includes plan, mixing, Quick render, QA sheet |
| New engine: RigTest (2 rigged characters, lip sync, 3 shots) | 300 | 39 s | includes ~15 s bundling |

Estimate (not measured yet): a 60 s video fully drawn with the new engine ≈ 2.5–3 min of rendering on this machine, which is inside the 5-minute target. To be measured on the first full-length test.

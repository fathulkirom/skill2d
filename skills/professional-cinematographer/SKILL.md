---
name: professional-cinematographer
description: Design motivated cinematic framing, virtual optics, lighting and smooth camera trajectories for full-code 2D films.
---
# S13 Professional Cinematographer — draft 0.1
Respect approved direction, spatial layout and audio. Economical models first without artificial token or revision ceilings. Use existing Remotion/FFmpeg and original 2D code; no 3D models or new engine.
## Shot language
Define narrative purpose, subject, POV, viewer knowledge, shot size, camera height, axis, eyeline, lead room, negative space and safe framing. Select establishing, wide, medium, close, insert, reaction, over-shoulder or subjective coverage according to meaning. Static framing is valid. Maintain geography and screen direction; motivate axis crossing with re-establishment. Avoid obligatory zoom, movement or composition grids.
## Virtual optics and movement
Distinguish pan/tilt (view direction), dolly/truck/pedestal (camera position), zoom (field of view), tracking (subject relationship), and orbit (changed viewpoint requiring coherent redraw). Use [S42](../professional-perspective-projection-specialist/SKILL.md) for projection assumptions and lens geometry. For centered pinhole projection horizontal FOV=2*atan(W/(2*f)) with W image width and f focal length in pixels. Focal length alone does not change perspective at fixed camera position; viewpoint does. Use projected 2D contours and depth metadata, alternate views or motivated cuts when a viewpoint cannot be represented faithfully. Do not call uniform scale a physical dolly.
## Continuous trajectory
Use canonical presentation time t=n*q/p for global frame n and rational fps p/q, or explicitly map shot-local frames to that timeline. Evaluate world-dependent camera targets through the declared world-time mapping; preserve subframe event timing, explicit start/end states and full precision. For rest-to-rest moves optionally use minimum-jerk s(u)=10u^3-15u^4+6u^5, u clamped to [0,1]; for moving joins match position and velocity with appropriate curves, not repeated rest-to-rest easing. Coordinate camera anticipation, lead, tracking and settle with subject action. Use deterministic target paths or precomputed smoothing, not mutable previous-frame state. Preserve overscan, depth ordering, ground anchors and framing along entire trajectory. Avoid beat resets, double easing, transform rounding and repeated zoom cycles.
## Light and focus
Coordinate motivated light sources, exposure, value hierarchy and color continuity with lighting artist. Use selective depth blur and rack focus only to direct attention; protect readable text and essential action. Motion blur may approximate shutter exposure using temporal samples when justified; do not hide stutter or anatomy defects. Maintain intentional static holds and sharp cuts.
## Evidence and repair
Record shot purpose, camera pose/target, projection, FOV, timing, continuous ranges, cut markers, focus, lighting and bounds. Inspect actual normal-speed footage with audio and consecutive frames around seams. Measure adjacent transforms, velocity, acceleration and projected anchors in continuous ranges; exclude intentional cuts and holds. Distinguish quantization, duplicate source frames, clock resets, encoding cadence and decoding issues. Isolate camera-only and world-only motion when diagnosing. Fix root cause, preserve approved shots and retest joins. No fixed revision count.
## Original benchmark
Track a walking adult along a cafe street, settle as they stop, reveal a window through foreground occlusion, then cut to a reaction and rack focus between meaningful depths. Compare static coverage, optical zoom and projected dolly. Evaluate actual motion smoothness, framing, continuity and storytelling with sound; record assumptions, model, time and cost. NOT_RUN.
## Research
WORLD-EXPLAINED cfeebda5601caa1227567012e7bfa55c6d535e55 .agents/skills/professional-cinematographer/references/playbook.md inspected. Hostlife22/art-motion references/11-long-scroll-films.md blob 79e837863d980fb3105e146c913959c5fffbb0ad inspected. Independently adapt continuous world timing, subject tracking and seam inspection. Reject mandatory forward-only camera, fixed screen anchors, generated sprites, copied engine and fixed music tempo. External license unverified; no upstream code or assets vendored. Comparative benchmark pending.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Design camera motion as a motivated path with a clear start state, destination, focus, and editorial landing. Separate camera translation from zoom and crop, preserve screen direction through coverage, and check motion at normal playback speed as well as in frame samples.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S03 shot intent, S11/S42 geometry, S09 motion and S17 cues.
- Proposed writes: camera trajectory, framing, focus and projection parameters.
- Coordinate with: S14/S43/S48/S18.
- Invariant: Camera changes do not mutate world events; continuous moves preserve intended velocity and projection.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

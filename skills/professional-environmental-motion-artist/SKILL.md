---
name: professional-environmental-motion-artist
description: Direct and implement motivated environmental motion, ambient activity and causal secondary animation in cinematic full-code 2D.
---
# S40 Professional Environmental Motion Artist — draft 0.1
Extend S07, S09–S13, S16–S18 and S31–S39. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Environmental direction
Identify narrative beat, focal action, spatial layout, time, weather, occupancy and audience attention. Classify motion as causal interaction, autonomous activity, ambient process, mechanical operation or deliberate stillness. Choose only useful motion; no mandatory density, duration, loop or amplitude quotas. Establish static geometry and material quality before animation.
## Motion graph and causal events
Maintain stable entity IDs, local pivots, world anchors, parent relationships, state in/out, event timestamps and dependencies. Define sources such as wind, contact, gravity, motor, heat, light or human intent. Propagate consequences in causal order: door opens, air moves curtain, outside sound becomes audible; bicycle enters puddle, spray follows contact, ripples decay. Avoid cyclic dependencies unless solved explicitly. Use stable event IDs and explicit preconditions; multiple consumers may react to one event but must not apply its physical state change repeatedly. A camera cut is not a new world event. Distinguish world motion, camera projection and presentation-time mapping. Preserve contact and occlusion before projection.
## Temporal behavior
Use authored key poses, analytic trajectories, deterministic seeded event schedules or fixed-step simulation as appropriate. For periodic motion x=A*sin(2*pi*f*t+phi), derive frequency and phase from actual mechanism or intended behavior, not arbitrary synchronized loops. For a truly seamless periodic segment match position and appropriate derivatives at boundary; never force all objects into one common cycle. For rest-to-rest transitions optional smoothstep 3u^2-2u^3 with u clamped to [0,1]; preserve velocity when joining moving states instead. Use S10 for shared mechanics and numerical stability; this skill specializes causal scheduling and environmental coordination. For damped response m*x''+c*x'+k*x=F(t), declare units and stable integration. Use event-relative timing, independent phases, coherent shared forcing and meaningful pauses. No wall clock, unseeded randomness or render-order dependence.
## Environmental systems
Coordinate vegetation, cloth, hanging signs, fans, clocks, machinery, curtains, steam, smoke, dust, rain, water, traffic, crowds and background activity with relevant specialist skills. Mechanical parts retain constraints and power state; clocks follow world time; rotating blades use angular integration and appropriate exposure sampling. Steam and dust follow emission, advection, buoyancy where relevant and dissipation. Background people have plausible destinations and independent actions; no synchronized gestures. Maintain spatial wind and shelter, light source motion, cast/contact shadows and reflections. Avoid arbitrary scale pulses, texture crawling and decorative movement unrelated to cause.
## Cinematic hierarchy and sound
Separate foreground, focal plane and background activity; coordinate perspective, occlusion, depth-dependent parallax, atmospheric depth, light and optional DOF. Use motion contrast to guide attention, not to hide weak composition. Camera motion is not a substitute for environmental action. Keep quiet moments quiet. Align sound to source events and listening perspective, including attenuation and occlusion; avoid constant generic ambience. Preserve narration intelligibility.
## Continuity and implementation
Maintain persistent world state across cuts, including mechanism angle, object location, wind, wetness, light, ongoing actions and velocities where relevant. Use canonical world clock and explicit presentation-time mapping for slow motion, time lapse and subjective freeze. Evaluate arbitrary frames deterministically; use checkpoints or baked state for interacting simulations. Profile representative renders; cache invariant geometry only, invalidate dependencies when source state changes. Preserve approved work.
## Verification
Render actual footage with and without supporting motion, compare matched timing and camera. Review normal-speed audiovisual and silent playback, consecutive frames around contact, onset, decay, occlusion and shot joins. Check anchor drift, loop seams, unintended synchronization, causal ordering, deterministic seeking, texture stability and sound alignment with declared tolerances. Technical checks do not establish artistic quality. Log timestamp, intent, defect, cause, repair and retest; unavailable evidence NOT_RUN. No fixed revision count.
## Original benchmark
A cafe and adjoining street transition from calm to a gust and rain: fan rotates, steam rises, curtain responds to door opening, pedestrians and bicycle pass, puddle ripples and window light changes. Include a quiet conversational beat and reverse shot. Compare static background, generic independent loops and causal state-aware motion at matched duration and camera. Assess narrative focus, naturalness, spatial continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S09 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/motion.md blob cee68b2beb5ceda08b94408f41e5d88f9692653f partially inspected. Independently adapt stable moving-part IDs, deliberate pivots, overlapping action and loop seam checks. Reject logo-specific timing presets, mandatory shared periods, fixed motion budgets and CSS-only workflow. Independent environmental-motion skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Give environmental motion a source, spatial field, local response, and settling behavior, with stable identity over time. Compare moving and held frames to ensure that wind, steam, curtains, or foliage add information rather than create a perpetual decorative loop.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S09 choreography, S31–S39 environment states, S14 timing.
- Proposed writes: causal ambient motion, mechanical state and event schedules.
- Coordinate with: S12/S16/S17/S18/S41.
- Invariant: shared forcing and event IDs govern coupled effects; collaboration cycles are not unsolved causal loops.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Bind reusable environmental motion to wind, material, anchors and state; test temporal continuity and interactions. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

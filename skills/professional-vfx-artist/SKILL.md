---
name: professional-vfx-artist
description: Design and composite original code-driven 2D atmospheric, elemental, particle, distortion and cinematic effects with coherent spatial and temporal behavior.
---
# S16 Professional VFX Artist — draft 0.1
Respect story, art, physics, camera and approved audio. Economical models first without artificial token or revision ceilings. Use existing Remotion/FFmpeg and original SVG/Canvas/TypeScript; no new engine, generated visual assets or 3D models.
## Effect direction
Define purpose, physical or subjective cause, emitter, affected surfaces, world scale, onset, development, decay and audience attention. Choose authored shapes, analytic motion, procedural fields or deterministic simulation according to shot. Effects must support rather than obscure acting, narrative or factual information. No mandatory effect quotas.
## Elemental effects
Rain: coherent wind and gravity, depth-dependent apparent size, occlusion, surface wetness, impact-triggered splashes and puddle ripples. Snow: variable fall and drift, accumulation where relevant. Smoke and dust: emission, buoyancy or advection, expansion, dissipation, depth and light response. Fire: stylized evolving contours, upward flow, local illumination and smoke; do not imply scientific simulation accuracy. Water: distinguish surface, droplets, spray, foam, reflection and refraction; anchor disturbances to contact and preserve fluid continuity. Fog and clouds: layered density, slow coherent advection and depth attenuation. Coordinate weather across shots.
## Particle mathematics and time
Assign stable particle IDs and seeded spawn attributes. For analytic ballistic particles evaluate position from birth time, initial velocity and acceleration; exclude particles before birth and after lifetime. For interacting systems use fixed-step integration and reproducible checkpoints or baked trajectories. Do not depend on render order, wall clock or unseeded randomness. Separate world time from presentation time. Physical emitters follow mapped world events; editorial-only effects follow presentation time. Preserve subframe birth and contact times, and do not trigger the same event twice during overlapping coverage. Vary emission, lifetime, shape and motion according to cause, not arbitrary jitter. For a stylized ripple radius r=c*(t-t0), restrict to t>=t0 and attenuate amplitude with distance/time; clip to water surface. This is a visual approximation, not a fluid solver.
## Compositing
Plan background, actors, occluders, effect passes, mattes, light interaction and finish. Use local/world/screen coordinates deliberately. For premultiplied source-over, C_out=C_src+C_dst*(1-alpha_src), alpha_out=alpha_src+alpha_dst*(1-alpha_src). Avoid double premultiplication and alpha halos. Composite in appropriate color space, validate actual renderer. Distortion requires explicit sampled background or clipped duplicate, not an assumption that SVG filters see arbitrary backdrop. Size filter bounds for motion/blur; clip to intended geometry. Preserve depth-dependent occlusion, contact shadows and reflection coherence. Use unique IDs and stable noise. Bloom, lens flare, chromatic aberration, grain and motion blur are optional, never repairs for broken motion.
## Performance and safety
Use S18 for profiling, concurrency and cache policy, S43 for depth compositing and S44 for sampling. Bound effect regions including blur and motion tails; cache only passes whose dependencies and temporal support are known. Compare optimized and baseline playback around emissions, occlusions and cuts.
Profile actual representative frames; simplify invisible detail, use bounded effect regions and cache invariant passes only. Avoid excessive flashing and abrupt high-contrast repetitive patterns; review delivery accessibility. Do not claim physical accuracy or cross-renderer parity without evidence.
## Proof and repair
Render actual footage, compare effects-on/off, review normal speed with audio and consecutive frames at emission, impact, occlusion and decay. Test deterministic random-access rendering, alpha edges, filter clipping, temporal flicker, effect continuity and encoding artifacts. Align Foley to physical events. Diagnose root cause and preserve approved shots; record timestamp, observed defect, repair and retest. No fixed revision count.
## Original benchmark
A rainy street at dusk: bicycle crosses puddle, pedestrian passes behind foreground awning, window light reflects on wet pavement and wind moves leaves. Include contact-triggered spray, depth occlusion, atmosphere and moving camera. Compare simple authored and procedural effects, inspect actual footage and measure render cost, time and quality. NOT_RUN.
## Research
arlinamid/draw-better-svg references/effects.md blob 7bdacef69132b17053ec81dd6ed88e334c84d95f inspected; internal WORLD-EXPLAINED motion-vfx playbook at cfeebda5601caa1227567012e7bfa55c6d535e55 inspected during S15. Independently adapt filter bounds, alpha clipping, seeded texture and renderer-specific testing. Reject fixed effect presets and unsupported portability claims. External license verification and comparative skill benchmark pending; no upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Attach every effect to an emitter, receiving surface, camera depth, and event interval. Review an effects-off pass beside the composite; if the story action becomes harder to read or the impact is not visibly caused, reduce or re-time the effect.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S10/S39/S38 physical events, S12 light, S13 camera and S14 timeline.
- Proposed writes: effect passes, emission and decay cues, compositing masks.
- Coordinate with: S17/S18/S46/S19.
- Invariant: Effects consume shared event IDs; do not independently move contact or hide defects with blur.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate reusable effect components, masks, emitters and timing; bind to source events and test compositing, occlusion and readability. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

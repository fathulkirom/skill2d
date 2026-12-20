---
name: professional-water-fluid-artist
description: Design and animate original water and liquid surfaces, flows, waves, splashes and optical interactions in cinematic full-code 2D.
---
# S39 Professional Water & Fluid Artist — draft 0.1
Extend S10, S12, S16, S17, S34, S37 and S38. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Fluid direction
Define liquid type, density, viscosity, surface tension, container geometry, gravity, inflow/outflow, scale, lighting, narrative role and required physical fidelity. Distinguish water, oil, syrup, beverages and mud. Use authored shapes, analytic approximations or deterministic numerical methods as appropriate; never imply scientific validation from visual plausibility.
## Volume and containers
Track V(t)=V0+integral(Qin-Qout)dt, with consistent units and nonnegative volume. For upright containers solve fill height from V=integral A(h)dh; for constant cross-section h=V/A. In tilted containers compute the gravity-relative free surface and clip against interior geometry; a planar area proxy conserves area only, not general 3D volume. Use explicit spill events at the rim, stream travel delay, and source/receiver accounting. Separate front glass, liquid body, meniscus, rear surfaces and highlights. At rest the free surface is perpendicular to gravity; during acceleration use effective gravity g-a as a quasi-static approximation, with damped slosh for transient motion.
## Waves and flows
For small-amplitude illustrative waves use eta(x,t)=sum A_i*cos(k_i*x-omega_i*t+phi_i), with consistent units and bounded amplitudes. Deep-water linear gravity-wave dispersion omega^2=g*k applies only under its assumptions; shallow water phase speed approximately sqrt(g*h). Preserve wave direction, shoreline contact, foam and breaking behavior; avoid moving the entire ocean as one rigid layer. River flow follows channel geometry, local velocity and obstacles. Waterfalls preserve source, falling stream, impact pool and mist. Use coherent advection of surface detail, not random frame noise.
## Drops, ripples and impacts
Consume S10 gravity vector, timestep and collision conventions; distinguish vector gravity from positive magnitude g in wave and buoyancy formulas. Seed stable droplets and evaluate ballistic motion p=p0+v0*t+0.5*g*t^2 over valid lifetimes. Trigger spray from actual contacts; clip ripples to liquid boundaries. For stylized circular waves use radius=c*(t-t0) and bounded decaying amplitude. Distinguish viscous stretching, breakup and coalescence with authored or validated approximations. Maintain particle volume accounting where relevant; avoid double-counting stream and droplets. For buoyancy use displaced volume times fluid density times gravity as an idealized force magnitude, coordinate waterline and object mass.
## Optical appearance
Separate surface reflection, transmission, absorption, refraction, foam and specular highlights. Use reflected geometry clipped to surface, distorted according to coherent surface normals. Use S46 as the canonical interface-optics reference and S47 for color representation; S39 specializes liquid surface geometry and disturbances. For ideal interface Snell n1*sin(theta1)=n2*sin(theta2), handle total internal reflection; optional Schlick approximation R=R0+(1-R0)*(1-cos(theta))^5 for appropriate interface conditions. Coordinate interface reflectance with S46; reflection and transmission share one energy allocation in the ideal lossless model, with absorption accounted for separately. Track medium segments for reflected and transmitted paths; do not duplicate S45 attenuation. Do not assume SVG filters sample arbitrary backdrop; use explicit clipped scene copy or Canvas sampling. Preserve depth, lighting, material tint, occlusion and stable texture. Validate filter extents and actual target renderer. Avoid uniform blue fill or mirror reflections unrelated to surroundings.
## Continuity and implementation
Maintain liquid IDs, volumes, container states, surface disturbances, flow direction and weather history. Use deterministic random-access evaluation, fixed timestep and checkpoints for interacting simulations. Separate world time from presentation time. Coordinate hand grip, pouring, vehicle spray, terrain drainage and event-aligned sound. Profile representative frames and simplify only where visually justified.
## Verification
Render still water, pouring, tilted container, impact and environmental flow with camera changes. Check volume/area accounting under declared model, clipping, free-surface orientation, contact timing, reflection attachment, temporal stability and deterministic seeking. Inspect actual normal-speed audiovisual playback and consecutive frames at impacts. Declare tolerances before testing; unavailable evidence NOT_RUN. No artistic PASS from equations or stills alone.
## Original benchmark
An adult pours water from a bottle into a transparent glass, tilts it and sets it down; cut to a rainy street puddle disturbed by a bicycle and a river flowing past rocks. Compare generic animated blue shapes against volume-aware liquid geometry and coherent optics with matched timing. Assess material recognition, physical plausibility, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S38 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/effects.md blob 7bdacef69132b17053ec81dd6ed88e334c84d95f inspected in part. Independently adapt explicit backdrop sampling, clipping and renderer-specific distortion verification. Reject fixed material recipes and unsupported portability claims. Independent fluid-specific skill comparison, fluid mechanics reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Keep source, receiver, container geometry, fill state, and event timing in one volume ledger when the shot needs conservation. Draw stream, splash, meniscus, and reflection from the same contact event; do not invent a liquid transfer that has no visible cause.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S10 gravity/contact, S37 container, S34 channels and S38 precipitation.
- Proposed writes: fluid volume, surface geometry, flow and impact events.
- Coordinate with: S16/S36/S46/S17/S41.
- Invariant: Account for source and receiver volume where modeled; distinguish planar area proxy from physical volume.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate surface, volume silhouette, ripples, droplets, foam and reflections; validate fill levels, pouring, splash timing and container contact. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

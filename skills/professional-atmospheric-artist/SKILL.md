---
name: professional-atmospheric-artist
description: Design coherent cinematic haze, fog, smoke, dust, aerial perspective and participating-media light effects in original full-code 2D.
---
# S45 Professional Atmospheric Artist — draft 0.1
Extend S07, S12, S13, S16, S17, S34, S38, S40, S43 and S44. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, generated images, external visual assets or artificial token/revision ceilings. Economical models first.
## Atmospheric direction
Define location, time, weather, light sources, medium, visibility, narrative intent and focal hierarchy. Distinguish fog, haze, smoke, dust, steam and stylized subjective atmosphere. Research relevant physical conditions when factual accuracy matters. Choose clear air or restrained effects when appropriate; no compulsory haze, shafts or color palette.
## Depth-aware transport
Canonical reference for participating-medium transport. Use S47 for linear color conventions; define path endpoints and segment order, and distinguish optical transmission from geometric coverage alpha. For extinction coefficient sigma(s)>=0 in inverse distance units, optical depth tau=integral sigma(s)ds and transmission T=exp(-tau). For constant airlight A approximate observed linear color C=T*Csurface+(1-T)*A. For heterogeneous segments with constant source color per segment, composite back to front using each segment transmission and airlight; avoid double-counting attenuation. This is an approximation, not a complete multiple-scattering solver. Calibrate distance, density and illumination consistently across layers and camera views. Preserve foreground contrast and occlusion. Avoid universal blue tint or screen-wide white overlay.
## Light shafts and scattering
Construct projected beam envelopes from motivated source, aperture, blocker silhouettes and receiving region. Integrate or approximate illuminated medium along sightlines; mask blocked regions and distinguish visible beam from surface illumination. Optional single-scattering approximation uses scattering coefficient, incident radiance, transmittance along light and viewing paths and normalized phase function. For Henyey-Greenstein P(mu)=(1-g*g)/(4*pi*(1+g*g-2*g*mu)^(3/2)), require abs(g)<1 and mu in [-1,1]; define mu as cosine between incoming photon travel and outgoing direction. Use only when useful; no claim of physical accuracy for drawn shafts. Avoid rays passing through opaque walls, arbitrary origins, excessive bloom and unmotivated flare.
## Medium motion
Use stable world-local density fields, authored contours, coherent seeded noise or deterministic advection. For constant velocity, density(p,t)=density0(p-v*t) before sources, sinks or diffusion. Smoke and steam require emission, buoyant rise where appropriate, entrainment and dissipation; dust responds to contact and wind. Ground fog follows terrain and shelter when motivated. Maintain medium state across cuts, distinguish camera movement from flow, avoid frame reseeding and synchronized loops. Coordinate with weather and environmental motion.
## Compositing and color
Use semantic depth layers, local masks, bounded filters, explicit backdrop sampling and consistent premultiplied alpha. Apply attenuation and additive light in appropriate linear color space; separate exposure, grading, bloom and optical blur. Preserve readable faces, silhouettes and typography. Use scale-aware sampling, temporal coherence and overscan. Profile representative frames; cache invariant fields with dependencies. Verify actual Remotion renderer and encoded FFmpeg output, not assumed SVG portability.
## Verification
Render clear air, layered haze, local fog, occluded shafts and moving smoke with camera movement and reverse coverage. Test nonnegative density, transmission bounds, homogeneous analytic cases, segment compositing, occlusion, stable seeds, edge leakage, temporal flicker and random-access determinism. Declare tolerances before tests. Review actual normal-speed audiovisual and silent playback; compare matched flat-overlay and depth-aware treatments. Log evidence, cause, repair and regression. No artistic PASS from equations or stills alone; unavailable evidence NOT_RUN.
## Original benchmark
A tropical forest at dawn opens onto a cafe interior: layered mist, sun through foliage, window shaft interrupted by a moving adult, steam above a cup and clearing exterior. Include quiet clear-air control and lateral camera movement. Compare generic overlays with depth-aware atmosphere and motivated illumination at matched timing. Assess depth, focal clarity, occlusion, naturalness, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S43 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/effects.md blob 7bdacef69132b17053ec81dd6ed88e334c84d95f partially inspected. Independently adapt bounded masks, layered gradients, motivated rays and renderer-specific color checks. Reject fixed opacity, fixed ray counts, universal fog recipes and unsupported portability. Independent atmospheric skill comparison, optical reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Track light transport through the medium by path segment and apply attenuation once. Establish foreground, midground, and far contrast from actual scene distance and illumination; a uniform haze layer should not flatten silhouettes or duplicate shadow softness.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S38 weather, S12 source ledger, S42 distances and S40 emission events.
- Proposed writes: medium density, transmission and scattering approximations.
- Coordinate with: S16/S43/S46/S47/S17.
- Invariant: Use shared medium and light state; avoid double attenuation between passes and distinguish subjective atmosphere.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Author layered fog, haze, dust and atmospheric perspective with depth and lighting bindings; test visibility and temporal coherence. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

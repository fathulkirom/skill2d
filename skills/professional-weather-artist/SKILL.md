---
name: professional-weather-artist
description: Design and animate original cinematic weather with coherent precipitation, wind, cloud, wetness, lighting and environmental response in full-code 2D.
---
# S38 Professional Weather Artist — draft 0.1
Extend S07, S10, S12, S16, S17, S34–S37. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg; no new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Weather direction and state
Define climate, season, location, time, weather history, narrative purpose and physical versus subjective depiction. Research local meteorology when factual accuracy matters. Maintain shared time-dependent precipitation rate, wind field, temperature, cloud coverage, visibility, surface wetness and accumulated water/snow. Use consistent units and stable location IDs. Distinguish regional forcing from local exposure and material response: shelter changes exposure, not regional rain; wetness is not liquid volume. Coordinate runoff and accumulation with S39 and avoid duplicate water sources. Weather changes may be gradual, abrupt or editorially compressed when motivated; record chronology.
## Precipitation and wind
Choose authored trajectories, analytic particles or fixed-step simulation. Seed stable particle IDs and birth times; evaluate only within lifetime. For a stylized terminal-velocity model p(t)=p0+v*(t-t0), use velocity consistent with wind and fall direction; use acceleration/drag models when needed. Project depth-dependent size and motion streaks from camera-relative displacement during exposure, not uniform diagonal screen lines. Occlude precipitation behind roofs, walls and foreground objects; distinguish sheltered and exposed regions. Trigger splashes, drips and ripples from contact events. Snow, hail and drizzle require different appearance, motion and accumulation. Use coherent spatial-temporal wind fields with local shelter and gust variation; coordinate vegetation, fabric, hair, dust and water response.
## Surface response and accumulation
Use bounded surface-local wetness w in [0,1]; optional stylized model dw/dt=k_r*R*(1-w)-k_d*w with nonnegative rates and declared units, precipitation R>=0, stable integration or analytic solution for constant inputs. Account for shelter, runoff, absorption and evaporation; distinguish wetness from actual water volume. Use S39 for liquid-volume accounting and S34 for drainage topology; S38 supplies weather forcing and surface exposure. For puddle volume use dV/dt=inflow-outflow-evaporation with nonnegative volume and consistent units, terrain depressions and overflow. Coordinate darkening, specular changes, reflections, droplet trails, clothing saturation and tire spray. Snow accumulation and melting require separate state. No instant universal wetness unless motivated by cut/time jump.
## Clouds, fog and storms
Construct cloud masses with stable seeded multiscale fields or authored contours; advect and evolve coherently, avoid per-frame reseeding. Match cloud shadows and ambient illumination to sun direction and coverage. For homogeneous fog T=exp(-sigma*d), blend surface and airlight in suitable linear color space; vary density by region when justified. Lightning uses motivated illumination and thunder timing; optional distance delay d/c with c approximately 343 m/s at 20 C, not exact for all conditions. Avoid rapid high-contrast flashing and review accessibility. No claim of meteorological simulation accuracy from stylized effects.
## Cinematic integration
Separate near/mid/far precipitation, occlusion, atmospheric depth, perspective, lighting and optional DOF. Keep camera lens droplets optional and distinct from world rain. Use surface-local deterministic textures and bounded filters; verify alpha, color space and filter extents. Coordinate sound perspective: rain on roof/glass/ground, wind, muffled interiors, thunder and contact Foley. Protect dialogue and narrative attention; quiet weather is valid.
## Continuity and verification
Preserve weather state, exposure, accumulated wetness and wind direction across shots and locations according to chronology. Use deterministic frame evaluation, fixed-step checkpoints where needed, no wall clock. Render onset, sustained weather, shelter transition and clearing; inspect normal-speed audiovisual footage and consecutive impact frames. Test occlusion, particle continuity, wetness bounds, accumulation, reflection attachment, deterministic seeking and flashing. Declare scale-aware tolerances before testing. No artistic PASS from stills or equations alone; unavailable evidence NOT_RUN.
## Original benchmark
A tropical neighborhood transitions from dry overcast to rain, gusts and clearing. A pedestrian opens an umbrella, enters a cafe, and a motorcycle passes a growing puddle. Include interior/exterior sound transition and reverse coverage. Compare generic rain overlay against shared weather state and contact-aware response at matched timing. Assess naturalness, continuity, material response, depth, render time and cost. NOT_RUN.
## Research
SKILL2D S16 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/effects.md blob 7bdacef69132b17053ec81dd6ed88e334c84d95f partially inspected. Independently adapt bounded filters, clipped textures, stable seeds and color-space checks. Reject fixed effect presets and unsupported portability claims. Independent weather-specific skill comparison, meteorological reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Separate regional weather forcing from shelter and material response. Carry rain direction, wind, wetness, and accumulated water across cuts, then audit impacts and reflections against the actual surface; a rain overlay alone does not establish a rainy world.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S34 terrain, S50 climate, S41 chronology and S12 light.
- Proposed writes: shared weather forcing, shelter, wetness and accumulation proposals.
- Coordinate with: S27/S28/S35/S36/S39/S45/S17.
- Invariant: Weather is world state; wetness and liquid volume are distinct, and camera changes cannot reset either.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Author reusable precipitation, wind and weather-state layers with deterministic parameters; coordinate wet surfaces, clothing and visibility. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

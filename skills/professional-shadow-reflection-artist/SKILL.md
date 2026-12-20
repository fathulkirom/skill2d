---
name: professional-shadow-reflection-artist
description: Construct physically motivated form, contact and cast shadows, mirror and rough reflections in cinematic full-code 2D.
---
# S46 Professional Shadow & Reflection Artist — draft 0.1
Extend S12, S16, S39, S41–S45. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, generated images, external visual assets or artificial token/revision ceilings. Economical models first.
## Direction and geometry
Record motivated light sources, position, direction, angular extent, color, intensity, blocker contours, receiver planes, camera and material. Separate form shading, cast shadows, contact occlusion and reflected illumination. Use sparse spatial landmarks and planar geometry, not meshes. Choose authored shapes or analytic projection according to shot intent.
## Shadow construction
Canonical reference for projected shadows and interface reflection/refraction conventions. Consume S12 light sources, S42 projection and S47 linear color. For ideal dielectric refraction use Snell's law n1*sin(theta1)=n2*sin(theta2), with angles measured from the interface normal and positive indices; if (n1/n2)*sin(theta1)>1, total internal reflection occurs. Keep geometric coverage distinct from optical transmission.
For receiver plane n dot X=b and ray P+t*d traveling away from source, t=(b-n dot P)/(n dot d). Reject near-zero denominator, negative t and intersections outside receiver; for point source use d=P-L with L source position. Project blocker landmarks and contours onto receiver then through S42 camera. Clip to actual receiver and split at floor/wall/stair boundaries. Handle intervening occluders and changing silhouette; redraw hidden geometry when needed. For level ground and directional light elevation alpha, shadow length of upright height h is h/tan(alpha), valid for 0<alpha<=pi/2; near horizon requires finite scene clipping. Contact shadows remain attached to actual support; do not add grounding shadow to floating objects.
## Softness and illumination
For small angular source diameter beta and blocker-receiver distance along rays l, approximate penumbra width l*beta for near-normal receiver and small beta in radians; oblique geometry requires projection. Sample extended sources deterministically when justified. Separate umbra, penumbra, ambient fill and colored transmission. Combine multiple light contributions by visibility-weighted illumination in linear color rather than multiplying arbitrary black overlays. Avoid double-darkening overlap. Form shadows follow local contour normals and light direction; do not impose fixed shading bands. Preserve shadow direction and softness during moving light and contact transitions.
## Reflections
For normalized plane normal n and plane n dot X=b, reflect landmark P as P'=P-2*(n dot P-b)*n. Project reflected geometry with same camera, clip to finite mirror receiver and test visibility along reflected sightline. Do not simply flip screen pixels except for a justified planar approximation. Reflect incident direction I as R=I-2*(I dot n)*n. For dielectric interfaces optional Schlick approximation F=F0+(1-F0)*(1-cos(theta))^5 with F0=((n1-n2)/(n1+n2))^2 for positive refractive indices; handle total internal reflection separately. Define incident medium and oriented normal; for high-to-low index transmission near the critical angle use exact dielectric Fresnel or a validated approximation rather than relying on incident-angle Schlick alone. Distinguish mirror, rough metal, dielectric glass, wet asphalt and water; roughness broadens reflected features, not merely opacity. Use coherent surface displacement for ripples, explicit backdrop sampling for glass and refraction, and preserve object identity, perspective, occlusion and reflected offscreen content. Do not imply exact optical simulation from stylized 2D.
## Temporal implementation
Derive shadow and reflection state from canonical light, object, surface and camera state at each frame. Use stable IDs, masks, bounded filters, deterministic sampling, linear-light compositing where appropriate and dependency-aware caching. Separate screen-space effects from world-space geometry. Coordinate wetness, atmosphere, motion blur and contact events. Profile representative frames and verify actual Remotion and encoded FFmpeg output.
## Verification
Test analytic plane intersections, reflection involution, equal incident/reflected angles, receiver clipping, contact anchor drift, penumbra behavior, light-source changes, occlusion and deterministic seeking. Declare tolerances before tests. Render moving character and camera, multiple sources, mirror, glass and puddle; review normal-speed audiovisual playback and consecutive frames at contacts and reveals. Compare generic ellipse/flipped reflection baseline with geometry-aware treatment. Record defect, cause, repair and retest; no artistic PASS from stills or equations alone. Unavailable evidence NOT_RUN.
## Original benchmark
An adult walks from a sunny street into a cafe, passes a wall mirror, places a glass on a wooden table and moves a metal spoon; exterior motorcycle crosses a puddle as light changes. Compare matched generic shadows/reflections and geometry-aware treatment. Assess grounding, source consistency, material recognition, temporal stability, render time and cost. NOT_RUN.
## Research
SKILL2D S12 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561 partially inspected. Independently adapt light-direction consistency, contact grounding, contour-aware shading and clipped passes. Reject mandatory five bands, universal shadow recipes and 3D construction requirements. Independent shadow/reflection skill comparison, optics reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Project cast shadows onto identified receivers and keep contact occlusion attached to the true support point. Derive reflection from the same geometry and source state, clip both to their surfaces, and test a changed light or object pose rather than trusting one still.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S12 source ledger, S42 projection, S39 fluid and S43 occlusion.
- Proposed writes: receiver-clipped shadow and reflection passes.
- Coordinate with: S16/S18/S44/S45/S47.
- Invariant: Shared light and geometry determine both effects; avoid double-darkening and duplicate medium attenuation.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Bind shadows and reflections to source geometry, contact planes and light direction; test moving occluders and wet/dry states. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

---
name: professional-lighting-material-artist
description: Create coherent cinematic illumination, shadows, procedural materials, reflections, transparency and atmospheric effects in full-code 2D.
---
# S12 Professional Lighting & Material Artist — draft 0.1
Follow approved visual direction, spatial layout and shot continuity. Economical models first without artificial token or revision ceilings. Use original SVG/Canvas/TypeScript and existing Remotion/FFmpeg; no 3D models, new engine, generated images or external visual assets.
## Lighting direction
Define motivated sources, position, direction, size, color, intensity, time and occluders. Establish key/fill/rim only when appropriate; practical lights and reflected illumination must agree with the environment. Separate local material color from illumination and grading. Design value hierarchy and focal contrast before adding effects. Use drawn light planes, clipped gradients and contour-aware shading. For an optional local normal approximation, diffuse response is max(0,N dot L) with normalized vectors; this is a shading proxy, not a 3D model or full light transport.
## Shadows and atmosphere
Use S46 as the detailed reference for shadow projection and interface reflection, S45 for medium transport, S47 for color representation, and S43 for depth-aware compositing. S12 coordinates motivated source and material response; local reminders below do not define independent optical passes.
Distinguish form, cast and contact shadows. Project cast silhouettes onto receiving planes using spatial anchors and light direction; vary softness with source size and blocker-receiver separation. Keep contact shadows attached during movement. Handle multiple sources and occlusion consistently. Coordinate atmospheric transport with S45 and S43; use one contribution per optical path segment, not independent haze overlays. For haze, approximate transmission T=exp(-sigma*d), blend linear-light object color with atmospheric color using T; calibrate density and distance to scene. Draw shafts only where light intersects participating atmosphere, with occlusion and falloff. Avoid indiscriminate bloom, fog or vignettes.
## Material design
Use S44 for procedural texture construction, sampling and mapping; use S05 for contour geometry. Consume the same intrinsic material parameters as the object and costume specialists. Distinguish surface color/texture from illumination, view-dependent reflection and transient deposits; do not shade a baked lighting contribution twice.
Specify base color, roughness cues, transparency, reflectivity, texture direction, wear and scale. Matte surfaces use broad diffuse values; polished metal uses environment-dependent reflection bands and sharp or rough highlights; wood grain follows surface orientation; fabric weave and folds follow tension; skin uses restrained soft transitions; ceramic glaze differs from unglazed clay. Glass requires visible thickness, edges, transmitted background and reflected highlights as appropriate. Water requires coherent surface normals or stylized ripple direction, reflection and contact. For planar mirror reflections use reflected scene geometry about the surface; clip to receiver and distort according to motion. Refraction may use clipped backdrop sampling and bounded displacement; label approximations. Do not treat opacity alone as glass or arbitrary gradients as metal.
## Procedural implementation
Use stable object-space seeds, directional patterns, masks and local coordinate transforms. Separate broad color, material detail, shadow, reflection and atmospheric passes where useful. Prevent texture crawling, aliasing, filter clipping, duplicate IDs and accidental alpha leakage. SVG filters operate on their inputs, not arbitrary backdrop; explicitly composite a clipped background copy or supported Canvas technique. Verify blend modes, premultiplied alpha and color-space behavior in actual renderer. Use linear-light interpolation when appropriate and encode for delivery; test final FFmpeg color metadata and visible output. Cache only invariant layers.
## Temporal continuity and QA
Synchronize moving light, shadow, reflection and weather with world state, character and camera. Maintain consistent material identity across angles and day/night changes. Render actual code in wide and close views, inspect grayscale/value separation, highlights, shadow anchors, transparency, edge seams and temporal flicker. Review normal-speed footage and compare against simpler alternatives. Diagnose root cause rather than hiding flaws with blur or grading. Record timestamp, renderer, assumptions, measured checks, artistic findings and retest. No fixed review count.
## Original benchmark
Draw a cafe window, wooden table, fabric sleeve, ceramic cup, clear water glass and metal spoon in morning sun and rainy evening practical lighting. Move a hand and camera; verify contact shadows, reflection, transmission, wet surfaces and stable textures. Compare treatments using actual rendered footage and external benchmark protocol. NOT_RUN.
## Research
arlinamid/draw-better-svg references/effects.md blob 7bdacef69132b17053ec81dd6ed88e334c84d95f and previously inspected references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561. Independently adapt mask discipline, filter bounds, deterministic texture, renderer-specific verification and coherent light direction. Exclude fixed color palettes, fixed filter presets and 3D implementations. Upstream mentions upbrew-tech/svg-creator-skill; direct source and license verification pending. No upstream code/text/assets vendored. Actual comparative benchmark NOT_RUN.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Make one light-source ledger drive key illumination, cast direction, contact grounding, reflection, and grade decisions. Toggle effects against a neutral pass and inspect faces, props, and the same surface across cuts; do not use a global wash to cover inconsistent local light.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S04 material identity, S11 geometry, S38 weather and S47 color script.
- Proposed writes: motivated light and material-response proposals.
- Coordinate with: S44/S45/S46/S16/S18.
- Invariant: Intrinsic material color, illumination and grade are distinct; shared sources drive shadows and reflections.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Define material response independently of geometry: roughness, translucency, reflectance, fabric and skin shading. Validate key/fill/rim and consistent lighting across instances. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R01
See [source register and benchmark](../../research/asset2d/R01_ANATOMY_AND_RIGGING.md). Decompose appearance into base color, texture, form shadow, cast shadow and highlights; keep masks editable and test under different light directions. Adapt 3D studio principles to 2D only. Source R01-04. Actual benchmark NOT_RUN.

---
name: professional-code-illustrator
description: Design, draw and critique original cinematic 2D artwork entirely through code using SVG or Canvas. Use for scene artwork, objects, visual development and animation-ready assets.
---

# Professional Code Illustrator — S05 draft 0.2

## Objective
Produce intentional, readable, dimensional artwork rather than generic geometric clip art. All visible artwork must be code-generated; no generated sprites, raster stock artwork, or 3D models.

## Decision workflow
1. Identify the narrative beat, focal subject, intended shot size, emotional tone and movement requirements. Choose an appropriate style rather than a universal template.
2. Sketch the composition in code with major silhouettes, negative space, horizon and depth order. Establish scale relationships before decoration.
3. Construct objects using 2D contours, ellipses, cross-contour guides and perspective projections. Separate moving parts at meaningful pivots; preserve overlapping silhouettes.
4. Refine contours with deliberate Bezier handles, smooth tangent joins and controlled corners. Use measured landmarks and reusable local coordinates instead of arbitrary path strings.
5. Establish a coherent value hierarchy and light direction. Add local shadow shapes, highlights, contact shadows and material-specific texture only where they improve recognition.
6. Prepare independently movable layers with stable names, local origins, clipping boundaries and adequate overscan for camera movement. Keep source editable.
7. Render at actual shot resolution and at reduced viewing size. Inspect silhouette, spatial relationships, contrast, geometry and focal hierarchy. Correct the largest visible defect first.
8. For animated artwork, inspect representative poses and actual playback; test layer seams, clipping, camera motion and silhouette changes. Record unresolved defects and evidence.

## Technical practices
Use S18 for renderer compatibility, profiling and cache policy; S05 specializes contour construction. Reuse immutable geometry where safe while preserving instance-local SVG IDs and transforms. Choose SVG or Canvas based on measured complexity and visual fidelity, not a mandatory element-count threshold.
- SVG: valid viewBox, unique IDs per instance, resolved mask/filter references, intentional paint order and bounded filters. Do not embed imported raster artwork. Original code-generated raster surfaces or cached procedural textures are permitted when provenance and reproducibility are preserved; they are not external visual assets.
- Canvas: save/restore transform state, deterministic seeded procedural detail, explicit local/world coordinates, time-based rather than cumulative animation state.
- Choose gradients by surface orientation, not as universal decoration. Use crisp highlights for glossy materials and broader value transitions for matte surfaces.
- For organic contours, vary curvature and spacing deliberately. Avoid random noise that flickers or obscures the focal subject.
- Use shape simplification at distant shot scales; preserve important identifying features.
- Never treat a successful parse or render as proof of artistic quality.

## Failure diagnosis
| Symptom | Likely cause | Correction |
|---|---|---|
| Flat scene | Equal values and unclear depth order | Rebuild overlapping silhouettes and value separation |
| Generic clip art | Primitive-only construction | Refine subject-specific contours and material cues |
| Broken joint silhouette | Wrong pivot or overlap | Reposition local pivot and inspect extreme poses |
| Muddy artwork | Excessive blur or low contrast | Simplify filters and restore focal contrast |
| Visible seams during camera movement | Insufficient layer coverage | Extend geometry beyond the camera bounds |
| Flickering texture | Unstable random state | Seed by stable object identity |

## Acceptance
Record structural, artistic and motion results separately. Mark untested checks NOT_RUN. Require subject readability, coherent geometry, consistent art direction, animation-ready separation, and absence of unintended raster/3D dependencies. Actual video review is required before claiming motion quality.

## Source study (initial)
The workflow above is independently written from general illustration and animation principles, informed by reading the following upstream SKILL.md files. No upstream text, code, artwork, engine or dependency has been vendored.
- https://github.com/arlinamid/draw-better-svg/blob/main/plugins/draw-better-svg/skills/draw-better-svg/SKILL.md — inspected blob ff0aa350836870728c2cd538a0fa8df445ceab40. MIT declared in skill metadata; license file and commit pin still pending. Relevant: construction passes, visual review. Exclude 3D skeleton implementation.
- https://github.com/okalldal/svg-skill/blob/main/rich-svg-illustration/SKILL.md — inspected blob 533aa23e7aa524028e5f4dfebb31eb7d9497af43. License unverified. Relevant: semantic layers and render/critique workflow. No harness imported.
- https://github.com/Hostlife22/art-motion/blob/main/SKILL.md — inspected blob 1a92c90c5b548b0ce0f6787de7431c884044f882. License unverified. Relevant: deterministic procedural art and style exploration. Exclude generated character frames, mandatory motion quotas and engine copying.

## Status
Expanded authored draft; Deeper references, upstream license verification, runnable examples and rendered benchmarks pending.

## Advanced construction
Construct from silhouette and landmarks to cross-contours, then secondary forms and surface details. For cubic Bezier B(t)=(1-t)^3 P0+3(1-t)^2 t P1+3(1-t)t^2 P2+t^3 P3, control tangent directions at joins; align nonzero endpoint tangents in the same traversal direction for geometric tangent continuity (G1); match derivative vectors with compatible parameterization for C1. Break tangents deliberately at corners. For subdivision use de Casteljau interpolation; distinguish curve parameter from arc length when moving along a path. Avoid excessive points and uncontrolled self-intersections. Use negative spaces and overlapping forms to verify anatomy and object identity.
Build reusable local-coordinate components with explicit anchors, pivots, masks and pose variants. Use contour redraw or compatible path interpolation for foreshortening and turning; do not merely squash a front view. For morphs match contour topology, winding and landmarks, and inspect intermediate silhouettes. For limbs use overlapping geometry and pose-dependent contours to conceal seams without hiding anatomy.
## Materials and procedural detail
S05 is the shared contour and illustration construction reference; use S44 for detailed procedural sampling, mapping and texture stability, S12 for material light response, and S04 for adopted visual grammar. Build recognizable forms before adding surface detail; preserve intentional edge hierarchy across projected scales.
Separate base color, form shading, cast shadow, contact shadow, highlights and reflected light as appropriate. For wood follow grain along the surface; fabric follows folds and tension; metal uses controlled sharp value changes; glass uses selective edge reflections and transmitted background; water uses coherent reflection and surface distortion. These are stylized cues, not a universal physical shader.
Generate textures from stable object-space coordinates and seeded variation. Vary spacing, scale and orientation with surface structure. Keep texture attached during motion and avoid per-frame random reseeding. Choose detail frequency for final pixel size; check aliasing and moire. Use masks to bound texture and gradients to model form, not indiscriminately decorate.
## Composition and depth
Group large, medium and small forms with intentional negative space and focal contrast. Test grayscale and reduced-size silhouettes. Depth follows world scale, projection, overlap, atmosphere and light; near/far colors depend on actual conditions, not mandatory blue distance. Provide overscan and hidden geometry for camera reveals. Use meaningful semantic layer names and stable unique SVG definition IDs per instance.
## Original practice and review
Draw a ceramic cup with handle opening, rim ellipse, interior liquid, table contact and directional light. Then draw a clothed human reaching for it, preserving hand grip, occlusion and pose-dependent contours. Extend to a rainy street with a bicycle and shop window. Compare different visual treatments at wide and close scales. Render stills and motion with existing tools, diagnose defects, revise until acceptance or report blockers. No new dependencies or fixed revision counts.
Additional external reference inspected: okalldal/svg-skill rich-svg-illustration/references/svg_composition_principles.md blob f1be7fa5470edd5d78de0812311bee5bda65c4a8. Adapt hierarchy, silhouette and depth concepts independently; reject fixed palette or composition rules. License verification and rendered comparison remain pending.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Build a prop or figure from silhouette, large value masses, and overlap before surface detail. Keep editable semantic paths and named pivots; inspect the shape in silhouette, small-scale framing, and its actual animated pose so detail cannot disguise a weak contour.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S04 design, S42 projection and S48 staging.
- Proposed writes: editable contours, local pivots, masks and material artwork.
- Coordinate with: S06/S08/S12/S18.
- Invariant: Illustration does not change canonical scale or contact; clarify that procedural rasterization is allowed, imported raster artwork is not.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R05/R07/R08
See [source register and proof plan](../../research/asset2d/R05_R07_R08_SPATIAL_BOTANY_GEOMETRY.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). R08: Define SVG viewBox, positive dimensions, local coordinate convention and preserveAspectRatio explicitly. Compose parent/local affine transforms; namespace IDs and references per instance. Test non-square viewport, nested transforms, anchor round-trip and zero-size rejection. Actual benchmark NOT_RUN.

## R09 infrastructure illustration
Use [R09 Electric Grid Visualization](../../research/asset2d/R09_ELECTRIC_GRID_VISUALIZATION.md) when drawing power-network scenes. Separate symbolic network topology from physical placement: an educational line can be simplified, while equipment silhouettes and ground contact still need plausible construction and scale. Build stable named SVG layers for equipment, conductors, flow, protection state and loads. Do not add voltage marks or fault symbols without sourced context. Inspect the rendered graphic at final frame size; verify the cause/effect path stays legible when overlaid on characters and typography.

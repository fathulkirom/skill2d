---
name: professional-code-illustrator
description: Design, draw and critique original cinematic 2D artwork entirely through code using SVG or Canvas. Use for scene artwork, objects, visual development and animation-ready assets.
---

# Professional Code Illustrator — P01 draft 0.1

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
- SVG: valid viewBox, unique IDs per instance, resolved mask/filter references, intentional paint order and bounded filters. Avoid embedded raster images.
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
Initial authored draft only. Deeper references, upstream license verification, runnable examples and rendered benchmarks pending.

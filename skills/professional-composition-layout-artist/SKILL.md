---
name: professional-composition-layout-artist
description: Design readable cinematic frame composition, spatial staging and evolving visual hierarchy in original full-code 2D.
---
# S48 Professional Composition & Layout Artist — draft 0.1
Extend S02–S05, S07, S09, S11, S13–S15, S41–S43 and S47. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, generated images, external visual assets or artificial token/revision ceilings. Economical models first.
## Narrative staging
Use S01 audience/actor knowledge, S02 attention intent, S03 blocking and S13 camera geometry. S48 specializes spatial and temporal visual hierarchy, not a competing floor plan or narrative reveal schedule. Coordinate changes in framing, gaze and motion with coverage and editorial continuity.
Identify beat, viewer knowledge, intended first fixation, secondary information, emotional distance and action path. Choose subject size, viewpoint, blocking, foreground framing, negative space, eyeline and lead room according to intent. Use symmetry, asymmetry, centered composition, thirds, diagonals, triangular grouping or intentional imbalance as options, never mandatory grids. A small subject in a vast frame can convey isolation. Multiple focal points are valid when sequential attention or simultaneous comparison is intended.
## Visual hierarchy
Control relative scale, silhouette, local luminance contrast, hue, saturation, edge sharpness, detail density, isolation, gaze and motion contrast. Establish large value masses before fine detail. Use leading lines and environmental geometry to support attention without forcing artificial arrows. Avoid unintended tangencies, mergers, awkward crops and decorative clutter; intentional overlap and cropping remain valid. Preserve negative space for action, typography or emotional pause. Use grayscale and reduced-size proofs, not automatic aesthetic scores.
## Spatial layout and blocking
Maintain canonical floor plan, world anchors, character scale, entrances, prop placement, perspective and occlusion. Stage actors by motivation and relationships; preserve support, reachable interactions, eyelines and screen direction. Use S42 projection and S43 semantic depth cues. Compose foreground, midground and background by actual geometry rather than mandatory layer bands. Check silhouettes during interaction and avoid accidental concealment of important gestures. Respect continuity across master, reaction, insert and reverse coverage.
## Temporal composition
Protect narrative information order: do not reveal a hidden prop, reaction or outcome prematurely through framing, focus or overlays. Distinguish what the camera shows from what each character can perceive. Plan attention before, during and after action; test key poses, transitions and intermediate frames. Coordinate subject trajectories, camera tracking, rack focus, environmental motion and graphic reveals. Reserve room for movement and overscan; avoid unintended clipping during easing. Use projected bounds and normalized screen coordinates for diagnostics; evaluate critical intervals and actual contours rather than only endpoint boxes. For two rectangular bounds, overlap area is max(0,min(rights)-max(lefts))*max(0,min(bottoms)-max(tops)); use as a candidate collision check, not a prohibition on overlap. Maintain deliberate stillness and motivated reframing. Avoid perpetual zoom and compulsory motion.
## Delivery and typography
Define target aspect ratio and delivery framing. Recompose for portrait or alternate formats when requested; do not blindly crop widescreen. Check actual platform overlays when relevant and reserve appropriate safe regions without universal margins. Integrate labels and captions with action, contrast and reading time; preserve essential information using redundant cues. Use actual font metrics and avoid obscuring faces, hands or narrative objects. Keep editable semantic layers and deterministic frame evaluation.
## Verification
Render alternative compositions at matched narrative timing when meaningful. Review actual normal-speed audiovisual and silent playback, thumbnails, grayscale, silhouettes and consecutive frames at crossings, cuts and reveals. Check focal clarity, gaze direction, tangencies, spatial continuity, readability, framing drift and unintended clipping. Use clean controls with intentional symmetry, emptiness and overlap to avoid false positives. Record timestamp, intended attention, observed defect, cause, repair and regression. No artistic PASS from bounding boxes, grids or stills alone; unavailable evidence NOT_RUN.
## Original benchmark
Two adults meet in a cafe beside a street window. One notices a bicycle outside while the other slides a letter across the table. Stage establishing, dialogue, insert and reaction coverage with a quiet beat and motivated camera move. Compare generic centered coverage, rigid thirds and narrative-driven staging at identical duration and audio. Include an intentional symmetrical shot and a wide isolation shot. Assess comprehension, attention, spatial continuity, emotional effect, render time and cost. NOT_RUN.
## Research
SKILL2D S13 and okalldal/svg-skill rich-svg-illustration/references/svg_composition_principles.md blob f1be7fa5470edd5d78de0812311bee5bda65c4a8 inspected. Independently adapt focal hierarchy, value separation, silhouette readability, semantic layering and detail distribution. Reject mandatory off-center placement, single focal point, fixed palette counts, universal blue distance tint and primitive-first constraints that weaken anatomy. Independent cinematic layout skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Choose a primary focal path and protect negative space around faces, hands, props, and essential text. Overlay the measured typography bounds on actual pose and camera frames; solve collisions by changing staging, timing, or copy before shrinking type below its reading scale.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S03 blocking, S13 camera, S42 projection and S15 information.
- Proposed writes: framing, attention hierarchy and layout proposals.
- Coordinate with: S14/S43/S47/S18.
- Invariant: Composition does not silently relocate world anchors; intentional crops and overlaps remain valid.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

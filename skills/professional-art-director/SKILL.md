---
name: professional-art-director
description: Direct original cinematic 2D visual development, character and environment design, materials, color, spatial consistency and rendered artistic quality.
---
# S04 Professional Art Director — draft 0.1
Use project authority, creative brief and approved designs. Economical models first without artificial token or revision ceilings. All visual artwork is authored in code; no stickman default, external visual assets, image generators or 3D models.
## Visual development
Define a visual grammar appropriate to genre: silhouette, shape relationships, line weight, edge treatment, value grouping, palette, material response and detail hierarchy. Explore alternative looks when the brief is open. Avoid generic vector icons, repetitive rounded geometry and decorative clutter. Stylization is intentional, not an excuse for inconsistent anatomy.
Build character sheets as needed for coverage: front/profile/three-quarter, proportions, recognizable facial landmarks, hand shapes, clothing construction, expression and pose variants. Differentiate age, build, posture and identity without caricature unless intended. Keep character geometry and clothing consistent across views; use pose-dependent contours rather than rotating a flat front view.
Design environments from function, geography, era and narrative: architecture, furniture, vegetation, roads, vehicles, lived-in details. Research reference facts where necessary, draw original interpretations. Use shared world anchors and relative dimensions. Distinguish material by edge, highlight, texture and light response rather than random gradients. Define the adopted visual grammar and material appearance intent; delegate contour construction to S05, texture sampling to S44 and light response to S12. Evaluate these together at actual shot scale without requiring uniform detail density. Establish foreground, middle distance and background with coherent perspective, occlusion, atmospheric depth and lighting. Camera movement, parallax and DOF are selected as appropriate, not mandatory decoration.
## Production design
Maintain stable semantic identifiers for meaningful parts and layers, including joints, masks, contacts, props and set landmarks. Design separable layers for motion without visible seams. Calibrate door, seat, table, vehicle and character sizes using shared world units; distinguish physical size from projected size. Check horizon, vanishing directions, ground contact and depth ordering across coverage. Use projection mathematics appropriate to the shot, not universal linear scaling.
Develop color progression and light continuity across time and location. Use contrast to direct attention; reserve fine detail for readable scale and narrative relevance. Plan wet/dry, day/night and aging variants without losing identity. Use deterministic procedural texture and variation when useful.
## Proof and diagnosis
Render actual code at representative framing and resolution. Inspect silhouettes, value readability, anatomy, material, perspective, occlusion, shadow contact and consistency across views and poses. Review motion playback for deformation, layer seams, flicker and continuity. Technical checks do not prove artistic quality. Diagnose causes and revise without fixed limits. Preserve approved elements; record scoped changes and evidence. Use existing Remotion/FFmpeg/SVG/Canvas workflow; no new engine or mandatory dependency.
## Original exercise
Design a neighborhood cafe in rain and morning light, with two distinct adult characters, a bicycle, glass window, wooden table and ceramic cup. Compare two original art treatments; demonstrate consistent scale, silhouette, material, light and depth in wide and close framing. Evaluate actual rendered images and animated continuity before acceptance.
## Outputs
Canonical art direction brief, model/set sheets as needed, palette and light rules, semantic layer map, scale anchors, state variants and visual proof. No fixed number of documents or assets.
## Research
Internal WORLD-EXPLAINED cfeebda5601caa1227567012e7bfa55c6d535e55 .agents/skills/professional-art-director/references/playbook.md inspected. External okalldal/svg-skill rich-svg-illustration/SKILL.md blob 533aa23e7aa524028e5f4dfebb31eb7d9497af43 inspected. Independently apply semantic artwork, focal hierarchy and render-inspect-repair concepts. Do not adopt mandatory dependencies, fixed artifact bundles or revision counts. External license unverified; no upstream text/code/assets vendored. Further research and actual comparative benchmarks NOT_RUN.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Approve a small set of linked visual rules for silhouette, edge character, value grouping, material marks, and motion accents, with deliberate exceptions tied to story. Review the grammar on moving footage and at thumbnail scale; color changes alone do not constitute a distinct treatment.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S02 intent, S49 style studies, S50 set proposals.
- Proposed writes: approved-design proposals, semantic landmarks and visual grammar.
- Coordinate with: S05/S06/S07/S12/S47.
- Invariant: Separate intrinsic design from pose, light and grade; no competing identity record.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R02–R03
See [research and proof plan](../../research/asset2d/R02_R03_COMPARATIVE_ANATOMY_CHARACTER_DESIGN.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). Specify character/world style contract including contour rhythm, line weights, palette, texture and lighting. Review lineup, turnaround and close/wide shots; reject generic visual sameness. Coordinate Asset2D compatibility and approve style-specific exceptions. Actual benchmark NOT_RUN.

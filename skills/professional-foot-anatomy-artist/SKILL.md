---
name: professional-foot-anatomy-artist
description: Draw and animate anatomically coherent feet and footwear with convincing support, articulation and terrain contact in full-code 2D.
---
# S26 Professional Foot Anatomy Artist — draft 0.1
Extend S20, S23 and S24. Original SVG/Canvas/TypeScript, existing Remotion/FFmpeg. No 3D models, external visual assets, new engine or artificial token/revision ceilings. Economical models first.
## Anatomy and identity
Define individual heel, ankle malleoli, Achilles tendon, instep, medial and lateral arches, forefoot, metatarsal heads, toe lengths, widths and asymmetry. The hallux has two phalanges; other toes usually three. Preserve left/right identity and medial/lateral orientation. Author top, sole, side, front and oblique silhouettes as needed. Maintain calf-to-ankle continuity and heel volume; avoid symmetric wedges or detached ankle circles. Use view-specific foreshortening and occlusion, not a 3D skeleton. Do not impose universal arch or toe proportions.
## Articulation and contour
Separate ankle orientation, heel, midfoot, forefoot and toe controls as needed. Coordinate dorsiflexion, plantarflexion, toe extension and view-specific representation of inversion/eversion. Use local pivots, pose-specific Bezier contours and corrective shapes. Preserve bony landmarks while soft pads and arches deform under load; avoid excessive squash and arbitrary joint ranges. Footwear requires separate outer silhouette, sole thickness, toe box, heel counter, seams and material-specific flexibility. Stiff boots and flexible sneakers bend differently; bare feet reveal individual toes only when visible.
## Contact geometry
Use S23 for shared transforms and S29 for load/support reasoning. This section specializes sole geometry and rolling contact; S24 owns the proposed locomotion contact schedule, reconciled jointly with actual terrain and pose.
Represent terrain as piecewise surfaces with explicit tangent, normal and obstacle edges. Declare heel, ball and toe anchors in foot-local coordinates. For planar rigid segment with local contact c, rotation R(theta) and world target A, translation t=A-R(theta)c preserves the anchor. For deforming foot evaluate c from current pose before solving; multiple contacts may conflict, report residual and adjust pose. During heel-to-forefoot roll switch active contact with continuous world pose, not a reset. Distinguish active contact from lifted parts and intentional slip. For upward-positive flat ground, signed clearance is point.y-groundY; for general surface use signed distance or collision geometry appropriate to the segment, not a single height test across stair risers. Check whole sole silhouette, not just ankle.
## Load and environment
Coordinate foot placement with pelvis, knee and support changes. Use qualitative pressure transfer and contact compression without claiming measured biomechanics. Adapt to stairs, slopes, soft ground, puddles, slippery surfaces, jumping, landing, standing on toes and footwear changes. Footprints, dust, splash, contact shadows and Foley follow actual contact events and material; no mandatory effects. Preserve pose and contact across camera changes using world coordinates. Use deterministic frame-derived state and explicit contact intervals.
## Verification
Test barefoot and shod standing, heel strike, flat support, toe-off, tiptoe, stair ascent/descent, pivot and landing. Check left/right orientation, toe count accounting for occlusion, ankle continuity, contact drift, sole penetration, clearance, contour defects, shoe identity and Foley onset. Use scale-aware tolerances declared before tests. Inspect close crops and consecutive transition frames plus actual normal-speed audiovisual playback. Mark unavailable checks NOT_RUN; repair causal defects and retest joins.
## Original benchmark
An adult in flexible shoes walks across a sidewalk, climbs a step, pivots and stops; a second barefoot adult rises onto toes and steps onto a mat. Compare rigid foot rotation against articulated contact-aware contours with matched timing and camera. Measure anchor drift, penetration, naturalness, render time and cost. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/joints-and-faces.md blob 3eee10fd27ea74d30da1f378957544420816b7c2 and SKILL2D S24 inspected. Independently adapt ankle landmarks, heel/instep construction and terrain contact. Reject upstream 3D skeleton, ray marching and fixed ratios. Independent foot anatomy/biomechanics and external skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Define sole outline, heel, toe, and support normal for the character and shoe before solving gait. Inspect planted frames and toe-off in world space; a shadow may support contact but cannot conceal penetration or screen-space drift.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S20 foot anatomy, S24 gait, S11 terrain and S27 footwear.
- Proposed writes: sole contours, heel/toe anchors and contact geometry.
- Coordinate with: S23/S24/S29/S17.
- Invariant: World support anchor stays consistent across camera changes; distinguish heel/toe roll from unintended sliding.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate heel, arch, toes, ankle and footwear; test load, roll and contact. Actual integrated benchmark NOT_RUN.

---
name: professional-costume-artist
description: Design and animate original character costumes with coherent garment construction, fabric folds, material response and continuity in full-code 2D.
---
# S27 Professional Costume Artist — draft 0.1
Extend S04, S05, S12, S20 and S23. Existing Remotion/FFmpeg, original SVG/Canvas/TypeScript. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Costume design
Choose garments from narrative context, climate, occupation, period, activity, individual taste and practical construction; avoid stereotypes. Define silhouette, fit, ease, layers, neckline, cuffs, seams, closures, pockets, hems, lining and accessories. Distinguish garment design from garment instance and wearer. Transfer, removal, replacement and damage are explicit state events; preserve material coordinates and seam identity across pose/view changes. Maintain a wardrobe ledger per character and scene including wear, stains, wetness, damage and authorized changes. Use original front/profile/oblique designs and palette/material swatches in code.
## Garment geometry
Build garment-local panels and landmarks attached to appropriate anatomical anchors, not skin-tight limb capsules. Preserve seam continuity and garment volume through pose changes. Use pose-specific Bezier outlines, overlapping panels and explicit occlusion for collars, sleeves, trousers, skirts and jackets. Define fabric allowance and contact regions. At elbows, knees, waist and shoulders distinguish compression folds, tension folds, hanging folds and loose drape. Folds originate from support, pull, gravity or contact; avoid uniform decorative zigzags. Redraw incompatible view topology rather than morph through self-intersections.
## Material and texture
Use S44 for procedural mapping and sampling and S12 for light response. Preserve garment construction, seam topology and material coordinates as specialist knowledge. Distinguish fabric weave from folds that change silhouette or occlusion; do not encode the same fold shadow into both texture and dynamic lighting.
Represent material with qualitative stiffness, stretch, damping, thickness, weight, surface roughness and opacity. Cotton, denim, wool, silk-like fabrics and leather have different drape and highlight behavior; actual construction matters more than material label. Use seeded object-local procedural weave, seams and wear; map patterns to deforming panels using piecewise affine triangles or compatible curve patches, clip to silhouette and preserve continuity across seams where appropriate. Avoid screen-space sliding textures and noisy subpixel patterns. Coordinate shading with scene light, fold orientation and occlusion; wetness may alter color, sheen, weight and cling, not uniformly darken everything.
## Motion
Use authored corrective shapes for fitted garments; analytic damped motion or fixed-step planar constraints for loose hems and accessories when justified. Use S10 as the canonical oscillator and numerical integration reference; garment-specific parameters and contact geometry remain here. For a secondary displacement x, m*x''+c*x'+k*x=F(t), choose positive mass and stiffness, nonnegative damping and bounded forcing; use analytic solution or validated stable integration. Anchor to body motion, gravity and wind in consistent coordinates. For planar distance constraints preserve rest lengths within declared tolerance and resolve body contact; report residuals and avoid explosive corrections. No mandatory simulation or fixed motion amplitude. Use deterministic frame evaluation or reproducible snapshots. Preserve pose and fabric state across cuts.
## Verification
Render standing, sitting, reaching, walking and wind/rain variants as relevant. Inspect seams, silhouettes, folds, pattern attachment, skin clipping, garment penetration, identity, continuity and lighting. Check consecutive frames and normal-speed audiovisual output; record material-specific Foley where appropriate. Compare matched alternatives and repair root cause. No artistic PASS from source or stills alone; mark unavailable tests NOT_RUN.
## Original benchmark
Two adults wearing distinct fitted cotton shirt and loose jacket walk, sit, reach and exit into wind and rain. Compare rigid colored limb overlays against pose-dependent garment panels and material-aware motion with matched camera and timing. Record naturalness, clipping, pattern drift, render time and cost. NOT_RUN.
## Research
arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561 partially inspected and SKILL2D S20 inspected. Independently adapt cross-contour pattern deformation, volume and pose-specific construction. Reject fixed proportions, 3D construction requirements and copied implementation. Independent costume and cloth-animation skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Track garment volume and attachment separately from the body pose, with folds appearing at compression, tension, and gravity-driven drape. Wetness, wind, and motion should alter specific fabric regions and then persist according to scene history rather than changing the costume globally.

## Costume as character and motion design
Design clothing from role, climate, material access, culture and story history. Show construction logic, closures, wear, layering, seam placement and characteristic silhouette; use folds to show gravity, compression, tension and motion rather than decoration. Test the costume in turnaround, bent/reaching/sitting poses, wind or rain when relevant, and hand/prop contact. Keep costume variants distinct by construction and value grouping, not color alone. Coordinate fabric behavior with the chosen frame-by-frame, cutout, vector or hybrid technique.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S30 wardrobe identity, S20 anatomy, S23 pose and S38 weather.
- Proposed writes: garment panels, deformation, fabric response and wardrobe state proposals.
- Coordinate with: S08/S12/S28/S44/S41.
- Invariant: Preserve garment identity and attachment; wetness comes from shared world state, not arbitrary shot reset.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate collar, sleeves, seams, pockets, fasteners and fabric. Worn, removed, folded, hanging, draped, wet and damaged states share identity; validate fit and motion. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R04/R06
See [source register](../../research/asset2d/R04_R06_CLOTH_MECHANISMS.md). R04: Represent garment panels as editable paths with seam correspondence, rest lengths, pin anchors and material parameters. Distinguish fitted anchors from free hems. For stylized motion use authored fold redraw; for procedural cloth use bounded spring forces and deterministic steps. Validate worn/removed/hanging/folded states, fit across morphology, collision and seam continuity. Actual benchmark NOT_RUN.

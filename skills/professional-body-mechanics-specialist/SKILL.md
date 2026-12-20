---
name: professional-body-mechanics-specialist
description: Direct and animate credible whole-body balance, effort, momentum, load transfer and physical interaction in original full-code 2D.
---
# S29 Professional Body Mechanics Specialist — draft 0.1
Extend S10, S20, S22–S27. Existing Remotion/FFmpeg and original SVG/Canvas/TypeScript; no new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Physical intent and representation
Define task, individual anatomy and mobility, object mass assumptions, grip, support geometry, friction, gravity, world units and time. Distinguish authored acting from analytic or numerical approximation. Do not infer actual muscle forces or safe lifting capacity from stylized animation. Choose visual cues based on narrative and shot scale.
## Balance and load
Canonical reference for approximate whole-body mass, support and load transfer; S22/S24/S25/S26 consume the same assumptions. Distinguish body-only from body-plus-load systems and avoid counting a carried object twice.
Estimate combined center of mass C=sum(m_i*r_i)/sum(m_i) using documented approximate body segment and carried object masses. For quasi-static unsupported-by-hands standing on level ground, gravity projection should lie within the support interval in the planar model; include additional contacts and external forces where applicable. Dynamic motion can leave that interval through momentum and stepping. Do not confuse screen projection with physical coordinates. Coordinate pelvis, torso, knees, ankles and counterbalance with support transitions.
## Force and effort
Use net external force F=m*a and planar moment tau=r_x*F_y-r_y*F_x as simplified checks; distinguish internal joint effort from external force. For static contact use normal reaction and friction bound abs(F_t)<=mu_s*N with nonnegative N, recognizing multi-contact force distribution may be underdetermined. For sliding use material-appropriate friction direction. Avoid implying that heavier objects fall faster. Represent effort via preparation, bracing, acceleration, grip, posture, breathing and recovery, not obligatory grimaces or exaggerated shaking. Match object acceleration and character reaction; distinguish mass from size.
## Actions and constraints
Lift: approach, grip, support transfer, lift, carry, lower and release; keep object contact and plausible clearance. Push/pull: establish hand anchor, force direction, foot support, object resistance and acceleration. Catch: anticipate, contact, decelerate and recover; impulse equals change in momentum for the chosen system. Sit/stand: coordinate seat and foot contacts, torso and pelvis. Jump/land: propulsion, flight, landing compression and recovery. Adapt to stairs, uneven terrain, two-person carrying and mobility aids without stereotypes. Use S23 constrained IK, S24 contact scheduling and S25/S26 hand/foot anchors; resolve conflicting constraints explicitly rather than stretching anatomy.
## Implementation
Maintain canonical world state, root path, contact intervals, prop ownership, mass assumptions and deterministic frame evaluation. Use authored key poses, analytic trajectories or fixed-step simulation as appropriate. Preserve position/velocity at continuous joins, allow physically motivated impact discontinuities. Recompute anatomical and garment contours, contact shadows and Foley from actual events. Keep camera independent of physics.
## Verification
Compare light and heavy objects of identical appearance with controlled framing. Test static support, load transfer, reach residual, contact drift, penetration, acceleration continuity, object ownership and deterministic random access. Check force/moment assumptions only where modeled. Review actual normal-speed audiovisual footage, muted silhouettes and consecutive contact frames. Set tolerances before tests; no artistic PASS from equations alone. Repair causal defects and retest neighboring actions.
## Original benchmark
An adult lifts two visually identical boxes with different assumed masses, carries one, pushes a resistant cart, then shares a load with another adult. Compare generic pose interpolation against motivated contact-aware whole-body mechanics with matched task and camera. Evaluate perceived weight, balance, contact, naturalness, render time and cost. NOT_RUN.
## Research
SKILL2D S10 and arlinamid/draw-better-svg plugins/draw-better-svg/skills/draw-better-svg/references/form-and-light.md blob 131da1575b78dc4998e9cb203b96a031867e1561 partially inspected. Independently extend support, force and load-transfer reasoning; reject fixed proportions, 3D construction and neck-position proxy as universal balance test. Independent biomechanics and external skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Estimate support from the combined character and carried load, and treat dynamic momentum separately from a static balance check. Follow center of mass, support transfer, torso counter-rotation, and contact through one action; repair sliding or abrupt weight change at its causal event.

## Character-specific mechanics
Derive mechanics from the designed body plan, mass distribution, footwear, costume, support and emotional objective. Define center of mass and available support before choosing a pose. Human characters need articulated pelvis/spine/shoulder counteraction and deliberate weight transfer; non-human bodies require their own gait and balance model. Map mechanical plausibility through the selected visual style, preserving graphic exaggeration where intentional. Pose comparisons must keep identity and camera scale fixed.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S10 physical assumptions, S20 anatomy, S24 support and S37 load.
- Proposed writes: whole-body balance, load transfer and constraint proposals.
- Coordinate with: S08/S23/S25/S26/S17.
- Invariant: Distinguish static support checks from dynamic motion; shared mass and contact assumptions govern effort.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Resolve morphology-specific support, center of mass, contact and load transfer; test motion across builds, age and mobility constraints without stereotypes. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R02–R03
See [research and proof plan](../../research/asset2d/R02_R03_COMPARATIVE_ANATOMY_CHARACTER_DESIGN.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). Distinguish plantigrade, digitigrade and unguligrade support. Use species-specific contact anchors and segment lengths; elevated heel is not a reversed knee. Test stance, swing, load transfer and gait transitions; do not extrapolate mammalian gait to birds or aquatic species. Actual benchmark NOT_RUN.

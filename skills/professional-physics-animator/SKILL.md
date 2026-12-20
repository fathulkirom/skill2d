---
name: professional-physics-animator
description: Create credible full-code 2D physical motion, collisions, rigid and flexible objects, vehicles, weather and fluid effects with deterministic timing.
---
# S10 Professional Physics Animator — draft 0.1
Follow approved direction and world scale. Economical models first without artificial token or revision ceilings. No new engine, mandatory dependency, 3D models or generated assets.
## Select physical representation
Distinguish authored motion, analytic trajectories, constraints and numerical simulation. Choose based on narrative, shot scale, accuracy and interaction complexity. Declare world units, axes, time units, mass assumptions, initial state, contact geometry and external forces. Separate physical time from presentation time and camera projection. Label stylized approximations; do not claim scientific accuracy without validation.
## Rigid bodies and contact
For constant acceleration use p(t)=p0+v0*t+0.5*a*t² and v(t)=v0+a*t. Gravity sign follows the declared vertical axis: positive downward, negative upward. Convert coordinates and vectors explicitly at domain boundaries; do not mix axis conventions in shared records. For isolated frictionless approaching bodies with unit normal from A to B, relative normal speed vn=(vB-vA) dot n < 0, impulse j=-(1+e)*vn/(invMassA+invMassB); apply -j*n to A and +j*n to B. This simplified central impact excludes rotational contact; handle static bodies and zero denominator. Use restitution and friction appropriate to materials. Prevent penetration, tunneling and repeated energy injection; use swept tests or substeps where warranted. Include torque and angular inertia for off-center impacts when needed. Match rolling displacement to radius times angle only for no-slip rolling.
## Flexible objects and environment
Canonical mechanics reference for S27/S28/S36/S39/S40. For a linear forced oscillator m*x''+c*x'+k*x=Fext(t), use m>0, k>0, c>=0 and displacement relative to equilibrium; damping ratio c/(2*sqrt(k*m)). Distinguish relative anchor motion from absolute motion and include anchor acceleration when transforming frames. Use damped spring response F=-k*x-c*v, distance constraints or authored curves for cloth, ropes, hair and elastic props. Maintain anchors, length and plausible inertia; avoid solver instability. For vehicles coordinate acceleration, braking, steering, wheel rotation, suspension and ground contact. For water distinguish surface waves, liquid level, droplets, splash and reflection; use local disturbances triggered by actual contact and coherent gravity. For rain and wind maintain shared direction and plausible material response, with independent variation. Avoid decorative particles unrelated to events.
## Deterministic simulation
Use fixed physics timestep independent of render FPS when integrating; semi-implicit Euler updates velocity before position. Select timestep and solver iterations by convergence and stability, not a universal constant. Use seeded initial conditions, explicit event order and reproducible checkpoints or precomputed trajectories for random-access Remotion frames. Do not mutate global simulation state during frame rendering. Interpolate positions only where it preserves contacts and discontinuities. Keep physical coordinates separate from screen coordinates.
## Validation and repair
Test free fall against analytic reference, contact penetration, anchor drift, momentum in isolated collisions, expected energy loss, rolling consistency and repeated/out-of-order frame determinism as relevant. Compare smaller timestep results and inspect consecutive frames around impact. Review actual normal-speed playback with sound; align Foley to physical events. Diagnose floating, sliding, jitter, implausible bounce, cloth detachment and disconnected splash at root cause. Preserve approved shots and retest joins. No fixed revision count.
## Original benchmark
A bicycle brakes near a puddle while a person sets a partially filled cup on a table; include wheel-ground contact, splash timing, liquid settling and cloth response. Compare analytic/authored and numerical approaches where appropriate. Record actual visual evidence, physical assumptions, tolerances, cost and time. NOT_RUN.
## Research
External liabru/matter-js README and src/constraint/Constraint.js blob b4c86b3d83fe170cc0289983ddb88cdda5673c52 inspected in part for distance constraints, stiffness, damping, inverse mass and timestep stability. This is an implementation reference, not an external agent skill benchmark. Independently authored principles; no code, assets or engine imported. License verification and comparative external skill research pending. Actual benchmark NOT_RUN.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Choose the least complex motion model that preserves the visible cause: authored path for directed staging, analytic trajectory for simple flight, or simulation only for coupled contacts. Freeze event order and seeds, then compare contact and energy behavior at smaller timesteps before claiming physical fidelity.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S03 action, S11 units, S37 material/contact geometry.
- Proposed writes: physical trajectories, contact events and simulation assumptions.
- Coordinate with: S08/S09/S39/S40/S17.
- Invariant: physics timestep is independent of render FPS; authored exceptions require explicit intent and no unsupported accuracy claims.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Declare mass proxies, collision shapes, constraints and contact events; test stable resting, impact, deformation and state transitions; distinguish stylized motion from physical simulation. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R04/R06
See [source register](../../research/asset2d/R04_R06_CLOTH_MECHANISMS.md). R04/R06: For optional 2D cloth springs use F=-k(length-restLength)-c*relativeAxialVelocity, clamp force, guard zero length and use fixed substeps; pinned nodes follow attachment transforms. For fixed-axis rigid motion use torque=r*F*sin(theta), angularAcceleration=netTorque/inertia with positive inertia; declare units and sign. Test convergence and stability, not just appearance. Actual benchmark NOT_RUN.

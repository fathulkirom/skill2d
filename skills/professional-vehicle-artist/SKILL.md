---
name: professional-vehicle-artist
description: Design and animate original vehicles with coherent geometry, mechanical articulation, material response and transport continuity in full-code 2D.
---
# S36 Professional Vehicle Artist — draft 0.1
Extend S05, S10–S13, S23, S29 and S33. Original SVG/Canvas/TypeScript and existing Remotion/FFmpeg. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Vehicle design and identity
Define vehicle class, era, function, scale, wheelbase, track width, body silhouette, mechanical layout and narrative role. Research actual vehicle references where factual accuracy matters; distinguish fictional designs from specific real models. Author front, side, rear and oblique views with shared landmarks. Construct chassis, body panels, wheels, glazing, lamps, doors, mirrors and visible mechanisms with coherent thickness and occlusion. Adapt bicycles, motorcycles, cars, buses, trucks, trains, boats and aircraft individually; do not reuse a road vehicle model for every transport mode.
## Projection and materials
Use view-specific planar geometry, projected ellipses and separate surfaces with coherent perspective. Preserve axle positions, wheelbase, body proportions and near/far wheel occlusion. Use planar transforms only for coplanar surfaces; redraw incompatible views. Map paint, metal, rubber, glass, dirt and wear in object-local coordinates. Reflect environment and motivated lights with bounded stylized approximations; preserve glazing transparency and interior visibility. Avoid screen-space sliding textures and identical highlights across surfaces.
## Road motion and mechanics
Maintain world position, heading, speed, acceleration, steering, wheel angles and contact geometry independently of camera. Use S10 for mechanics, integration and damping; declare signed wheel rotation convention and distinguish slip from rolling. For no-slip rolling use angular displacement deltaTheta=deltaS/r with positive radius and signed travel; compute each wheel's path separately when turning. For a low-speed planar bicycle approximation heading rate=v*tan(delta)/L, with positive wheelbase L and bounded steering delta; not a tire dynamics model. Use authored or analytic acceleration/braking and deterministic trajectories. Coordinate suspension travel, body pitch/roll, tire contact and rider/passenger inertia; optional damped spring response m*x''+c*x'+k*x=F(t) requires stable integration and explicit parameters. Avoid floating wheels, sliding at stops and arbitrary body bounce. Motorcycle lean and bicycle pedaling must respond to turning, speed and rider contact; do not force lean at rest.
## Other transport modes
Rail vehicles follow track geometry and articulated carriage constraints; boats respond to buoyancy, waterline, wake and waves with declared approximations; aircraft follow coherent flight paths, attitude and control-surface intent. Do not claim engineering accuracy from stylized motion. Distinguish physical movement from camera tracking and presentation-time changes.
## Interaction and continuity
Coordinate vehicle routes with traffic, pedestrians, terrain, doors, loading, steering hands, pedals, seats and object ownership. Maintain persistent vehicle ID, color, accessories, damage, lighting, occupancy and weather state. Align spray, dust, exhaust where appropriate, shadows, reflections, engine/rolling sound and braking Foley to actual events. Use deterministic random-access frame evaluation and stable seeds. Preserve continuous trajectories across shot joins or explicitly motivate discontinuities. Consume S33 route and occupancy records rather than independently advancing a second route clock; derive wheel motion, rider contact, spray and sound from the same trajectory and events.
## Verification
Render neutral views, turns, acceleration, braking, rough-road motion and character entry/exit where relevant. Check projected landmarks, wheel-ground contact, rolling residual, steering consistency, penetration, suspension limits, route continuity, material stability and deterministic seeking. Inspect consecutive contact frames and actual normal-speed audiovisual playback. Declare scale-aware tolerances before tests; unavailable checks NOT_RUN. No artistic PASS from equations or stills alone.
## Original benchmark
Create an original motorcycle with rider, bicycle and small car traveling along an Indonesian-inspired street; include a turn, stop, uneven surface and puddle. Compare generic translated vehicle silhouettes against view-aware geometry and contact-aware mechanics with matched timing and camera. Assess recognition, perceived mass, contact, naturalness, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S10 and Hostlife22/art-motion references/04-code-drawing.md blob b1efac50bdb6234dd55d2c73e0f9b94d06eca935 partially inspected. Independently adapt separate object geometry and surface-direction detail, extend existing physical motion principles. Reject copied engine, fixed style recipes and mandatory motion quotas. Independent vehicle illustration/animation skill comparison, engineering reference and license verification, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Build a vehicle around wheelbase, axle positions, contact, and a recognizable view-specific silhouette before trim. Derive wheel rotation, rider posture, spray, shadow, and sound from the same route and speed; separate camera tracking from vehicle motion.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S33 route, S10 mechanics, S29 rider contacts, S38 surface state.
- Proposed writes: vehicle geometry, trajectories, wheel and articulation state.
- Coordinate with: S23/S39/S46/S17/S41.
- Invariant: Wheel travel, steering and rider contact share world trajectory; spray and sound derive from actual events.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Separate chassis, body, wheels, cabin, steering, suspension and door mechanisms. Define anchors, states, view-specific geometry and contact tests. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

## Research-driven refinement R04/R06
See [source register](../../research/asset2d/R04_R06_CLOTH_MECHANISMS.md). R06: For no-slip rolling use wheelAngle=distance/radius with consistent units and sign; handle skid as a distinct state. Separate wheel spin, steering projection, suspension travel, chassis and cabin. Define hinge pivots and limits for doors. Test start/stop, reverse, contact and wheel phase; no claim of engineering-grade simulation. Actual benchmark NOT_RUN.

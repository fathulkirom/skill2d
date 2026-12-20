---
name: professional-human-locomotion-animator
description: Animate natural human walking, running, stairs, jumping, turning and loaded movement using deterministic full-code 2D.
---
# S24 Professional Human Locomotion Animator — draft 0.1
Extend S08, S10, S20, S22 and S23. Existing Remotion/FFmpeg, original SVG/Canvas/TypeScript, no 3D models, external visual assets or new engine. Economical models first without artificial token or revision ceilings.
## Movement contract
Define individual anatomy, footwear, mobility, intention, speed, load, terrain, direction, world units and shot framing. Do not impose a universal gait or infer health from movement. Plan root trajectory, support intervals, foot placement, pelvis/torso motion, gaze, arm swing, clothing and audio events. Distinguish physical world time from camera and editorial time.
## Walking and running
Walking: author initial contact, loading, mid-stance, terminal stance, toe-off, swing and next contact; typical walking has double support, but adapt to individual movement. Running: coordinate propulsion, possible aerial phase, landing compression and recovery; not all running styles have flight. Distinguish step length from stride length (same-foot cycle). At steady symmetric gait speed v=stepLength*stepsPerSecond=strideLength*cyclesPerSecond. For varying speed integrate root velocity over time and schedule contact targets accordingly; do not multiply a fixed loop by unrelated translation. During stance lock active sole contact in world coordinates, allowing heel-to-toe pivot and deliberate slip. During swing use continuous lift and clearance trajectory with appropriate endpoint velocity. Solve IK with S23 limits and pose corrections, report unreachable contacts. Coordinate pelvis height and rotation, knee flexion, ankle roll, arm counter-swing and head stabilization without fixed amplitudes.
## Transitions and terrain
Start from weight transfer, first step and acceleration; stop with deceleration and final support. Turn via planned foot placement and root orientation; avoid spinning planted feet unless pivot is intended. For slopes use terrain height and local tangent/normal, adapt foot angle and pelvis height; stairs use discrete tread anchors and toe clearance, avoid interpolating through risers. Uneven terrain requires explicit obstacle and support geometry. Use S29 for the shared mass and support model, S26 for sole contact geometry and S10 for ballistic assumptions. Carrying loads changes combined center of mass, arm availability, posture and stride; preserve hand/prop contact. Individualize gait without stereotypes. Jump: prepare, propel, flight and land; ballistic center-of-mass approximation during unsupported flight (root follows only if its offset from center of mass is accounted for) x=x0+vx*t, y=y0+vy*t-0.5*g*t*t in upward-positive coordinates, with landing determined by terrain/contact and body pose. Do not claim biomechanical simulation accuracy.
## Deterministic implementation
Use explicit contact events and half-open frame intervals, world anchors and pure frame evaluation. Root and limb trajectories share canonical clock. For looping steady gait preserve pose and velocity across seam in root-relative coordinates and correct world displacement. For transitions use authored steps or phase-continuous blending with contact constraints, never reset modulo phase at a cut. Keep view-specific 2D contours and occlusion coherent. Secondary motion and Foley follow actual acceleration and contact.
## Verification
Measure active contact drift in world units, foot penetration/clearance, root displacement versus step schedule, reach residual, limb lengths, unintended velocity discontinuities and deterministic random-access output. Set scale/style-dependent tolerances before test. Inspect consecutive frames around heel/toe changes, turns, stair edges and landings; review actual normal-speed audiovisual footage and muted silhouette. Align Foley onset to actual contact. Do not infer artistic PASS from metrics or pose sheets. Repair causal timing, anchors or geometry and retest joins.
## Original benchmark
Two distinct adults traverse a cafe sidewalk, accelerate, stop, turn, climb stairs and carry a bag; include a puddle avoidance step and a moving camera. Compare translated loop baseline against contact-aware authored/hybrid gait at identical route and timing. Measure drift, clearance, naturalness, render time and cost. NOT_RUN.
## Research
SKILL2D S08 and WORLD-EXPLAINED .agents/skills/professional-animation-director/references/playbook.md at cfeebda5601caa1227567012e7bfa55c6d535e55 inspected. Independently extend contact scheduling, gait phase and terrain adaptation. External independent locomotion skill and biomechanics reference comparison, license verification where applicable, and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Schedule stance intervals against world travel, lock the planted sole in world coordinates, and allow heel-to-toe roll only when the action supports it. Test starts, stops, turns, and the cut seam separately; a visually plausible loop can still slide under changing root speed.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S20 anatomy, S11 terrain, S29 load and S26 sole geometry.
- Proposed writes: root trajectory, support intervals and foot contact events.
- Coordinate with: S08/S23/S17/S39.
- Invariant: One canonical contact schedule governs foot lock, splash and Foley; no phase reset at cuts.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Bind gait to individual proportions, footwear, terrain and mobility; test foot locking, weight transfer, acceleration and transitions. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

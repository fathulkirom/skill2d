---
name: professional-urban-environment-artist
description: Design and animate coherent cinematic urban environments, streets, neighborhoods, infrastructure and daily activity in original full-code 2D.
---
# S33 Professional Urban Environment Artist — draft 0.1
Extend S07, S10–S13, S24, S31 and S32. Existing Remotion/FFmpeg and original SVG/Canvas/TypeScript. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Urban geography and narrative
Define location, era, climate, topography, land use, density, economic context and story purpose. Research actual local street conventions, architecture, signage, transport and language when depicting a real place; distinguish fictional composite from verified geography. Indonesian streets may include motorcycles, warung, drainage channels, mixed-use frontage and overhead utilities where appropriate; never impose these universally. Design a shared 2D neighborhood plan with street graph, intersections, building footprints, entrances, pedestrian paths, landmarks and elevation changes.
## Street construction
Calibrate road widths, lanes, curbs, sidewalks, crossings, alleys, parking, drainage, poles, trees and street furniture against human and vehicle dimensions. Keep road surfaces, markings and building thresholds coherent. Use planar projection or authored view-specific geometry with consistent vanishing directions; map markings and textures in surface coordinates. Separate near occluders, street activity, facades and distant skyline; combine perspective, parallax, occlusion, atmospheric perspective, lighting and optional DOF. Avoid uniform building repetition, disconnected roads and floating infrastructure.
## Traffic and pedestrian choreography
S33 is the route-topology reference; S34 supplies terrain constraints, S36 supplies vehicle dynamics and S41 tracks persistent state. Represent routes as connected paths with arc-length parameterization where useful; distance s(t)=s0+integral(v(t)dt), evaluate position along route, orient to tangent with zero-speed guard. Preserve vehicle wheel contact, turning geometry and acceleration; follow local traffic direction and signal rules. Share route IDs, directed segments, junction occupancy and elevation with S36; route changes must preserve reachable connections or explicitly record an offscreen transition. Schedule intersection occupancy and yielding, avoid unintended overlap and teleportation. Pedestrians use motivated destinations, crossing opportunities, contact-aware gait and personal space; independent timing rather than synchronized loops. Use authored events or deterministic simulation appropriate to shot. Do not require crowds or moving traffic in quiet scenes.
## Urban life and environment
Place businesses, signage, parked vehicles, deliveries, street vendors and everyday objects according to function and story; avoid stereotypes and random clutter. Coordinate daylight, street lamps, shop windows, rain, runoff, puddles, reflections, vegetation and weather state. Use stable seeded variations and surface-local procedural materials. Sound perspective includes traffic distance, occlusion, footsteps, shop ambience and weather; avoid generic constant city noise.
## Camera and continuity
Maintain location IDs, route graph, landmark positions, time, traffic state, weather and object ownership. Track camera and character paths independently. Reproject or redraw perspective-sensitive surfaces for tracking, turns and reverse coverage; ensure overscan and continuous ground anchors. Preserve road connectivity and travel direction across cuts unless deliberately changed. No fixed forward-only camera or scrolling speed.
## Verification
Render establishing, pedestrian tracking, intersection and reverse shots as relevant. Check scale, route connectivity, ground contact, vehicle/pedestrian clearance, perspective, landmark consistency, lighting and material attachment. Review actual normal-speed audiovisual footage and consecutive frames at turns, crossings and occlusions. Measure unintended overlap, contact drift, trajectory discontinuities and deterministic seeking using declared tolerances. No artistic PASS from metrics or stills alone; unavailable checks NOT_RUN.
## Original benchmark
Create an original Indonesian-inspired mixed-use neighborhood with alley, cafe, sidewalk, intersection, motorcycles, pedestrians and drainage. Show a character walking from shop to crossing in dry morning and rainy evening with tracking and reverse shots. Compare generic scrolling street against coherent plan and event-aware choreography with matched timing. Assess spatial comprehension, local plausibility, naturalness, continuity, render time and cost. NOT_RUN.
## Research
SKILL2D S31 and Hostlife22/art-motion references/11-long-scroll-films.md blob 79e837863d980fb3105e146c913959c5fffbb0ad inspected. Independently adapt connected world segments, ground anchors and event-relative timing. Reject copied engine, generated sprites, fixed ground coordinates, mandatory forward-only camera and fixed music tempo. Independent urban illustration skill comparison, location-specific research, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Connect streets, sidewalks, alleys, crossings, drainage, and vehicle routes as one navigable local plan. Check traffic and pedestrian clearance at the shot's real depth and view; include culturally specific detail only when grounded in the intended place.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S50 location brief, S31 footprints, S34 terrain and S41 chronology.
- Proposed writes: street graph, route anchors and occupancy events.
- Coordinate with: S24/S36/S38/S40/S17.
- Invariant: Traffic and pedestrians share route geometry and occupancy; camera cuts do not teleport entities.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Asset2D V2 interoperability
Follow [Asset2D contract](../../integration/ASSET2D_V2.md). Compose roads, sidewalks, buildings, signs, utilities and traffic assets with consistent scale and continuity. Record exact dependencies, source, states and actual visual evidence; integrated benchmark NOT_RUN.

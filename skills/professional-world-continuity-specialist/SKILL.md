---
name: professional-world-continuity-specialist
description: Preserve geographic, temporal, physical, character, object and audiovisual continuity across full-code 2D cinematic sequences and episodes.
---
# S41 Professional World Continuity Specialist — draft 0.1
Extend S03, S09, S11, S13–S14, S18–S19, S30–S40. Existing Remotion/FFmpeg and original code-drawn 2D. No new engine, mandatory asset bank, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Canon and authority
Read approved script, chronology, world design, previous and next sequences and owner locks. Use I02 authority statuses LOCKED, APPROVED, PROPOSED and UNKNOWN; AVAILABLE describes evidence availability only, not approval. Distinguish world branch, location scope and effective narrative interval for each state record. Separate objective world, memory, imagination, metaphor and alternate timelines with explicit branch IDs. Do not silently overwrite canon or infer unknown state as fact. Continuity does not require identical composition, color grade or pose across different viewpoints.
## Persistent world records
S41 coordinates chronology and cross-location continuity under I02/I06; it does not redefine specialist geometry or physics. Reference S31/S32 building plans, S33 route topology, S34 terrain, S35 plant instances and S38 weather forcing at their effective revisions. Resolve stale or conflicting records at their source.
Use stable IDs for locations, characters, props, vehicles, terrain, light sources and environmental systems. Record canonical dimensions, coordinate system, geography, floor plans, entrances, landmarks and relationships. Separate intrinsic identity from mutable state and shot-local presentation. Track location, orientation, velocity, ownership, clothing, damage, liquid volume, wetness, weather, illumination, ongoing actions and knowledge where narratively relevant. Records may be simple typed data or existing project structures; do not require a new runtime or centralized asset bank.
## Time and causal transitions
Define world chronology separately from presentation frames and audio samples. Use explicit mappings for cuts, ellipses, flashbacks, parallel action, slow motion and time lapse. For deterministic state transitions S_next=F(S_previous,event,delta_t), document preconditions, effects, stable event IDs and ordering of simultaneous events. Reject duplicate application and impossible ownership conflicts. Record intentional offscreen changes and uncertainty; no requirement to show every intermediate action. Use half-open intervals and absolute frame/sample conversion where relevant. Preserve position and appropriate velocity across continuous joins; intentional discontinuities require narrative justification.
## Spatial and editorial seams
Check route feasibility, scale, support, occlusion, entrances/exits, screen direction, eyelines, action phase and camera axis. Compare world coordinates before screen coordinates; reverse angles legitimately change screen placement. Use shared landmarks and view-specific redraw, not pixel identity. Match handoffs, prop grip, door states, clothing, shadows, reflections, weather and audio perspective. Match cut-on-action by physical action phase, not merely similar silhouettes. Distinguish justified axis crossings from accidental disorientation.
## Implementation and repair
Maintain scene state-in/state-out and event ledger, with provenance and version for locked records. Resolve conflicting edits at their source. Use deterministic random-access evaluation and dependency-aware invalidation; re-render affected shots and joins only when authorized. Preserve approved audio and designs. Compare normalized quantities using declared scale-aware tolerances; exact IDs and discrete states require exact matching unless a documented transition applies. No universal pixel threshold. Never force continuity at expense of intentional storytelling.
## Verification
Review actual normal-speed audiovisual sequence, silent playback and consecutive frames around seams. Compare state records with visible evidence; check geography, chronology, character identity, object permanence, contact, ownership, motion, light, weather and sound. Include clean controls and deliberately seeded defects in benchmark. Log scene/shot/frame, expected state, observed state, evidence, severity, cause, repair and regression result. Separate PASS, FAIL, NOT_RUN and N/A; source consistency alone is not artistic acceptance. No fixed revision count.
## Original benchmark
An adult leaves home carrying a bag, travels along a street in increasing rain, enters a cafe, places the bag and drinks from a glass, then returns home after an editorial time jump. Include reverse coverage and a clearly marked flashback. Seed wrong bag ownership, misplaced door, unexplained dry clothing, changed liquid level and a false-positive intentional angle change. Compare independent shot construction with state-aware continuity at matched duration. Measure detected defects, false positives, repair scope, audience comprehension, render time and cost. NOT_RUN.
## Research
SKILL2D S40 and WORLD-EXPLAINED cfeebda5601caa1227567012e7bfa55c6d535e55 .agents/skills/professional-film-director/references/playbook.md inspected. Independently adapt sequence state, blocking, seam mapping and motivated editorial discontinuities. Reject episode-specific mandates and retired engine assumptions. Independent external continuity skill comparison, license verification and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

At every cut compare the last and next world state for identity, location, ownership, support, weather, lighting, knowledge, and audio perspective. Permit presentation to change freely where canon allows, but record and justify any physical discontinuity or intentional time jump.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: all canonical records, S14 time mapping and owner locks.
- Proposed writes: continuity ledger, causal transitions and discrepancy proposals.
- Coordinate with: S03/S09/S18/S19/S30–S40.
- Invariant: Map AVAILABLE to evidence availability, not approval; use I02 status vocabulary for authorization. Presentation never silently overwrites world state.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

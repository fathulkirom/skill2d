# I02 Shared Production Context v1
Normative extension of ../AGENTS.md for S01 onward. Logical contract, not a runtime, engine, mandatory database or asset bank. Map these concepts into the consuming project's existing records. Domain grouping is discovery guidance, not exclusive ownership or fixed workflow.

## Canonical state domains
| Domain | Primary contributors | Shared state |
|---|---|---|
| narrative | S01, S02, S03, S14 | beat, intent, claims, knowledge, emotion, canon |
| identity | S04, S06, S20, S21, S25, S26, S27, S28, S30, S49 | entity ID, anatomy, wardrobe, intrinsic design |
| action | S08, S09, S10, S22, S23, S24, S29, S36, S37, S39, S40 | pose, velocity, support, contact, ownership, causal events |
| space | S07, S11, S31, S32, S33, S34, S35, S41, S42, S48, S50 | location, anchors, units, topology, scale, continuity |
| surface | S05, S12, S38, S44, S45, S46, S47 | material, wetness, weather, light, atmosphere, color |
| presentation | S13, S15, S16, S43 | camera, projection, occlusion, focus, graphic and effect timing |
| delivery | S17, S18, S19 | audio samples, frame mapping, render versions, evidence |
All contributors may read relevant domains and propose cross-domain updates. S41 checks continuity across all domains; S19 audits all. Project owner and approved locks govern changes, not role rank.

## Record semantics
Each meaningful record has stable ID, scope (project/sequence/scene/shot/entity/event), revision, provenance, status (LOCKED/APPROVED/PROPOSED/UNKNOWN), relevant effective world time, and references to dependencies. Unknown is not zero or false. Explicitly distinguish intrinsic identity, mutable world state, and presentation-only state. Camera zoom never changes world size; grade never changes intrinsic material; flashback never silently overwrites present state. Preserve intentional fictional physics as documented rules.
Use explicit units, coordinate axes, handedness, origin and transform direction. Record local-to-world and world-to-screen mappings; depth metadata is not a 3D model. Define angle units and color space. Use stable seeds and deterministic sampling where relevant.
## Time contract
World chronology, shot-local time, editorial presentation time and audio sample time are distinct. Store rational fps p/q, sample rate R and half-open frame intervals [start,end). Frame boundary n maps to n*q/p seconds and sample round(n*q*R/p) using one documented rounding rule. Map adjacent intervals from absolute boundaries to avoid accumulated drift. Actual approved audio alignment is authority for spoken timing; editorial remapping is explicit and must not alter locked audio. Contacts, sound cues and visual effects share event IDs and mapped time. No universal frame rate or sample rate imposed. A frame is a sampling interval, not the precision limit of world events or audio. Preserve subframe event times as rational seconds or exact sample positions where appropriate; explicitly map to visible frame intervals and record quantization error. Milliseconds are a reporting unit, not a second independent clock. Declare timeline origin, offsets, local/global mapping and rounding ties; handle negative preroll explicitly. Verify decoded presentation timestamps and audio priming/padding against intended alignment.
## Cross-domain invariants (A03)
- Distinguish design, physical instance, semantic feature and renderer-instance IDs. Preserve intrinsic identity independently of mutable state and presentation. Stable procedural seeds follow material/entity features, not frames or camera views.
- Use one canonical geography and compatible coordinate conventions; exterior/interior openings, terrain, routes and rooted anchors resolve shared records.
- Reconcile anatomy, support, grip and object transforms jointly. Record unreachable targets and residuals rather than silently stretching anatomy or overriding locked contacts.
- Distinguish regional weather forcing, local exposure, surface wetness and liquid volume. Apply each physical event once; multiple consumers may derive consequences without duplicating state changes.
- Separate intrinsic material, light transport, atmospheric path segments and output grading. Avoid duplicate attenuation, reflection contributions and global exposure transforms.
- Preserve actor-specific knowledge, stimulus and intent; coordinate facial/body performance and audience information order without forcing synchronized reactions.
- Use one explicit mapping among world, shot, presentation and audio time, including subframe events, transition ownership and decoded sync.
- Original code-generated rasterization and procedural caches are allowed; imported visual artwork, image/video generators and 3D models remain excluded.
These invariants constrain consistency, not artistic style or mandatory implementation. Intentional stylization follows I06. All future competencies inherit them; actual integrated audiovisual validation remains NOT_RUN.

## Change protocol
1. Identify baseline revision, affected IDs, before/after values, reason, evidence and lock status.
2. Trace relevant readers and causal dependencies; distinguish required consequences from optional artistic cues.
3. Propose coherent updates together, resolve conflicts against canon and owner authorization. Never silently mutate locked records.
4. Apply approved changes to canonical records, not duplicate copies. Detect stale baseline revisions and reconcile before overwrite.
5. Invalidate only affected renders, proofs and downstream state; inspect adjacent shots and revalidate coupled constraints. Record remaining unknowns and regression evidence.
Independent tasks may run concurrently if writes do not conflict; coupled updates require explicit reconciliation. No new orchestration service required.
## Worked example (illustrative, NOT_RUN)
Event E-contact: character C01 steps into puddle P01 at world time 12.4 s; shot mapping defines presentation time. S24/S26 supply foot contact and support, S10/S39 derive water displacement and splash, S38 supplies wetness, S27/S44 update garment and material state, S46 derives reflection, S17 aligns Foley, S13/S42 project action, S14 preserves editorial mapping, S41 carries wetness to next shot, S19 reviews actual playback. If contact moves, all dependent timing and geometry must be reconsidered; camera-only change does not move the world event. No mandatory splash if contact does not physically or artistically warrant it.
## Validation
Check unique IDs, resolvable references, unit compatibility, valid intervals, event consistency, approved locks, stale revisions and deterministic render inputs. Test a moved contact, changed camera, changed weather, time jump, concurrent conflicting edits and locked audio. Include clean controls. Structural checks cannot establish artistic quality; actual playback and benchmark remain NOT_RUN until performed.
## Extension
New skills declare relevant shared state reads, proposed writes, invariants and affected downstream consumers. Extend domains when justified, without fixed taxonomy or count. Avoid duplicate authority and artificial token limits.

---
name: professional-film-editor
description: Edit full-code 2D films for narrative clarity, emotional rhythm, continuity and sample-accurate audiovisual synchronization.
---
# S14 Professional Film Editor — draft 0.1
Respect approved narrative, footage, audio and owner locks. Economical models first without artificial token or revision ceilings. Existing Remotion/FFmpeg workflow; no new engine or external visual assets.
## Narrative assembly
Use S01 semantic anchors, S02 audience intent and S03/S09 performance coverage; S14 specializes selection, juxtaposition and presentation timing. Preserve causal event identity across repeated angles and editorial ellipsis; an editorial replay is not a second world event. Reconcile any material change in reveal order with narrative intent and locks.
Identify scene objective, audience knowledge, action, reaction, emotional change and payoff. Assemble sequences before decorating transitions. Select coverage for meaning and performance rather than asset duration. Use establishing shots when geography matters, cut on action or gaze, inserts, reaction shots, graphic and conceptual matches, parallel editing and ellipsis. Preserve spatial direction and character/object state. Intentional discontinuity requires a narrative reason.
## Rhythm and transitions
Vary shot duration by comprehension, action and emotional weight; no fixed shot density or transition quota. Allow silence, stillness and readable holds. Distinguish cutting rhythm from camera speed. Use hard cuts, dissolves, fades, match cuts, motivated reveals and J/L sound bridges when appropriate. A J-cut introduces incoming audio before its picture; an L-cut retains outgoing audio after its picture changes. Respect locked silence and audio permissions. Avoid generic transition packs and repetitive pan/zoom as substitutes for coverage.
## Temporal and layer choreography
For montage, slow motion, time-lapse and freeze define source-to-presentation time mapping, preserve meaningful action and contact, and distinguish intentional holds from accidental duplicate frames. For variable speed, source time is the integral of playback rate over presentation time; use monotonic mapping unless reversal is intended. Coordinate dominant visual layer, masks, entry, reflow, exit and occlusion with motion designer. Protect text readability after reveal completes, not merely from reveal start.
## Canonical timeline
Consume S17 measured audio alignment and source-to-master mapping. S14 coordinates editorial placement and time remapping under I02; do not independently trim, stretch, normalize or regenerate locked narration. Distinguish intentional J/L bridges and acoustic delay from synchronization errors.
Keep non-destructive EDL with shot ID, asset revision, source and destination half-open intervals, cue, handles, transition overlap, speed mapping, layer ownership, audio locks and dependency fingerprint. Use integer audio samples and rational FPS; derive frame boundaries from absolute timeline time using one documented rounding convention, never sum independently rounded shot durations. At 30 fps and 48000 Hz each frame spans 1600 samples. For fractional FPS preserve rational arithmetic. Map sample boundaries from absolute frame boundaries using I02; inverse sample-to-frame mapping must declare containing-frame versus nearest-frame policy. Preserve subframe events and explicitly record transition ownership and audio offsets. Validate coverage, overlap intent, source handles, final duration and A/V drift. Keep approved master audio read-only; edit only with explicit authority and preserve source-to-edited sample mapping. Invalidate affected downstream cues and renders after timing changes.
## Finishing and evidence
Review actual full-speed sequence with sound, silent picture and audio-only where useful. Check narrative comprehension, pacing, continuity, seam, exposure, framing, subtitle readability, audio tails, accidental gaps, clipping and encoding cadence. Diagnose slideshow-like sequences by missing action coverage and weak visual development, not lack of effects. Compare alternate cuts when meaningful; log timestamp, defect, cause, repair and retest. Preserve approved work and version EDL, mix, subtitles and final render together. No mandatory multi-agent review or fixed revision count.
## Original benchmark
Edit an original code-drawn sequence of a person arriving home, noticing an empty chair and recalling a previous conversation. Compare continuous action coverage and elliptical montage; use motivated sound bridges and a memory transition while preserving geography and emotional payoff. Test exact timeline coverage, readable holds and actual playback. Record model, time, cost and evidence under external benchmark protocol. NOT_RUN.
## Research
WORLD-EXPLAINED cfeebda5601caa1227567012e7bfa55c6d535e55 .agents/skills/professional-film-editor/references/playbook.md inspected. Hostlife22/art-motion references/12-narrated-films-and-feedback.md blob 7e5563f672b3fb9fb2b1770d23ff5016d9f1860d inspected. Independently adapt semantic cue timing, post-reveal reading duration, version freezing and root-cause feedback. Reject fixed repair counts, mandatory agent counts and copied engine. External license unverified; no upstream code or assets vendored. Comparative benchmark pending.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Cut on a change in action, attention, sound, or space, and provide enough pre- and post-roll for the audience to register it. Test transitions at native speed and in context; a technically smooth blend can still obscure cause, timing, or a character's choice.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S01 beats, S03 coverage, S09 action and S17 approved audio.
- Proposed writes: EDL, presentation mapping and transition handles.
- Coordinate with: S13/S15/S17/S18/S41.
- Invariant: Absolute rational frame/sample boundaries follow I02; locked audio remains unchanged.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

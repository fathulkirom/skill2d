---
name: professional-sound-designer
description: Design cinematic narration, Foley, ambience, music, spatial sound and measured audiovisual mixes for full-code 2D films.
---
# S17 Professional Sound Designer — draft 0.1
Respect owner audio locks, permissions, budget and rights. Economical models first without artificial token or revision ceilings. Existing Remotion/FFmpeg; no paid API, TTS regeneration, provider fallback or model switch without authorization.
## Narrative and acoustic direction
Define listening perspective, emotional arc, acoustic space, foreground/background hierarchy, meaningful silence and motifs. Build room tone, environmental ambience, action-specific Foley, designed effects and music as independent stems. Match distance, occlusion, reverberation and perspective to scene; use stereo placement judiciously and verify mono compatibility. Do not add a sound to every movement or cut. Use silence deliberately.
## Narration and timing
Preserve approved source byte-identical with hash, sample rate and measured duration. Distinguish estimated cues from measured alignment. If authorized, edit non-destructively at safe phrase boundaries without truncating phonemes, reordering meaning or changing voice/pitch. Preserve natural breaths and pauses. Record source-to-edited half-open sample intervals and invalidate dependent cues. Derive cue time from the canonical event and its presentation mapping; verify against actual rendered contact. Preserve subframe event timing where available, rather than snapping all sound to video frame boundaries. Record intentional acoustic delay separately. For an asset with measured onset offset o samples, place its start at target sample minus o, handling pre-roll and boundaries explicitly. Verify decoded delivery sync rather than assume a fixed codec delay.
## Foley and soundscape
Match footsteps to surface, footwear, gait and weight; fabric to motion; doors, cups, vehicles and water to material and action. Use original recordings, licensed audio or deterministic code synthesis when suitable. For synthetic effects combine shaped noise, oscillators, envelopes, resonances and filtered transients; seed randomness, prevent aliasing and clipping. Avoid repetitive identical samples. Preserve sound tails and acoustic continuity across cuts; respect locked digital silence.
## Music and mix
Choose music by narrative purpose, mood, instrumentation and rights. Use beat/bar analysis when useful, verify by listening and align motivated cues without forcing every cut to music. Use crossfades appropriate to correlation; equal-power gains cos(pi*u/2), sin(pi*u/2) suit approximately uncorrelated signals, while correlated material may require linear fades or phase-aware editing. Keep narration intelligible through arrangement, gain staging, EQ and adaptive ducking; avoid pumping and excessive compression. Measure integrated loudness, loudness range, true peak and clipping on final encoded output. Set targets from actual delivery contract; -14 LUFS and -1 dBTP are possible preview targets, not universal requirements. Keep stems and final mix separate.
## Rights and evidence
Record asset origin, author, license, attribution, commercial permissions, voice rights, version and hash. Do not assume free download means commercial rights. Keep restricted assets out of public Git. Cue sheet includes event, sample time, source offset, gain, pan, fades, stem, rights and lock. Review actual playback with audio, headphones/mobile and mono when available; inspect waveform, transients, spectral masking, silence and decoded sync. If listening unavailable, label perceptual QA NOT_RUN; metrics alone do not prove naturalness. Diagnose root cause, repair and retest; no fixed review counts.
## Original benchmark
Code-drawn cafe scene: footsteps approach, door opens, rain becomes muffled, chair moves, cup contacts table, conversation pauses. Compare generic effects against material-specific Foley and spatial ambience with restrained music. Test contact sync, intelligibility, silence, loudness and actual listening. Record model, time, cost and rights. NOT_RUN.
## Research
WORLD-EXPLAINED cfeebda5601caa1227567012e7bfa55c6d535e55 .agents/skills/professional-sound-designer/references/playbook.md inspected. salomonMuriel/media-production-skills README blob 22e3b3483b35368f30fbeb5477c41629fc044ec3 and skills/sound-design/SKILL.md blob dd9d5102965782db3c6f36a340ef5483c7e3d9ce inspected. External skill is primarily non-video audio and delegates film sound to cinetic; direct cinetic inspection pending. Independently adapt transient alignment, stem mixing, splice comparison and encoded-output measurement. Reject fixed SFX gain/density, mandatory ducking amounts, paid judges and one-review limits. MIT claimed in README, license file not verified. No upstream code or assets vendored. Comparative benchmark pending.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S01 approved speech, S09 contact events, S14 timeline and S41 acoustic world state.
- Proposed writes: measured alignment, cue sheet, stems and mix proposals.
- Coordinate with: S08/S14/S16/S18/S19.
- Invariant: Preserve locked source audio and rights; measured sample onset and decoded sync govern sound placement.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

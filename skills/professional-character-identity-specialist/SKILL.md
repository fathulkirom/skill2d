---
name: professional-character-identity-specialist
description: Maintain recognizable original character identity across poses, views, aging, costume, performance and cinematic continuity in full-code 2D.
---
# S30 Professional Character Identity Specialist — draft 0.1
Integrate S06 and S20–S29 with art direction, cinematography and editing. Existing Remotion/FFmpeg and original SVG/Canvas/TypeScript. No new engine, 3D models, external visual assets or artificial token/revision ceilings. Economical models first.
## Identity contract
Assign stable character ID and versioned canonical design: individual stature, anatomical proportions, silhouette, facial landmarks, asymmetries, hairline, distinguishing features, wardrobe, habitual posture and movement vocabulary. Separate intrinsic design, mutable narrative state, pose/view geometry and scene lighting. Do not infer personality or social status from anatomy. Use original code model sheets and relative scale references. Respect approved designs and explicitly authorize material changes.
## State and continuity
Track scene/time, age stage, costume, grooming, wetness, dirt, damage, accessories, carried objects, emotional and physical state, and source of each change. Define state-in/state-out at shot boundaries; derive state from narrative chronology, not render order. Use stable IDs for garments and props; distinguish duplicates from shared ownership. Record deliberate discontinuity for flashbacks, dreams, stylization or time jumps. Never silently reset state at scene cuts.
## View and performance
Preserve physical proportions independently of projected size, perspective and foreshortening. Use view-specific landmark sets, compatible contour morphs and corrective redraws. Compare corresponding landmarks only in normalized comparable views and poses; do not use pixel similarity across lighting or camera changes as identity verdict. Maintain characteristic gait, gesture and speech behavior while adapting to context, fatigue, load and emotion. Avoid repeated mannerisms as a substitute for characterization.
## Aging and transformation
Create motivated age-stage variants with plausible changes to silhouette, posture, skin, hair and movement while retaining selected recognizable anchors. Do not use universal aging presets or stereotypes. Separate verified biological claims from artistic speculation. For transformations define retained and altered traits, transition timing and narrative cause; preserve recognition where intended, not where disguise is the story goal.
## Implementation and integration
Distinguish character instance ID, design revision, feature IDs and garment/prop instance IDs. A view, expression, lighting change or render resolution is not a new identity. Scene-local overrides must reference a canonical baseline and effective narrative interval; persistent changes propagate to later chronology, not merely the next rendered shot. Use a versioned character design record and scene-local state overrides; validate references and allowed fields. Reuse canonical geometry and parameters where suitable, not a mandatory universal rig. Keep pose, camera and lighting separate. Derive deterministic procedural details from stable character/feature IDs; never reseed by frame. Changes to approved identity require explicit approval and dependency-aware invalidation of affected shots; preserve unrelated approved output. No new runtime required.
## Verification
Render original neutral views, expressions, full-body poses, lighting and wardrobe variants, and relevant age stages. Compare multiple characters at calibrated scale, review actual normal-speed audiovisual sequences and reverse angles. Audit landmark drift, accidental redesign, swapped accessories, inconsistent voice/performance, clothing and hair continuity. Use blind recognition tests with matched distractors where feasible; record sample size and limitations, no biometric identity claims. Mark unavailable checks NOT_RUN. Repair root cause and recheck affected joins.
## Original benchmark
Three distinct adults appear across cafe, street and home, with changing lighting, clothing, camera and emotional state; include a motivated flashback or age variant. Compare independently redrawn shot designs against canonical identity plus state-aware variants at matched timing. Evaluate recognition, continuity, artistic flexibility, render time and cost. NOT_RUN.
## Research
SKILL2D S06 and WORLD-EXPLAINED .agents/skills/professional-art-director/references/playbook.md at cfeebda5601caa1227567012e7bfa55c6d535e55 inspected. Independently integrate model sheets, calibrated scale and state continuity; exclude episode-specific numerical assumptions and mandatory asset banks. Independent external character identity skill comparison, license verification where applicable and actual benchmark pending. No upstream code or assets vendored.

## A05 production refinement
Select construction and animation technique from the approved visual direction and shot needs. Support traditional hand-drawn, stylized cartoon, semi-realistic, anime, vector, cutout/rigged, frame-by-frame, cinematic and hybrid 2D approaches where relevant. Preserve the style-specific contour, deformation, timing, texture and cleanup rules; do not treat a single style, rig, anatomy simplification or rendering technique as universal.

Separate design identity from pose, lighting, wardrobe state, and camera projection in the canonical record. Compare persistent landmarks and color/material cues across expressions and reverse angles; a deliberate change must be authored as a state or design revision.

## Identity invariants across style changes
Record stable recognition cues separately from optional rendering cues: skull/jaw relationship, feature spacing, hairline/masses, habitual posture, costume structure, palette/value signature and distinctive asymmetry. Test recognition across view, scale, emotion, lighting, costume state and medium. Style adaptation may alter line, shading, proportions or texture, but must preserve the chosen identity invariants or deliberately document a redesign. Use shared canonical landmarks with view-specific offsets; do not force identical 2D coordinates onto every angle.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S04 approved design, S06/S20 landmarks, S41 chronology and S27/S28 mutable appearance.
- Proposed writes: versioned identity, permitted variants and continuity state proposals.
- Coordinate with: S21/S22/S24/S27/S28/S49/S19.
- Invariant: Separate intrinsic identity, mutable state and presentation; changes to locked identity require approval.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

## Research-driven refinement R02–R03
See [research and proof plan](../../research/asset2d/R02_R03_COMPARATIVE_ANATOMY_CHARACTER_DESIGN.md) and [Asset2D contract](../../integration/ASSET2D_V2.md). Create an identity record with silhouette, landmark ratios, asymmetry, palette, costume and movement signatures. Compare aligned views and action poses; preserve distinctive features rather than copying one front drawing. Scale sheet detail by shot role. Actual benchmark NOT_RUN.

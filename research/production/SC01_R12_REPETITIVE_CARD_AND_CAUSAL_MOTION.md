# SC01 R12 failure: repetitive cards and weak causal motion

**Status:** R12 failure is production-observed. The R13 repair is experimental until its integrated render is inspected. This note records a local EP003 case, not a universal visual style rule.

## Evidence

WORLD-EXPLAINED's 22-shot SC01 R12 candidate rendered from the production composition at 1920×1080, 30 fps, 145.400 s. MP4 SHA-256: `aaaae99c7c1c850f69a079539b3bafd4465fc48d89ccf78852d43a9ae0fd75d5`. FFmpeg decoded the whole file without errors. An actual-output contact sheet sampled a frame from every shot and QuickTime played the clip at normal speed. This is render/playback evidence, not an audio-hearing claim: runtime audio capture was unavailable to the auditor.

Observed defects:

1. Eighteen grid/explanation shots shared a dark vignetted background and near-identical upper-left title hierarchy. Despite changing nouns and diagrams, the repeated treatment read as a sequence of cards and reduced the sense of a changing place or causal process.
2. The clock labelled `08:00` put the short hand near four. Its red second hand travelled a full revolution inside the 9.53 s shot. The SVG technically parsed and rendered; its object geometry contradicted its own label.
3. The 22 s balance shot displayed a near-steady gauge with a small rapid wobble, but no visible sequence connecting load change, frequency response and generator response.
4. Both frequency curves were fully present from the first frame. The phase offset covered only 0.06 cycles, so the 100 ms comparison looked almost static.

## Root cause

The causal chain was shot direction → shared `base()`/`title()` pattern → static information layout → tests that asserted shot IDs, SVG validity and claim labels but not state progression or clock geometry → a false impression of readiness. No evidence points to a Remotion/SVG limitation. The integration lacked a state-transition review, while the artistic gate let structural checks stand in for perceptual evidence.

## Reusable decision method

For an explanatory beat, decide from narrative intent whether the primary subject is a person, object, environment, mechanism or abstract relation. Select a visual treatment for that subject; do not inherit a recurring title-card layout by convenience. Repetition is acceptable when it clarifies a deliberate comparison or creates a motif, but its function must be explicit.

For a long shot, identify which state or relationship changes over the narrated interval. If a causal claim is made, stage the smallest legible sequence that demonstrates it: baseline → initiating change → physical/system response → stabilized state or unresolved hold. If no state changes, use a deliberate held image, cut, detail progression or narration-supported pause; avoid decorative jitter. Do not force motion when stillness serves the proposition.

Protect semantics at several layers:

* Object geometry and labels must agree (e.g. a clock face marked 08:00 must point to eight and twelve).
* An editorial path or signal trace must be named as a teaching cue when it could be mistaken for physical contents or transport.
* Frame timing must preserve the actual word alignment and causal order.
* Distinct visual states need implementation evidence at different frames, then integrated playback evidence. Source assertions alone cannot show that the event reads.

## Implementation and verification contract

For code-generated scenes, test exact mathematical invariants that can be checked (clock angles, relative widths, finite values, shared time cursor position). Render at the delivery size. Inspect every shot in a contact sheet and inspect early/mid/late frames for long evolving beats. Play the integrated sequence at normal speed and check adjacent cuts and the whole visual rhythm. Record defects by timestamp, source cause, severity, repair and retest. Keep visual/artistic judgment separate from technical success.

## SC01 R13 intervention and evidence status

The episode source changes for R13 correct the 08:00 hand geometry, introduce a load-step / delayed supply response / balance state in the simplified grid model, and move one shared time cursor across each 50/60 Hz display. Focused SC01 technical tests compare states and protect those invariants. The source tests passed 30/30 at the point recorded; R13 integrated render and artistic/motion audit are **NOT_RUN** until actual output review. The repeated dark-card art direction remains an open defect and may require a shot-design change beyond these local fixes.

The locked VO source remains unchanged. The R12 mix is reused for R13 only after its manifest matches VO SHA-256 `5d8c344a25ecc3523ea0f7cced6ca950c567538c2283d6fc9864c08e6491e6d5`, scene end 145384 ms, and the locally generated, non-API, non-external R08 code bed. Objective R12 measures were −13.4 LUFS integrated, LRA 3.3 LU, true peak −1.1 dBFS. Perceptual audio assessment remains **NOT_RUN**; these numbers do not establish voice/music balance or naturalness. No new TTS was generated.

Asset2D's `asset2d.graphics.electric-grid-topology@1.0.0` is an L2 candidate and was not selected. Its symbolic static topology role and pending commercial rights/production evidence did not satisfy the scene's authored, evolving shot needs. No R12/R13 image is admitted as a master Asset2D asset.

## Research and links

* [Narrative-to-shot decision and coverage](NARRATIVE_TO_SHOT_DECISION_AND_COVERAGE.md) (Skill2D production research; includes source/access notes for Disney Animation, Toon Boom, StudioBinder, selected explainers, Remotion, MDN SVG/Canvas and FFmpeg).
* `fathulkirom/WORLD-EXPLAINED`, branch `production/ep003-windows-opencode`, `episodes/ep003/development/SC01_VISUAL_DEVELOPMENT.md` — exact project source path in the related checkout, render hash, contact sheet, finding and repair log.
* Walt Disney Animation Studios, [Visual Development](https://www.disneyanimation.com/process/visual-development/), [Layout](https://www.disneyanimation.com/process/layout/) and [Lighting](https://www.disneyanimation.com/process/lighting/), accessed 2026-12-21. These inform story-specific design, shot integration, focal hierarchy and tonal change; no artwork was copied.
* U.S. DOE, [Solar Integration: Inverters and Grid Services Basics](https://www.energy.gov/eere/solar/solar-integration-inverters-and-grid-services-basics), and NREL, [A Primer on Unintentional Islanding](https://www.nrel.gov/docs/fy14osti/62620.pdf), accessed 2026-12-21. These support the explanatory scope for grid-following PV and anti-islanding; neither certifies one universal system behavior.

## Transfer status

The R13 changes are not evidence of universal competence. Transfer tests to an unrelated narrative, a different physical system and another visual grammar remain **NOT_RUN**. Do not promote this case as production-tested beyond the named SC01 facts until those tests and review pass.

## SC01 R15/R16 quantitative meter mismatch and repair

### Production-observed defect

The integrated R15 render displayed a battery percentage that had fallen to 92% while all eight visual cells still looked full. The percentage and `ENERGI TERSIMPAN` descriptor also sat over the bar region. This was an actual-output defect at the battery beat, not a code-only hypothesis. The source used a continuous normalized value but encoded each cell with an all-or-nothing threshold, so the numbers and bars could diverge between thresholds; label placement had no reserved safe zone.

### Reusable principle and decision rule

When a visual presents both a numeric quantity and a geometric encoding of that same quantity, derive both from the same canonical state at the same presentation time. For a segmented meter with `N` equal cells, compute `cellFill[i] = clamp(normalizedValue * N - i, 0, 1)` and derive the displayed percentage from that same value. Give numeric and descriptive labels their own safe region outside the encoding; test text bounds against the live graphic, not only against a nominal layout. If the underlying quantity is illustrative, label its scope and do not imply a universal runtime or measurement. This is a decision method for matched encodings, not a requirement to use bars or percentages.

### Applied implementation and evidence

WORLD-EXPLAINED `core/ep003/scenes/sc01/grid-coverage.mjs` now derives percentage and fractional bar cells from one `level`; charge labels moved above/below the meter. The regression in `grid-coverage.test.mjs` checks a fractional state, sum of cell fills, label positions, and high/low endpoints. Focused SC01 producer/story checks pass **27/27**. R16 MP4 (`bb0d6aeb1e56738f06f312c36bb91c686d77cf1268a141147d3cc557519a58dd`) was rendered through the actual composition. Sampled R16 frames show 99%/near-full at 32 s and 83%/six full plus a partial seventh cell at 34 s, with separate labels. Full decode passed. Battery-specific visual consistency is **PASS for sampled R16 evidence**.

### Propagation and scope

The knowledge is shared through I02 presentation context and an I04 `presentation.quantitative-encoding` dependency hint; discovery terms point to S01, S13, S14, S15 and S19. This gives claim, framing, editorial-state and auditor competencies a discoverable relationship without duplicating the algorithm into every skill or creating a runtime engine. Asset2D remains unchanged: this scene's battery illustration is project-specific and has no qualifying master asset. Actual Skill2D semantic-retrieval efficacy, cross-skill collaboration, transfer to a dial/waveform/scale or another project, and generalization to non-linear/nonuniform encodings remain **NOT_RUN**. Do not promote the local fix to universal production-tested status until those transfer cases are implemented and independently evidenced.

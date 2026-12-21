---
name: professional-remotion-developer
description: Implement cinematic full-code 2D films with Remotion, React, TypeScript, SVG, Canvas and FFmpeg, preserving deterministic timing and artistic intent.
---
# S18 Professional Remotion Developer — draft 0.1
Use economical models first without artificial token or revision ceilings. Preserve approved work and user edits. No new engine, generated visual assets, 3D models, paid API or automatic model switch. Check installed versions, official documentation and license before rendering; do not silently upgrade dependencies.
## Architecture
Use existing project conventions. Separate scene data, character and environment components, motion functions, camera transforms, effect passes and audio cues when useful. Keep canonical timeline with explicit global/local frame mapping and rational FPS. Derive motion from useCurrentFrame and useVideoConfig; account for Sequence-relative frames. Use deterministic seeded randomness and pure frame evaluation; no wall clock, CSS transitions or mutable previous-frame state for rendered animation. For simulation use fixed steps and reproducible snapshots. Validate props, ranges, IDs and finite transforms.
## Implementation
Choose SVG for editable vector contours and masks, Canvas for dense procedural drawing where justified. Preserve semantic layers, world anchors, occlusion and camera projection. Use unique filter/clip IDs and explicit coordinate systems. Await required fonts and assets through version-supported rendering APIs, release waits on errors and avoid network dependencies during render. Verify text shaping and actual glyph bounds. Keep motion curves continuous across intended joins, avoid nested easing and integer rounding of transforms. Preserve audio source and cue mapping.
## Rendering and optimization
S18 is the canonical implementation and performance reference. Measure representative cold/warm runs, peak memory, frame-time distribution, throughput and failures on the actual target hardware; distinguish browser workers, encoding and I/O bottlenecks. Choose concurrency empirically, not from a universal worker count. Cache keys must include effective dependency revisions, renderer/browser versions, resolution, color/alpha settings and relevant time ranges; include temporal history and transition handles when applicable. Publish cache entries only after successful validation, and compare optimized against baseline decoded frames and audio with declared tolerances plus normal-speed review. Never claim speedup without matched measurements.
Inspect actual Studio preview when available; render representative frames and continuous proof clips within authorization. Use explicit composition ID, props, output path and installed-version CLI options. Prefer supported bundled browser. Profile representative complex shots before changing concurrency; measure RAM, render time and visual fidelity. Cache invariant assets or validated segments using fingerprints including source, props, timing, dependencies, fonts, assets and render settings. Invalidate affected ranges and transition handles when inputs change. Do not sacrifice visible quality merely to reduce token or render costs.
## Delivery and QA
Use I02/S14 canonical time mapping and S17 mix/cue evidence. S18 verifies decoded delivery timestamps, resampling, channel layout and actual stream offsets; distinguish source alignment errors from render placement and codec delay. Avoid compensating twice for measured priming or padding.
Run type checks, unit tests for timing/projection and deterministic random-access tests. Compare repeated frame renders within documented tolerances. Inspect normal-speed audiovisual proof and consecutive frames around seams. Use FFprobe frame/packet timestamps and decoded frame/sample evidence to verify cadence, dimensions, audio sample rate, duration and stream metadata; do not equate container duration or nominal frame rate with decoded sync. Account for codec priming, padding and stream start offsets; inspect actual encoded output for color shifts, artifacts, clipping and sync. Concatenate only compatible streams with validated boundaries; otherwise use controlled re-encoding. Record commands, versions, hashes, logs and evidence. Mark unavailable tests NOT_RUN. Never claim visual acceptance from successful compilation alone.
## Original benchmark
Implement a code-drawn cafe street with articulated human, bicycle, rain, coherent camera tracking, occlusion, typography and sample-aligned Foley. Render short proof and compare random-access frames, continuity and resource usage. Compare baseline and optimized implementations without changing artistic intent. NOT_RUN.
## Research
Official remotion-dev/skills version 4.0.550: skills/remotion-best-practices/SKILL.md blob a2cc76c821effcb1e2d92e595eb6ded191502b27 and skills/remotion-render/SKILL.md blob ae9df7f834a62cc867335cd333d07f7affa5c964 inspected. Independently adapt version-aware documentation routing, explicit composition selection, bundled browser, preview and render authorization. Detailed markup and multimedia references, license verification and comparative benchmark pending. No upstream code or assets vendored.

## A01–A12 anatomy handoff
[Canonical anatomy and surface integration protocol](../professional-human-anatomy-artist/ANATOMY_A01_A12.md). Render the same scoped sequence at pinned revisions and keep decoded proof distinct from artistic acceptance.

## Integrated context contract (I03)
Follow [root authority](../../AGENTS.md) and [shared production context](../../integration/SHARED_PRODUCTION_CONTEXT.md). Use existing canonical records.
- Reads: S03/S09 shot plans, S11/S42 projection, S14 EDL and S17 audio.
- Proposed writes: deterministic code, render fingerprints and technical evidence.
- Coordinate with: S05/S13/S16/S19.
- Invariant: Implementation cannot silently alter approved intent; use I02 absolute time mapping and invalidate dependent cache.
- On change: trace affected consumers, reconcile locks and baseline revisions, invalidate affected proofs, and retest relevant joins. Actual integrated benchmark NOT_RUN.

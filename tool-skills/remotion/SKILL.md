---
name: tool-remotion
description: Apply Remotion as the deterministic React-based composition and rendering foundation for code-authored 2D film.
---
# Remotion tool skill

## Role and version discipline
Remotion owns composition registration, frame-driven React rendering, media placement and local rendering. The film skills own story, staging, animation and quality decisions. Inspect the installed `remotion`, `@remotion/cli`, React and React DOM versions together before using APIs; pin a compatible set and consult the documentation for that exact major/minor. Confirm license eligibility before a production deployment. Do not silently run `remotion upgrade`.

## Core API practice
Use `registerRoot` once from the entry point. Return registered `<Composition>` definitions with stable IDs, dimensions, rational FPS and duration. In a rendered component, derive state from `useCurrentFrame()` and `useVideoConfig()`; `Sequence` maps local time to global time and should be checked at both boundaries. Keep render components pure and make seeded variation a function of stable IDs and frame, not process history. Derive metadata from explicit props with `calculateMetadata` only when output properties genuinely vary.

## Advanced and expert rendering
Choose `AbsoluteFill` for shot-sized layers, explicit transform origins for camera moves, and unique SVG IDs for reusable filters or masks. Precompute an interacting simulation with a fixed time step and expose immutable frame-indexed state for random-access rendering. For truly asynchronous assets, use version-supported `delayRender`/`continueRender`, install the handle before work begins, and release it on both success and failure; avoid asynchronous module initialization. Bundle and render the smallest failing composition when root readiness hangs, then add one capability at a time while capturing browser console, page errors, requests and readiness signals. Do not treat timeout increases as root-cause fixes.

For character work, choose the 2D representation after static design approval. SVG path layers suit compact authored vector shapes, pivots suit cutout parts with stable overlap, Canvas can batch many deterministic marks, and frame-indexed drawing/path variants suit redraws where a rig or interpolation damages contour, anatomy, line quality or acting. Preserve named identity landmarks across view-specific redraws. Do not make geometry, rigging, path interpolation, or a style preset the design authority. Test front/three-quarter/profile, silhouette, extreme pose, contact and face before applying a technique to production shots.

## Cross-tool and resource decisions
Use Remotion for composition, React/SVG/Canvas for authored drawing, and FFmpeg for muxing, delivery validation or post-render audio operations. Use the bundled browser where supported. Benchmark cold and warm startup, render duration, peak RSS and output fidelity on the target machine. Concurrency is measured, not guessed. Keep optional libraries out of the baseline import graph and report an explicit unavailable path.

## Failure and recovery
For a root timeout, record Node/npm/platform, full dependency tree, exact CLI, entry point, composition IDs, stderr, browser console, network errors and asset/font load state. Compare static, animated, multiple-composition, local asset/audio and full-composition MREs at pinned versions. Preserve the first failing log; a later successful render proves recovery, not why it occurred. For missing media, verify `staticFile` paths and bundled public assets. Re-render only affected compositions after proving dependency scope.

## Benchmark and acceptance
This repository rendered the isolated static, animated, multiple-composition, SVG and audio MRE stages; full T01–T10 and six consecutive T01 recovery trials also rendered. The original readiness timeout remains intermittent/unresolved. Current visual acceptance remains below professional quality and must be judged separately. See `benchmarks/REMOTION_RECOVERY.md`, `benchmarks/A05_FINAL_ACCEPTANCE.md` and local files under `a05-production/out/`. Regression requires full decode and FFprobe dimensions/FPS/frame/audio checks plus actual playback review; source or typecheck alone is insufficient.

## Compatibility and reference
Host evidence is Node 22.23.2, Remotion 4.0.550, React/React DOM 19.3.1 on macOS arm64 M4. Exact project license eligibility is still an owner-level production question. Official references: [Remotion render](https://www.remotion.dev/docs/renderer), [useCurrentFrame](https://www.remotion.dev/docs/use-current-frame), [Sequences](https://www.remotion.dev/docs/sequence), [delayRender](https://www.remotion.dev/docs/delay-render) and [license FAQ](https://www.remotion.dev/docs/license/faq).

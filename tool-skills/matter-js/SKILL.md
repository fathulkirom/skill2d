---
name: tool-matter-js
description: Evaluate Matter.js for optional 2D rigid-body interaction while preserving deterministic frame seeking and an authored fallback.
---
# Matter.js tool skill

## Role and selection
Matter.js is an optional 2D rigid-body solver, not a character rig, hand solver, renderer, fluid system or cinematic director. Use it only when coupled rigid contacts are visually important and materially harder to author analytically. First state units, gravity, collision geometry, materials, fixed-step duration and visible tolerance. No solver is required for a simple directed cup path.

## Core and advanced API
Construct an `Engine`, `Bodies`/`Body` objects, composites and constraints, set gravity explicitly, and advance with a fixed `Engine.update(engine, deltaMs)` interval. Keep collision filters and restitution/friction tied to authored material intent. Solve or cache a deterministic trajectory outside the Remotion frame render; index immutable snapshots by frame. A seeded simulation plus fixed step is necessary but still test repeated/out-of-order seeks. Do not mutate a shared engine during React render or assume render order equals time order.

## Expert production pattern
Use simplified collision proxies only when the proxy-to-art geometry relationship is recorded. Translate solver coordinates to SVG anchors once, then derive cup/hand/table contact, shadow and Foley from shared event state. Validate contact residual against scale and visible pixel size, not arbitrary solver precision. Inspect solver drift across timestep refinements, release/settle behavior and initial penetrations. Leave hand ownership and expressive shape deformation to anatomy/gesture skills.

## Performance and recovery
Measure body/constraint count, solve iterations, precomputation time, trajectory memory and render time. For unstable output, inspect timestep, collision scale, initial overlaps, constraint stiffness and energy injection before raising iteration count. Cache only versioned inputs. If the package is absent, choose an authored deterministic path and mark the simulation branch unavailable; never block the Remotion/FFmpeg baseline.

## Actual benchmark and status
Matter.js 0.20.0 was used in a candidate-only T04 render against an authored baseline. One matched run measured 3.02 s / 741,064,704 B baseline and 3.07 s / 744,128,512 B candidate. The cup path changed slightly; finger wrap, hand-object coupling and perceived weight did not improve enough for adoption. **Decision: optional/rejected as default**, with no meaningful audiovisual gain established. This is a scene-specific result, not a claim that the library is generally inferior. See `benchmarks/TOOLS_ACTUAL_BENCHMARK.md` and the retained candidate source.

## License and references
Installed package is `matter-js` 0.20.0 with package license metadata MIT; recheck the exact package tarball on upgrade. Reference: [Matter.js documentation](https://brm.io/matter-js/docs/), [getting started](https://brm.io/matter-js/), and [source repository](https://github.com/liabru/matter-js).

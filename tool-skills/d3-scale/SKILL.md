---
name: tool-d3-scale
description: Use D3 scales and related data encodings for truthful, reproducible educational diagrams in Remotion.
---
# D3 scale tool skill

## Role and data contract
D3 scales map declared data domains to visual ranges; they do not decide which data matters, create an editorial narrative, measure text, resolve all collisions, or guarantee an accessible chart. Record source, units, dates, baseline, uncertainty and exact domain before drawing. Keep source data separate from pixel layout.

## API practice
Use `scaleLinear`, `scaleTime`, `scaleBand` or `scalePoint` when the mapping matches the data semantics. Set domain/range explicitly; choose `.clamp`, `.unknown`, `.nice`, `.ticks` and `.tickFormat` deliberately. Use `invert` only for invertible continuous scales. Avoid rounded coordinates until the final render if subpixel motion is intended. For deterministic frame-based rendering, compute scale outputs from immutable data and frame-derived state.

## Advanced and expert use
Pair scale output with D3 shape/axis modules only when they provide a reusable data mapping or geometry needed by the graphic. Keep labels and marks in one shared coordinate contract; test extrema, missing values, degenerate domains and transition endpoints. Do not silently change an axis domain mid-animation or encode a quantitative value as decorative motion. Use chart geometry and exact text bounds to plan collision-free layout, then inspect at intended playback scale.

## Cross-tool, performance and recovery
Render the data geometry in SVG/React under Remotion and use FFmpeg/FFprobe for delivery. Profile before importing the larger `d3` umbrella package; `d3-scale` is a focused optional dependency. If the module is unavailable, a declared simple scale can be authored locally. If labels overlap, change chart layout/line breaks rather than introducing another chart engine.

## Actual benchmark and status
`d3-scale` 4.0.3 `scalePoint` positioned T07 water-cycle nodes in a candidate render matched to authored coordinates. One run: 2.89 s / 740,474,880 B baseline; 2.91 s / 743,604,224 B candidate. Visual layout was equivalent, with no quality gain. **Decision: optional, not default**. The educational diagram itself still needs readability and semantic review. See `benchmarks/TOOLS_ACTUAL_BENCHMARK.md`.

## License and references
`d3-scale` 4.0.3 is ISC; audit its transitive packages for redistribution. References: [D3 scales](https://d3js.org/d3-scale), [D3 API](https://d3js.org/api), and [d3-scale package](https://github.com/d3/d3-scale).

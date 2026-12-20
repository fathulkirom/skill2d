# Universal production tool integration and benchmark

**Status: PARTIAL.** Remotion rendering now succeeds, the entire T01–T10 suite produced MP4s, and two optional library candidates were tested against matched baselines. Professional audiovisual acceptance is **FAIL** and root cause for the original Remotion timeout remains unidentified. A05 semantic/model isolation is **NOT_RUN**.

## What changed since the initial report

- Remotion recovery evidence and limits: [`REMOTION_RECOVERY.md`](REMOTION_RECOVERY.md).
- Actual Matter.js and D3 candidate comparisons: [`TOOLS_ACTUAL_BENCHMARK.md`](TOOLS_ACTUAL_BENCHMARK.md).
- T01–T10 briefs and acceptance criteria: [`production/`](production/).
- Technical acceptance and limits: [`A05_FINAL_ACCEPTANCE.md`](A05_FINAL_ACCEPTANCE.md).
- Local actual MP4/contact sheets: `a05-production/out/` (gitignored to keep large renders local).
- Regression command: `python3 benchmarks/validate_production_outputs.py`.
- Version/capability/license discovery metadata: [`integration/PRODUCTION_TOOL_CATALOG.json`](../integration/PRODUCTION_TOOL_CATALOG.json).

## Existing integrations

The simplest supported method is existing tool reuse plus progressive capability metadata. Remotion renders deterministic React compositions; FFmpeg/FFprobe encode and validate media. No service, MCP server, plugin framework, or new engine was created. Main entry point does not import any optional candidate tool. Matter.js 0.20.0 and `d3-scale` 4.0.3 are optional dependencies and are reachable only through `src/candidates/index.tsx`.

Matter.js is MIT licensed per the upstream project. D3 scale 4.0.3 is ISC per npm release metadata. Evidence: [Matter.js upstream license](https://github.com/liabru/matter-js/blob/master/LICENSE), [d3-scale 4.0.3 npm metadata](https://www.npmjs.com/package/d3-scale). Exact package lock versions are committed. Remotion has a separate proprietary license; entity/use eligibility still requires owner confirmation under its terms.

## Non-integrations

GSAP, Motion Canvas, PixiJS, Paper.js, Rough.js, SVG.js, full D3 beyond d3-scale, Lottie, gl-transitions, glsl-noise, gl-matrix, Sharp, Skia Canvas, opentype.js, HarfBuzz, SoX, Rubber Band, librosa, pyloudnorm, whisper.cpp, Montreal Forced Aligner, Playwright, OpenCV, PySceneDetect, SSIMULACRA2, VMAF and MediaInfo were not installed in this round, except FFmpeg/FFprobe and already available VMAF. They are catalog candidates only. No evidence of audiovisual superiority is claimed for them.

## Known licensing, cost and platform limits

Host is Apple Silicon macOS; Remotion’s package/Chromium path and all current renders were observed on this machine. Cross-platform compatibility beyond catalog/research evidence is not runtime-tested. FFmpeg’s exact host build enables GPL components; redistribution needs build-specific review. Remotion license applicability requires owner/entity review. No paid API, credit purchase or top-up was used. Token/allowance telemetry was unavailable.

The earlier root failure and its successful recovery must not be conflated: actual output now passes technical checks, but the root cause remains unknown. The actual rendered work is not accepted as professional quality and no tool has shown a meaningful overall quality gain.

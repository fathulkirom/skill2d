# Remotion root readiness recovery

**Overall status: PARTIAL.** The initial root `delayRender` timeout has stopped reproducing and repeated actual renders now pass. The triggering root cause is still unknown, so the required root cause acceptance is not met.

## Runtime snapshot

- Mac mini M4, macOS arm64; Node `v22.23.2`, npm `10.9.8`.
- Remotion and `@remotion/cli` are both pinned to `4.0.550`; React and React DOM are both `19.3.1`.
- `npm ls --all` showed the project stack deduped. The isolated MRE uses the same pinned Remotion runtime.
- Remotion's downloaded Chromium is arm64-compatible and was launched by the CLI.
- Entry point calls `registerRoot`; `Root.tsx` returns registered compositions. No `delayRender` or `continueRender` hooks are used by this benchmark. Assets use `staticFile`; local audio files are bundled from `public/audio`.
- TypeScript, ESLint and Remotion bundling succeed. Main root and optional candidate entry are separate; the main root imports no Matter.js or D3 module.

## Evidence and differential diagnosis

| Stage | Result |
|---|---|
| Initial CLI and API browser diagnostic | FAIL: `A05_ENTRY_EXECUTED`, `A05_ROOT_REGISTER_CALLED`, `A05_ROOT_RENDER` and `A05_COMPS_BEGIN` logged; then Remotion's root readiness `delayRender` expired. This rules out the simple missing `registerRoot()` explanation but does not identify the actual cause. |
| Minimal JS static, animated and multiple-composition MRE | PASS; MP4s were produced and decoded. |
| Minimal TSX MRE | PASS. |
| Local SVG asset MRE | PASS. |
| Local generated WAV/audio MRE | PASS. |
| Full benchmark `Composition.tsx` and `Root.tsx` copied into isolated MRE | PASS, including render to PNG from the isolated entry and main root. |
| Current main project T01 repeated renders R01–R06 | PASS; six consecutive render attempts produced MP4s. R04–R06 were repeated after the T02/T04 source correction. Logs are retained under `benchmarks/logs/T01-recovery-R0*.log`. |
| Current full T01–T10 run | PASS technically; FFprobe and full decode pass for all ten. |
| Current baseline with optional Matter.js and D3 directories temporarily unavailable | PASS for T01 two-frame MP4. Optional tools do not block the base path. |

The initial failure is real and logged. Since the isolated MRE and same full composition now render, the evidence points to a transient project/browser/bundle state, but it does **not** isolate which state or change removed it. No timeout increase is counted as a fix. There is no evidence to attribute recovery to Node, package versions, React, entrypoint, assets, Chromium, bundler, or a specific source change. A controlled reproduction of the original failure remains outstanding.

## Output validation

All ten production MP4s are 1920×1080 H.264 at 24 fps. T01–T07 and T09 are 8 seconds; T08 is 9 seconds; T10 is 50 seconds. T09 and T10 include 48 kHz stereo AAC. FFprobe and full FFmpeg decode returned exit 0. See `benchmarks/logs/production-ffprobe-summary.json` and local files under `a05-production/out/`.

The source is available at `a05-production/src/Production.tsx`. Repro fixtures and their local output are under `a05-production/repro-550/`; `out/` remains gitignored because the rendered videos are large. Rendered artifacts remain on the Mac for owner inspection.

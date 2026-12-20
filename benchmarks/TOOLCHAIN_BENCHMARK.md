# Universal production tool integration and benchmark

Status: **PARTIAL** overall; actual render quality benchmark **NOT_RUN** because Remotion rendering did not produce a decodable video.

## Baseline and method

Baseline repository: `304b68385eda1bcf1537082976e7e7b971ec84dc`; work branch: `test/a05-semantic-production-benchmark`. The current 50-skill registry, I05 discovery index, I04 state dependency graph, and I01-I10 integration contracts remain the authority. This addition is a metadata catalogue and discovery contract, not an engine, runtime, service, daemon, or mandatory dependency.

Inventory on the Mac mini M4: macOS, Node 22.23.0, npm 10.9.0, 10 CPU cores, 16 GiB RAM, about 59 GiB free at initial inventory. FFmpeg/FFprobe 9.1 and VMAF/libvmaf are present. Remotion 4.0.550 is installed in the isolated `a05-production` project. `sox`, `mediainfo`, `scenedetect`, `hb-shape`, OpenCV, librosa and pyloudnorm were absent. No other candidate was installed. GPU use was not measured. Tool/version/license and capability metadata for the requested candidates lives in `integration/PRODUCTION_TOOL_CATALOG.json`; its `licenseReviewStatus` flags exact-release, build, shader, font and model review needs.

The selected integration method is **existing-tool reuse plus progressive metadata discovery**. The tool catalogue is read only for the needed capability; the skill and integration contracts retain decision authority. No MCP, plugin manager, native adapter, or new service was justified. Installation remains optional and requires an evidence-backed benefit for a matched production brief.

## Render experiment

A code-only Remotion prototype was created under `a05-production/` with named T01-T09 and T10-HeldOut compositions. The Studio preview loaded T01. That preview visibly showed a rough flat-vector cafe study and does not establish professional quality. T01-T09 reuse nearly the same scene and do not independently fulfil the I10 tasks; T10 is not an original narrative short film. No audio track was incorporated. These are exploratory fixtures, not accepted benchmark outputs.

CLI renders of T10 and a minimal red-canvas smoke composition failed at Remotion's root-component readiness wait (`delayRender: Waiting for root component to load`). The Studio render attempt also remained stuck at “Getting composition” and was cancelled. The failing minimal smoke fixture shows the issue is not isolated to the scene art. Fresh verbose CLI diagnostics failed in 9–15 seconds, including a `--bundle-cache=false` attempt. The official Remotion troubleshooting page maps this message to an entrypoint that does not call `registerRoot()`. An API-level browser-log diagnostic confirmed that the entry executed, `registerRoot()` returned, the root function ran, and the composition list began rendering; root readiness still timed out. The generic documented cause therefore does not explain the observed run, and the specific runtime failure remains unresolved. The failure persisted with both Rspack enabled and disabled and with bundle cache disabled; installed Remotion/CLI package versions were deduplicated at 4.0.550. A reproducible CLI log and the temporary-marker browser log are in `benchmarks/logs/`. One earlier timed attempt reached roughly 118 seconds; an earlier short smoke attempt failed in roughly 8 seconds. `/usr/bin/time -l` recorded about 450 MB peak resident memory for the smoke attempt. No MP4 was created. The reproducible verbose failure log is `benchmarks/logs/remotion-t01-nocache-failure.log`. Therefore no FFprobe, decoded timestamp, frame cadence, contact sheet, audio playback, clipping, optical flow, or actual motion quality inspection can be reported. **T01-T10 acceptance: NOT_RUN** (source fixtures exist; actual benchmark videos do not).

The current prototype source lint/typecheck passed after the small cup-hand path source correction and before the latest verbose CLI; this still does not establish render correctness. npm reported five moderate audit findings across Remotion tooling and `semver`; suggested automated fixes included an incompatible major-version downgrade, so no forced audit fix was applied. These dev dependency findings are retained as a known risk for review. The baseline and added discovery catalogue remain usable independent of the render blocker.

## Candidate decisions

| Candidate | Decision | Evidence-based reason |
|---|---|---|
| Remotion | Retain | Existing mandated foundation and preview works; CLI output is currently blocked, so no candidate superiority can be measured. |
| FFmpeg, FFprobe | Retain | Already installed; provide render/mux, audio filtering and deterministic technical inspection. Existing build has GPL components enabled, so redistribution needs build-specific license review. |
| VMAF | Retain as optional QA | Already available inside FFmpeg; only useful for aligned matched-encode fidelity, not artistic or semantic judgment. |
| GSAP | Defer | Could add timeline/easing conveniences, but no output comparison; Remotion sequences already meet time-addressable orchestration needs. |
| Motion Canvas | Reject for this scope | Adds a second animation framework/editor and overlaps the fixed Remotion foundation; no measured benefit. |
| PixiJS | Defer | GPU renderer might help particle-heavy scenes, but adds WebGL/WebGPU path and device variation without evidence. |
| Paper.js, SVG.js | Defer | Overlap existing native SVG; no verified benefit for anatomical drawing or animation quality. |
| Rough.js | Defer | Useful only when a deliberately rough hand-drawn style is wanted; no current brief calls for it. |
| D3.js | Defer | Strong for data-driven diagrams/maps, but no actual diagram brief has demonstrated the need. |
| Lottie | Reject for general pipeline | Playback of authored Bodymovin animations is narrow, depends on separate authoring, and its web player does not supply audio. |
| Matter.js | Defer | Adds 2D rigid-body simulation; physical plausibility still needs artistic direction and deterministic fixed-step integration. No measured need. |
| gl-transitions, glsl-noise | Defer | Shader effects add GPU and per-effect/license checks; current Remotion/FFmpeg path has not produced a comparison. |
| gl-matrix | Defer | Existing transforms are sufficient without profiling evidence. |
| Sharp, Skia Canvas | Defer | Add native raster dependencies and overlap current browser/SVG pipeline; no measured rendering or image-processing bottleneck. |
| opentype.js, HarfBuzz | Defer | Potentially valuable for custom glyph paths or shaping edge cases; ordinary text layout is already available. Font licensing remains separate. |
| SoX | Defer | Overlaps installed FFmpeg audio filters; app GPL terms require release-specific review. |
| Rubber Band | Reject for now | Default GPL-2.0+ and commercial integration is paid; paid API/tools are prohibited, and no time-stretch test justifies it. |
| librosa | Defer | Useful analysis library but adds a Python stack; not needed for available FFmpeg timing/loudness diagnostics. |
| pyloudnorm | Defer | Duplicates installed FFmpeg loudness measurement capability. |
| whisper.cpp | Defer | Local transcript option, but no speech-recognition requirement or approved model artifact in the present benchmark. |
| Montreal Forced Aligner | Defer | Specialized transcript alignment and comparatively heavy model/runtime setup; no matched dialogue assets exist. |
| Playwright | Defer | Could test browser behavior, but does not verify artistic quality; existing Remotion preview was accessible via UI. |
| OpenCV optical flow | Defer | Could measure motion fields after successful render, but cannot establish natural motion by itself and no video exists. |
| PySceneDetect | Defer | Shot detection would be useful for rendered delivery QA; no video exists and FFmpeg timestamps suffice for cut checks. |
| SSIMULACRA2 | Defer | Reference image fidelity metric only; not useful without aligned references and not an aesthetic score. |
| MediaInfo | Reject | Duplicates FFprobe for current inspection needs. |
| PaddleOCR | Defer | Could check rendered typography, but large runtime/model dependency and no video currently exists. Human inspection remains required. |

All versions, invocation choices, platform notes, dependency shape, failure handling, candidate skill compatibility, evidence URLs, and install status are indexed per tool in the JSON catalogue. Versions listed as `unknown` or ranges must be resolved from official release metadata before any installation. License status refers to the upstream project and is not legal advice; native builds, embedded dependencies, model weights, fonts, and individual shader licenses may differ.

## Evaluation and resource results

| Metric | Result |
|---|---|
| Remotion lint/typecheck | PASS for source prototype |
| Remotion Studio preview | PASS for loading/previewing exploratory T01 only |
| Remotion CLI actual video render | FAIL (root readiness wait; even minimal smoke fixture failed) |
| Actual audiovisual quality comparison | NOT_RUN |
| Render time | failed attempts only: ~8 sec smoke and ~118 sec timed attempt; no successful render time |
| Peak RAM | ~450 MB on measured smoke failure; other process memory not recorded |
| CPU / GPU utilization | NOT_RUN / unavailable |
| Package/dependency size | Node modules and bundled Chromium were installed; no reproducible size benchmark recorded |
| Cache efficiency | NOT_RUN |
| VMAF/loudness/FFprobe checks | NOT_RUN; no media artifact |
| Model token/allowance data | unavailable from this execution surface; not inferred |
| Additional paid costs | $0; no paid API/tool or top-up used |
| Human intervention | UI used to inspect Remotion Studio preview and cancel stalled render; no owner review yet |

No baseline-vs-candidate quality improvement is claimed. The only successful audiovisual observation is a low-fidelity Studio preview, which fails the professional naturalness gate. A05 semantic runs and I10 controlled isolated arms are still required; the current single Codex conversation cannot provide fresh isolated model contexts or trustworthy model accounting.

## Cross-skill and safety contract

Tools are capability providers. Creative intent and domain ownership remain with existing skills: e.g. director/cinematographer/animation/physics/artist/sound/editor/auditor skills propose scoped outputs against shared production state. Tool choice does not grant authority to alter story, locks, timing, character identity or approved state. No tool is mandatory, no automatic fallback is allowed, and unavailable tools must leave the Remotion/FFmpeg-only route intact. Cache invalidation follows existing I02 state dependencies.

## Next proof required

Resolve or reproduce the Remotion root-ready failure in a fresh isolated environment, render equivalent baseline and candidate fixtures, then inspect actual video/audio using I08 gates. Until that proof exists, tool adoption beyond the existing stack remains **NOT_RUN**, and professional audiovisual acceptance remains **NOT_RUN**.

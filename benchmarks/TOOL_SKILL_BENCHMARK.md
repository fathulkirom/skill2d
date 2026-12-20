# Tool Skill Development and Integration Benchmark

This evidence distinguishes tool use from professional artistic competence. Tool Skills are not Professional Skill IDs and are not counted as S51 or added to `SKILL_REGISTRY.json`.

## Integrated and developed

| Tool | Actual use | Decision/status |
|---|---|---|
| Remotion 4.0.550 | Full T01–T10 compositions; isolated MRE; six T01 repeat renders in existing recovery evidence; v1 and v2 enhancement suite render | Foundation. Actual render works. Root readiness's initial intermittent failure remains without identified root cause. |
| FFmpeg/FFprobe 9.1 | H.264 render/decode/probe, synthetic audio mux and delivery metadata checks | Foundation. Technical checks do not replace visual or listening review. GPL-enabled host build requires build-specific distribution review. |
| Matter.js 0.20.0 | Candidate-only T04 rigid body trajectory, matched baseline render | Optional/rejected as default; prior candidate did not materially improve finger/hand contact or perceived weight. |
| D3 `scalePoint` 4.0.3 | Candidate-only T07 process-node layout, matched baseline render | Optional/rejected as default; visually equivalent to authored coordinates. |
| OpenCV 5.1.0.95 headless | Farneback flow over baseline and enhanced-v1 T01/T08/T10 sampled clips | QA-only optional. Flow summary retained in `logs/opencv-pyscenedetect-comparison.json`; not an aesthetic metric. Installed only in isolated `/tmp` venv. |
| PySceneDetect 0.7.4 | Content cut detection on actual T08 baseline/candidate and other comparison clips | QA-only optional. Baseline T08's two boundaries were detected at frames 73/146. Enhanced-v1 scan is also in the JSON. T10 defaults missed a later boundary; output is candidate evidence only, not canonical EDL. |

## Considered but not integrated

| Tool | Research observation | Disposition |
|---|---|---|
| GSAP | Current official project says standard license permits no-charge use including commercial use; exact terms are separate from OSI licenses. Timeline/easing overlaps frame-derived Remotion transforms in this suite. | No install: no current measured need beyond authored deterministic frame functions. |
| PixiJS 8.23.0 | Current docs describe a high-performance WebGL/WebGPU scene-graph renderer; MIT project license. | No install: would add another browser renderer and renderer/API/version-specific runtime without evidence it improves these code-drawn sparse scenes. |
| Paper.js 0.17.0 | Canvas-based vector scene graph and Bezier tooling; official MIT license. | No install: present SVG paths and Remotion composition already serve current geometry; no measured path-editing blocker. |
| Playwright | Official tool downloads matching browser binaries per release; Apache-2.0. | No install: Remotion CLI and available browser diagnostics cover current render root investigation; no demonstrated unique QA value in this production suite. |

Rough.js, SVG.js, Lottie, Motion Canvas, WebGL transitions/noise/matrix, Skia Canvas, Sharp, OpenType/HarfBuzz, SoX, Rubber Band, librosa, pyloudnorm, whisper.cpp, Montreal Forced Aligner, SSIMULACRA2, VMAF, MediaInfo and PaddleOCR remain optional candidate metadata from the prior catalogue. They were not exercised in this pass. For tools needing model weights, fonts, codecs or per-transition assets, code license alone does not establish commercial rights.

## Official research evidence checked 2026-12-20

* [GSAP project documentation and license](https://gsap.com/docs/), [Standard License](https://gsap.com/standard-license), [GSAP repository statement](https://github.com/greensock/GSAP).
* [Matter.js API docs](https://brm.io/matter-js/docs/) and [source repository](https://github.com/liabru/matter-js); exact installed `matter-js` package is pinned to 0.20.0 in this project.
* [PixiJS versions](https://pixijs.com/versions), [FAQ/license overview](https://pixijs.com/faq), and [v8 migration guide](https://pixijs.com/8.x/guides/migrations/v8).
* [Paper.js about](https://paperjs.org/about/) and [license](https://paperjs.org/license/).
* [D3 scale API](https://d3js.org/d3-scale) and [d3-scale package](https://github.com/d3/d3-scale).
* [OpenCV license](https://opencv.org/license/), [API docs](https://docs.opencv.org/), and [video tracking/optical flow API](https://docs.opencv.org/4.x/dc/d6b/group__video__track.html).
* [Playwright installation](https://playwright.dev/docs/intro) and [browser version management](https://playwright.dev/docs/browsers).
* [PySceneDetect installation, compatibility and license](https://www.scenedetect.com/download/) and [API](https://www.scenedetect.com/docs/api.html).
* FFmpeg build/license details are in `PRODUCTION_LICENSES.md`; Remotion exact version/license references are in `REMOTION_RECOVERY.md`.

## Status

The six existing or QA tools have actual local execution evidence. Only the Remotion/FFmpeg foundation renders the production. Optional Matter.js and D3 did not improve scene quality. OpenCV and PySceneDetect improve technical inspection coverage but do not improve the generated video. GSAP/PixiJS/Paper.js/Playwright and the remaining catalog entries have no matched actual audiovisual comparison here. The complete 32-tool production integration gate is **PARTIAL**, not PASS.

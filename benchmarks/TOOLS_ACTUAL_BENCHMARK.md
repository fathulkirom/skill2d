# Actual optional-tool benchmark

**Status: PARTIAL.** Two candidates received matched audiovisual renders through their actual APIs. Neither met the adoption threshold for meaningful quality improvement. The candidate entrypoint remains isolated from baseline production.

## Method and source

Same Remotion 4.0.550 project, Node 22.23.2, React 19.3.1, Mac mini M4, 1920×1080, 24 fps, eight-second clips, same characters and art direction. Baseline and candidate compositions were rendered independently; one timing/RSS run per version. Source: `a05-production/src/Production.tsx` and `a05-production/src/candidates/`. Full-length candidate and baseline videos/contact sheets are retained locally under `a05-production/out/` (gitignored).

| Candidate | Actual use | Baseline vs candidate time | Peak RSS baseline vs candidate | Visual finding | Decision |
|---|---|---:|---:|---|---|
| Matter.js 0.20.0, MIT | Fixed-step rigid-body cup trajectory drives T04 props; installed optional and invoked through candidate-only Remotion root. | 3.02 s vs 3.07 s | 741,064,704 vs 744,128,512 bytes | Cup path changes slightly, but fingers do not establish a convincing grip, and the body simulation does not solve hand/object coupling. Human review found no meaningful scene-level quality gain. | Reject as default integration. Keep the optional candidate fixture for reproducible review only. |
| `d3-scale` 4.0.3, ISC | `scalePoint` determines T07 node positions; installed optional and invoked through candidate-only root. | 2.89 s vs 2.91 s | 740,474,880 vs 743,604,224 bytes | Layout is visually equivalent to the authored positions; no quality improvement. | Reject as default integration. Keep the optional candidate fixture for reproducible review only. |

Performance values are one run each and are not stable estimates. RSS is `/usr/bin/time -lp` maximum resident size. GPU utilization was unavailable. Startup, cache efficiency and dependency size were not isolated. The main `src/index.ts` path imports neither candidate; an actual two-frame T01 render passed while both optional package directories were absent.

## Remaining candidates

GSAP, PixiJS, Paper.js, OpenCV, Playwright, PySceneDetect, and the remaining catalog entries were **NOT_RUN** as actual matched benchmark integrations. Reasons include no identified unmet need that their APIs solve in this suite, substantial native/browser/runtime overhead, or overlap with SVG/Remotion/FFmpeg already used. This is not a claim of general inferiority. Tool research and license leads remain in `integration/PRODUCTION_TOOL_CATALOG.json`; exact release licensing and package facts must be checked before installing any other candidate.

No third-party candidate is required. The baseline Remotion and FFmpeg path remains usable when optional packages are unavailable.

# A05 recovery and production acceptance report

Date: 2026-12-20 (Asia/Makassar)
Branch: `test/a05-semantic-production-benchmark`
Base checkpoint: `5a29af1`
Overall A05 status: **PARTIAL — mandatory professional-quality and isolated semantic/model gates remain unmet.**

## Acceptance summary

| Area | Status | Evidence / limitation |
|---|---|---|
| Repository and 50-skill structural baseline | PASS (previous structural scope) | `integration/A05_VERIFICATION.md`; prior structural catalog validator. The current work did not edit the 50 skill instruction bodies or change skill count. |
| Remotion root cause identified | FAIL | Initial root-ready timeout was evidenced; it is now non-reproducible, but no specific causal change was isolated. See `REMOTION_RECOVERY.md`. |
| Remotion actual render recovery | PASS | Isolated MRE stages and current T01 repeated R01–R03 produce decodable video. |
| T01–T10 actual production renders | PASS technically | All ten MP4s render, probe and fully decode. This does not mean professional quality. |
| Professional audiovisual acceptance | FAIL | Contact sheet/frame review found rigid posing, limited facial acting, weak hand/object contact, repeated static staging and small text. No owner review or professional signoff. |
| Audio technical integrity | PASS limited | T09/T10 contain 48 kHz stereo AAC; max decoded sample peaks were −8.8 and −10.6 dBFS. No clipping detected by `volumedetect`. |
| Audio playback/naturalness | NOT_RUN | The available video-understanding runtime returned “audio content omitted because you do not support audio input”; sound is synthetic and cannot be declared perceptually good or synchronized by listening here. |
| Candidate tool integration | PARTIAL | Matter.js and D3 scale each have actual candidate render and baseline comparison. Neither earned default adoption. Other candidates were not installed or benchmarked. |
| Optional-tool isolation | PASS | Baseline two-frame T01 rendered when both optional package directories were unavailable. |
| A05-A…L semantic execution | NOT_RUN | No isolated Codex sessions/inference runs were available. Existing scenarios are contracts, not evidence of model behavior. |
| I10 arms A–F | NOT_RUN | No trustworthy fresh, isolated same-model arm sessions or token/allowance telemetry. No comparative model-improvement claim. |
| 50…10,000 semantic retrieval/scalability | NOT_RUN | Earlier 50/100/500/1,000/5,000/10,000 checks use synthetic metadata only. Retrieval accuracy, context, conflict handling and model latency were not inferred from those checks. |
| Regression technical media check | PASS | `python3 benchmarks/validate_production_outputs.py`; detailed JSON in `benchmarks/logs/production-regression.json`. |
| Regression artistic/semantic behavior | NOT_RUN | No isolated independent model/reviewer regression pass. |

## A05 semantic status

The semantic contract already contains substantive A05-A through A05-L scenarios and clean controls. This round did not execute those scenarios as fresh model inferences. Their present acceptance is **NOT_RUN**, including architecture/canonical state, narrative inference, anatomy, physical causality, space, optics, temporal/audio, creative integration, stale/conflicting constraints, adaptive discovery, large-catalog retrieval, and final semantic validation. Metadata scalability checks remain as recorded in `integration/A05_VERIFICATION.md` and must not be presented as semantic performance.

I10 arms A (no skill), B (legacy), C (external), D (individual), E (integrated), F (revised integrated) were **NOT_RUN**. Runtime context isolation and model usage telemetry are not exposed by this execution. The local Codex model identity is intentionally not guessed or changed. Token, cache, allowance and actual model cost are unavailable in this surface; paid external API spend was $0.

## T01–T10 production result

Each task has a frozen brief/storyboard/direction/criteria file under `benchmarks/production/`. Actual renders live locally at `a05-production/out/T01-final.mp4` … `T10-final.mp4`, and contact sheets at `a05-production/out/contact-sheets/`. The source is `a05-production/src/Production.tsx`. T10 is a distinct 50-second narrative design with arrival, isolation, offer, shared action and dawn resolution. It is not an independent model transfer test.

Automated probes confirm H.264 1920×1080 at 24 fps, expected frame counts and clean full decode. T09/T10 audio is 48 kHz stereo AAC. Decoded PTS steps are 1/24 second within MP4 timestamp precision. T09/T10 measured peaks are below full scale. `benchmarks/ARTIFACT_SHA256.txt` records hashes for MP4s, contact sheets and source. MP4s/contact sheets are local and ignored by Git; reports, fixtures, source and lightweight evidence are tracked.

Human visual inspection of contact sheets and sampled T10 frames found that the current work is a clean vector proof of production mechanics, not professional animation. T01’s walk is mostly a position change with limited gait. T02 received a small brow/mouth acting revision, but emotional range remains limited. T04 hand trajectory now follows the cup during lift, but finger wrapping and weight transfer still do not convincingly articulate a grip. T05 uses stylized repeated weather/vehicle-like shapes rather than fully staged street action. T06 communicates a palette/light shift but has limited shadow response. T08 continuity is mostly staging consistency. T10’s long held poses and caption placement are weak. These defects are not hidden by the technically passing video checks.

## Performance and resources

One matched timing/RSS run per baseline and candidate: T04 baseline 3.06 s / 744,226,816 bytes max RSS; Matter 3.11 s / 741,441,536 bytes. T07 baseline 2.91 s / 740,540,416 bytes; D3 2.90 s / 740,605,952 bytes. These are single-run CLI measurements, not stable averages. GPU utilization was unavailable. Current host evidence records Node 22.23.2, npm 10.9.8, 16 GiB RAM and Mac mini M4. Exact token/allowance and Codex-only cost telemetry was unavailable. `npm audit --omit=dev` reported five moderate transitive advisories in the pinned Remotion CLI/studio dependency tree and `semver`; npm suggested an incompatible CLI downgrade, and no forced fix was applied. No paid API or top-up was used.

## Blockers and next evidence

1. Reproduce and isolate the original root readiness timeout before claiming a root cause.
2. Improve posing, facial acting, jointed hand/prop contact, weather and depth staging, camera grammar, and readable text; re-render and inspect actual artifacts.
3. Run real isolated same-model A–F sessions and A05-A–L behavioral scenarios if Codex runtime offers such isolation, with usage accounting captured from the same runtime.
4. Complete matched tool trials for candidates with specific unmet needs (at minimum GSAP, PixiJS, OpenCV, Playwright, PySceneDetect) before making broader integration claims.
5. Obtain human playback/audio review for naturalness and narrative acceptance.

## Character design priority checkpoint (2026-12-20)

Character design and animation quality is the highest-priority A05 workstream. The 50 existing Professional Skills now route construction by visual direction and production method; additional applied character-design material exists in the existing relevant skills, and the Remotion Tool Skill covers SVG, cutout, frame-indexed drawing and hybrid choices without a universal default. S51 remains absent.

Four code-authored visual directions were rendered as D01. Direct frame inspection rejected D01 v1 and v2 because they shared too much shape/face/costume construction. D01 v3 adds a separate bookbinder design for Naya with an occupation-specific apron/tool language, asymmetric hair/pencil, and longer raincoat. It is a useful redesign iteration, but the static model-pack gate still fails: face acting, hand construction, view projection, anatomy and silhouette variation need further work. It has not replaced any T01–T10 character or been accepted as professional. The local comparison and rubric are in [`CHARACTER_DESIGN_AUDIT.md`](CHARACTER_DESIGN_AUDIT.md).

Current state of this focused checkpoint: skill routing and tool-choice guidance **PASS structurally**; actual four-look D01 render/FFprobe/full decode **PASS technically**; character static design quality **FAIL/PARTIAL**, animation/generalization/isolated-model transfer **NOT_RUN**. Overall A05 remains incomplete.

No main merge. S51 remains out of scope and uncreated.

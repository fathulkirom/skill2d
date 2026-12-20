# Skill2D baseline audit — universal production goal

Date: 2026-12-21 (Asia/Makassar)

## Repository state

- Branch: `test/a05-semantic-production-benchmark`.
- Commit: `3b6f357f173518e95bc0be8f48518e9c90d57944`; worktree clean and equal to its configured origin branch.
- Registry: 50 professional skills, all 50 currently labelled `draft`; all 50 registered `SKILL.md` paths exist.
- Tool knowledge: six installed Tool Skill documents (Remotion, FFmpeg, OpenCV, PySceneDetect, Matter.js, D3 scale), plus a 32-entry optional tool catalog: six available, two partial and 24 not installed on this host.
- Research records present: R01–R08 across four Markdown modules, focused on anatomy/rigging, comparative anatomy and design, cloth mechanisms, spatial composition, botany and geometry. This does not cover the complete requested domain list.

## Evidence observed in this audit

- `node benchmarks/validate-tool-catalog.mjs`: PASS for structural metadata checks across 50 skills, 32 tools and synthetic record sizes through 10,000. It explicitly does not measure semantic discovery, production quality or performance.
- `python3 benchmarks/validate_production_outputs.py`: technical decode/frame checks PASS for T01–T10 actual local renders. T01–T08 contain no audio stream; T09/T10 contain AAC. This is media integrity evidence, not professional acceptance.
- The committed A05 report identifies rigid/repetitive posing, limited facial acting, weak hand/object contact, generic environmental staging and small typography. It records semantic/model arms A–F, A05 behavioral execution, human audio playback and true semantic/scalability testing as NOT_RUN. The earlier catalog size check used synthetic metadata.
- Existing matched candidate tests: Matter.js and D3 scale each rendered through an optional Remotion entrypoint, with no measured material scene-quality benefit; neither is the default path.
- The Skills README says not to modify other repositories as part of this project, which conflicts with the owner-authorized three-repository integration goal. That sentence must be aligned with owner scope before cross-repository integration work.

## Baseline decision

Preserve the current A05 branch and its evidence. Keep structural validity separate from skill performance and rendered artistic acceptance. The 50-skill registry is a useful coverage index, not a capability certificate. Continue with research-backed, targeted revisions where production evidence identifies a need; add no S51 and no generalized production engine.

## Current status

Registry/path structure: PASS at existing evidence scope. Technical render integrity: PASS at recorded scope. Tool metadata validation: PASS at structural scope. Professional audiovisual acceptance: FAIL at recorded A05 scope. Complete research coverage, actual semantic discovery, isolated model comparisons, real asset scale and cross-platform testing: NOT_RUN.

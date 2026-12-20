# EP003 production findings — historical evidence records

These ten records were migrated from WORLD-EXPLAINED so cross-project production knowledge has one home. They preserve the original findings, source revision (`35fd66718efb44413d75163ab5597a8a602fced9`), executor/platform claims, evidence hashes and stated limitations. The referenced Windows media is not available in this Skill2D checkout, so media hashes and perceptual claims are not independently re-verified here.

## How to use

Treat these as historical evidence and candidate techniques. Confirm the current tool/runtime version, platform and production authority before reuse. They are not workflow requirements, do not authorize paid synthesis, and must not override a project's locked script/audio or current owner policy.

The TTS, provider and queue entries describe a former EP003 production path. Current EP003 policy locks the original narration and source voice-over and prohibits TTS regeneration. Those records must not be interpreted as permission to run the old path.

## Reusable knowledge candidates

- Cross-platform absolute path validation.
- Safe subprocess invocation of Node script aligners on Windows.
- Exact sample/frame mapping and audio-boundary handling.
- Subtitle segmentation when word alignment is absent; estimated timing must remain labelled as estimated.
- FFmpeg/Remotion timestamp, timescale and loudness-resample behavior, with version-specific revalidation.
- Project-local cache invalidation and output path containment.
- Do not blindly retry unknown-outcome POST operations that may incur cost.

Provider policy, episode-specific queue orchestration, voice contract and obsolete shared-engine operations remain historical, not universal Skill2D recommendations.

## Source register

The source is repository-authored production evidence from WORLD-EXPLAINED commit `35fd66718efb44413d75163ab5597a8a602fced9`, stored at `episodes/ep003/learning/*.json`. Original evidence hashes are preserved inside each record. The records were accessed on 2026-12-21. No external art or code was copied.

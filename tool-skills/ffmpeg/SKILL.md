---
name: tool-ffmpeg
description: Use FFmpeg and FFprobe for deterministic media assembly, stream inspection, timestamp validation and delivery QA.
---
# FFmpeg tool skill

## Role and version discipline
Remotion is the composition renderer; FFmpeg is the media processing and verification CLI. Identify exact binary path, build configuration, version, enabled codecs and filters (`-version`, `-buildconf`, `-filters`). The host build enables GPL components, so record build-specific distribution implications. Never infer license obligations solely from the FFmpeg project license.

## Core operations
Use explicit input order, stream mapping, codec, pixel format, frame rate/time base, audio rate, channel layout, metadata and output path. Prefer argument arrays in code rather than interpolated shell strings. For compositing, inspect each filter graph's pad labels and time bases; trim, setpts, resample and mix only with a clear source-to-output time mapping. Avoid repeated lossy encoding. Preserve a high-quality intermediate when an edit or mix needs another pass.

## Advanced temporal/audio practice
Distinguish packet PTS/DTS, decoded frame timestamps, stream `start_time`, duration, sample index and presentation time. Account for encoder priming/padding by inspecting decoded output rather than applying a guessed offset. For event-locked Foley, derive target time from the canonical event/sample mapping and inspect the encoded contact. Measure peaks and loudness against the delivery contract; a metric does not replace listening. Use audio fades according to signal correlation and preserve intended silence.

## Expert QA and resource handling
Probe with `ffprobe -show_streams -show_format -of json`; inspect frame timestamps using `-show_frames` and decode the complete file with `ffmpeg -v error -i ... -f null -`. Compare matched source/candidate frames only after verifying aligned frame rate, dimensions, trims and content. A fidelity metric (VMAF/SSIM-family) evaluates encoded similarity, not art direction. Record wall time, max RSS and command line. Limit concurrent full-HD decodes when memory pressure is visible; retain validated outputs and invalidate only affected deliverables.

## Failure and recovery
Capture stderr and exit status. On cadence errors inspect the stream and decoded timestamps; on missing codec/filter inspect this binary's build; on A/V offsets trace source sample mapping, filtergraph timestamps, stream offsets and decoded priming separately. Avoid a second compensating offset. On clipped output inspect actual encoded peak and waveform. Keep the original failed output and repro command.

## Benchmark and acceptance
FFmpeg 9.1 on the host decoded all baseline T01–T10; H.264 1920x1080, 24 fps and expected frame counts were verified, with audio on T09/T10. The new enhanced suite is separately rendered and its decode/probe report is recorded. This demonstrates technical delivery only. Perceptual audio listening remains `NOT_RUN` in this runtime. See `benchmarks/validate_production_outputs.py`, the regression JSON, and `benchmarks/PRODUCTION_LICENSES.md`.

## Compatibility and reference
Observed macOS ARM64 binary: `/Users/kirom/b/bin/ffmpeg`, version 9.1. Build configuration must be rechecked on another machine. References: [FFmpeg documentation](https://ffmpeg.org/documentation.html), [FFprobe](https://ffmpeg.org/ffprobe.html), [filter documentation](https://ffmpeg.org/ffmpeg-filters.html), and [legal information](https://ffmpeg.org/legal.html).

---
name: tool-pyscenedetect
description: Detect candidate scene boundaries with PySceneDetect and validate them against the authored edit and actual playback.
---
# PySceneDetect tool skill

## Role and fundamentals
PySceneDetect detects candidate cut/transition points from decoded video. It does not know the intended shot list, distinguish all motivated dissolves from accidental flashes, or score edit quality. Use `ContentDetector` for content-change candidates and configure threshold and minimum scene length for the delivery. Use `AdaptiveDetector` only when global luminance or camera motion makes a fixed content threshold unreliable.

## API and advanced practice
Use `open_video`, a `SceneManager`, an explicit detector, `detect_scenes`, and `get_scene_list`; record detected frame numbers and time base. Align results with the authored EDL and decoded frame timestamps. For dissolve/flash cases inspect local differences and frame windows rather than trusting a single threshold. Re-run with thresholds around the selected value to identify unstable detections. Keep a clean control and known cut fixture when tuning.

## Integration, resource and failure handling
Run as an optional CLI or Python API in an isolated environment. In this repository, `scenedetect-headless` avoids GUI libraries and includes OpenCV headless. Do not make it a rendering dependency. Record versions and input hashes; process one full-HD file at a time. Missing Python/OpenCV, unsupported codec, or no candidate cuts yields an explicit NOT_RUN/empty result, never a hidden failure. FFmpeg remains available for cuts and media decoding.

## Actual benchmark and acceptance
PySceneDetect 0.7.4 with `detect-content` found T08 boundaries at frames 73 and 146 (about 3.000 and 6.042 seconds) on the baseline. The enhanced T08 opening no longer produced false cut candidates and its resulting scan is retained in the OpenCV/PySceneDetect comparison JSON. This supports shot-boundary QA; it does not prove continuity, transition motivation, or artistic quality. The full T10 scene list is partly missed under the default threshold, so detection is a review aid, not the canonical EDL.

## License and references
PySceneDetect 0.7.4 is BSD-3-Clause. Its headless distribution depends on OpenCV and NumPy; audit those exact wheels too. References: [official docs](https://www.scenedetect.com/docs/), [download/install](https://www.scenedetect.com/download/), and [Python API](https://www.scenedetect.com/docs/api.html).

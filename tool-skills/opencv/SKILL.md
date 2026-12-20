---
name: tool-opencv
description: Apply OpenCV to technical frame, optical-flow and visual-regression diagnostics without treating metrics as artistic judges.
---
# OpenCV tool skill

## Role and setup
OpenCV is an optional local computer-vision QA library. It can expose motion fields, frame differences, image geometry and image artifacts; it cannot decide whether a gesture is emotionally convincing or an art direction is original. For headless QA install `opencv-python-headless` in a project-specific virtual environment, not the global Python interpreter. Record Python/OpenCV/NumPy versions and exact wheel architecture.

## API fundamentals
Decode frames with `VideoCapture` or use an explicit FFmpeg frame extraction when decoder parity is important. Normalize dimensions/color space, timestamp samples, and compare the same source range. Farneback dense optical flow estimates per-pixel displacement between two frames; parameters, resolution and sample step change its results. `calcOpticalFlowPyrLK` tracks selected sparse features. Robustly reject low-texture and occlusion areas. Preserve frame mapping and do not average away local contact behavior.

## Advanced and expert QA
Use motion masks/regions around feet, hands and props only when those regions are defined from a known coordinate or reviewed mask; whole-frame motion mixes camera, subject, and environment. Compare trajectories or temporal residuals on paired versions and inspect outliers frame-by-frame. For stable camera shots, estimate a background transform then inspect residual movement; disclose where parallax or animated background invalidates the assumption. Combine metrics with visual playback and a shot-specific expectation. Do not invent universal naturalness thresholds.

## Integration and performance
The repository runner downsamples to 640x360, computes Farneback flow every other frame, and records PySceneDetect cut intervals. It samples a proxy and is unsuitable for fine finger contact certification. Measure decode/flow time and memory on target files; stream one clip at a time. Preserve the baseline media unchanged. If OpenCV is absent, FFprobe, FFmpeg frame extraction, and manual review remain available; skip this optional branch explicitly.

## Actual benchmark and evidence
OpenCV 5.1.0.95 headless was installed only in `/tmp/skill2d-a05-qa` using Python 3.12 because system Python 3.9 cannot install current PySceneDetect. `benchmarks/video_motion_audit.py` compared baseline/enhanced T01, T08 and T10 and saved `benchmarks/logs/opencv-pyscenedetect-comparison.json`. T08 median per-frame motion stayed very low in both, while its 95th percentile of local flow decreased from 34.195 to 10.377 proxy pixels after softening the near-black opening. This is an encoding/motion diagnostic only; no acting or naturalness conclusion follows. No model or render dependency was added.

## License and references
OpenCV 4.5+ is Apache-2.0; exact build and bundled codecs/models need separate review. References: [official license](https://opencv.org/license/), [OpenCV documentation](https://docs.opencv.org/), and [Farneback optical flow API](https://docs.opencv.org/4.x/dc/d6b/group__video__track.html).

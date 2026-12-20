#!/usr/bin/env python3
"""Technical motion/cut diagnostics using OpenCV and PySceneDetect.

These measurements can flag edits or temporal anomalies; they cannot grade acting,
naturalness, composition, or story quality. Keep the original encoded video intact.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from scenedetect import ContentDetector, SceneManager, open_video


def analyse(path: Path, sample_step: int = 2) -> dict:
    video = open_video(str(path))
    manager = SceneManager()
    manager.add_detector(ContentDetector(threshold=27.0, min_scene_len=1))
    manager.detect_scenes(video=video, show_progress=False)
    scenes = manager.get_scene_list()

    cap = cv2.VideoCapture(str(path))
    fps = cap.get(cv2.CAP_PROP_FPS)
    count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    prev = None
    frame_index = 0
    flow_rows: list[dict] = []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        if frame_index % sample_step:
            frame_index += 1
            continue
        small = cv2.resize(frame, (640, 360), interpolation=cv2.INTER_AREA)
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        if prev is not None:
            flow = cv2.calcOpticalFlowFarneback(
                prev, gray, None, pyr_scale=0.5, levels=3, winsize=19,
                iterations=3, poly_n=5, poly_sigma=1.2, flags=0,
            )
            magnitude = np.linalg.norm(flow, axis=2)
            flow_rows.append({
                "frame": frame_index,
                "time_seconds": round(frame_index / fps, 4),
                "median_px_per_sample": round(float(np.median(magnitude)), 4),
                "p95_px_per_sample": round(float(np.percentile(magnitude, 95)), 4),
                "p99_px_per_sample": round(float(np.percentile(magnitude, 99)), 4),
            })
        prev = gray
        frame_index += 1
    cap.release()
    medians = np.array([r["median_px_per_sample"] for r in flow_rows])
    p95s = np.array([r["p95_px_per_sample"] for r in flow_rows])
    return {
        "file": str(path),
        "opencv_version": cv2.__version__,
        "pyscenedetect_version": __import__("scenedetect").__version__,
        "width": width,
        "height": height,
        "fps": fps,
        "frame_count": count,
        "duration_seconds": count / fps if fps else None,
        "scene_boundaries": [
            {"start_frame": int(start.get_frames()), "end_frame": int(end.get_frames())}
            for start, end in scenes
        ],
        "optical_flow_sample_step_frames": sample_step,
        "flow_summary": {
            "sampled_pairs": len(flow_rows),
            "median_of_frame_medians_px": round(float(np.median(medians)), 4) if len(medians) else None,
            "p95_of_frame_medians_px": round(float(np.percentile(medians, 95)), 4) if len(medians) else None,
            "p95_of_frame_p95_px": round(float(np.percentile(p95s, 95)), 4) if len(p95s) else None,
            "units": "pixels at 640x360 proxy resolution per sampled pair; not normalized for camera or content",
        },
        "frame_samples": flow_rows,
        "interpretation_limit": "technical motion/cut diagnostics only; no artistic or naturalness conclusion",
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("videos", nargs="+", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--sample-step", type=int, default=2)
    args = parser.parse_args()
    result = {"runs": [analyse(path, args.sample_step) for path in args.videos]}
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2) + "\n")
    print(json.dumps({"output": str(args.output), "runs": len(result["runs"])}, indent=2))


if __name__ == "__main__":
    main()

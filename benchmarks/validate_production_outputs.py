#!/usr/bin/env python3
"""Technical regression checks for local T01-T10 Remotion artifacts."""
import json
import argparse
import subprocess
import sys
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--suffix", default="final", help="artifact suffix, e.g. final or enhanced-v2")
parser.add_argument("--output", default="production-regression.json")
args = parser.parse_args()

root = Path(__file__).resolve().parents[1]
out = root / "a05-production" / "out"
expected = {
    **{f"T{i:02d}": (192, i in (9, 10)) for i in range(1, 8)},
    "T08": (216, False),
    "T09": (192, True),
    "T10": (1200, True),
}
report = []
failed = False
for comp, (frames, audio_expected) in expected.items():
    path = out / f"{comp}-{args.suffix}.mp4"
    item = {"id": comp, "path": str(path), "exists": path.is_file()}
    if not item["exists"]:
        failed = True
        item["status"] = "FAIL missing artifact"
        report.append(item)
        continue
    probe = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)
    ]))
    video = next((s for s in probe["streams"] if s["codec_type"] == "video"), None)
    audio = next((s for s in probe["streams"] if s["codec_type"] == "audio"), None)
    decode = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "null", "-"], capture_output=True, text=True)
    ok = bool(video and video["codec_name"] == "h264" and video["width"] == 1920 and video["height"] == 1080 and video["avg_frame_rate"] == "24/1" and int(video.get("nb_frames", -1)) == frames and bool(audio) == audio_expected and decode.returncode == 0)
    item.update({"bytes": path.stat().st_size, "video_frames": int(video.get("nb_frames", -1)) if video else None,
                 "audio_present": bool(audio), "audio_codec": audio.get("codec_name") if audio else None,
                 "decode_exit": decode.returncode, "status": "PASS" if ok else "FAIL"})
    report.append(item)
    failed |= not ok
summary = root / "benchmarks" / "logs" / args.output
summary.parent.mkdir(parents=True, exist_ok=True)
summary.write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
sys.exit(1 if failed else 0)

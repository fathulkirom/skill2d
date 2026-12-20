# Minimal Remotion 4.0.550 reproductions

This directory removes the 50-skill repository integration surface from the first reproduction pass. It includes standalone JavaScript and TypeScript/TSX roots, local SVG/WAV assets, and a copy of the full benchmark composition/entry.

Observed on the local Mac mini M4: static, animated, multiple-composition, SVG asset, audio asset, TypeScript/TSX, and copied full-composition renders completed and decoded. Outputs under `out/` are intentionally local and ignored by Git. These successful reproductions show the present setup can render; they do not determine why the earlier root-readiness failure happened.

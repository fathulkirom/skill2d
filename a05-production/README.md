# A05 audiovisual production fixture

This is an isolated Remotion test project and production benchmark source. It is not a new renderer or engine. Remotion 4.0.550 and FFmpeg are the required production foundation. Matter.js and `d3-scale` are optional dependencies used only by matched candidate compositions.

## Run

```sh
npm ci
npm run lint
./scripts/generate_audio.sh
npx remotion render src/index.ts T01 out/T01-final.mp4 --codec=h264
```

Render the suite by iterating T01–T10. `src/index.ts` registers the baseline suite. `src/candidates/index.tsx` registers the two optional candidate variants: `T04-Matter` and `T07-D3`. If a candidate dependency is missing, only the candidate entry is unavailable; the main entry remains renderable.

Source is in `src/Production.tsx`. `scripts/generate_audio.sh` recreates local synthetic WAV beds and cues with FFmpeg; generated WAVs are not committed. Brief, storyboard, direction, and technical acceptance criteria are in `../benchmarks/production/`. Detailed test results and limits are in `../benchmarks/A05_FINAL_ACCEPTANCE.md` and `../benchmarks/REMOTION_RECOVERY.md`.

## Isolated readiness reproducer

`repro-550/` contains standalone JavaScript and TypeScript/TSX smoke projects plus a copy of the full benchmark entry and composition. It checks static/animated/multiple compositions, local SVG, local WAV, and the full composition outside the primary project. These fixtures use the project's pinned Remotion dependencies; they are not evidence of the unresolved original failure's root cause. Reproduction outputs stay in ignored `out/` directories.

## Status

All ten current final MP4s pass FFprobe and full FFmpeg decode. They are kept locally under ignored `out/`. The animation remains below professional acceptance: see the final acceptance report for concrete findings. Do not present render success as artistic signoff.

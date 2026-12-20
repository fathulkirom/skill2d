#!/bin/sh
set -eu
mkdir -p public/audio

# Deterministic local synthetic beds and cues; no external recording/API.
ffmpeg -hide_banner -loglevel error -y -f lavfi -i 'anoisesrc=color=pink:amplitude=0.20:sample_rate=48000:duration=60' -af 'highpass=f=120,lowpass=f=6500,volume=0.42' -ac 2 -c:a pcm_s16le public/audio/rain.wav
ffmpeg -hide_banner -loglevel error -y -f lavfi -i 'aevalsrc=0.24*sin(2*PI*72*t)*exp(-mod(t\,0.48)*11)+0.05*sin(2*PI*110*t)*exp(-mod(t\,0.48)*9):s=48000:d=12' -af 'lowpass=f=650,afade=t=out:st=11:d=1' -ac 2 -c:a pcm_s16le public/audio/steps.wav
ffmpeg -hide_banner -loglevel error -y -f lavfi -i 'aevalsrc=0.24*sin(2*PI*740*t)*exp(-t*8)+0.08*sin(2*PI*1180*t)*exp(-t*11):s=48000:d=1.3' -af 'highpass=f=300,afade=t=out:st=0.18:d=1.12' -ac 2 -c:a pcm_s16le public/audio/cup.wav
ffmpeg -hide_banner -loglevel error -y -f lavfi -i 'aevalsrc=0.055*(sin(2*PI*261.63*t)+0.7*sin(2*PI*329.63*t)+0.55*sin(2*PI*392*t)+0.35*sin(2*PI*523.25*t)):s=48000:d=25' -af 'lowpass=f=2400,afade=t=in:st=0:d=2,afade=t=out:st=22:d=3' -ac 2 -c:a pcm_s16le public/audio/piano.wav

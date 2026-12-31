# A Letter from 2026 — For Suniti (v2)

Studio-quality interactive New Year's Eve letter featuring **Billota** walking in with your letter, **exact audio-clock-synced BTS *Spring Day* lyrics** (using your provided LRC timestamps), and a smooth crossfade into the *Life Goes On* instrumental.

## Project Structure

```text
letter-for-suniti-v2/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── assets/
    └── audio/
        ├── spring-day.mp3                  # Full Spring Day MP3
        └── life-goes-on-instrumental.mp3   # Life Goes On (Instrumental) MP3
```

## What's Fixed in v2
- Replaced the drifting stopwatch (`performance.now()`) with a **true `audio.currentTime` sync loop**, so lyrics never rush ahead or end early.
- Added your exact timestamped Korean lyrics + English translations from your LRC file (`00:53.56` → `02:03.92+`).
- Added a subtle **lyric progress bar** and **live equalizer bars** in the floating audio HUD.
- Billota starts at `00:53.56` (`허공을 떠도는 작은 먼지처럼`) and arrives gracefully at `01:28.60` (`얼마나 기다려야`).

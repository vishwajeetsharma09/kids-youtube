# Video Engine, Browser Research & Local Dashboard

## Self-Contained Video Engine (`./tech-shorts`)

- **Voice Generation (`scripts/make-voice.mjs`):** Uses local `kokoro-js` (`af_heart`, `onnx-community/Kokoro-82M-v1.0-ONNX` quantized `q8`) at `0.96x` storyteller speed, caching model weights inside `.cache/tools/kokoro-models/`. Emits 24 kHz mono PCM WAV (`public/audio/<ep>-voice.wav`) plus word-level timings (`src/timing/<ep>.json`).
- **Audio Mixing (`scripts/make-audio.mjs`):** Synthesizes cheerful kids adventure marimba/glockenspiel BGM and sparkle chime / pop SFX, mixed under voiceover via `ffmpeg-static` into `public/audio/<ep>-mix.wav` (mirrored to `outputs/audio/`).
- **Compositions (`src/lib/SceneShell.tsx`, `src/ep/*.tsx`):** `1920×1080 @ 30 FPS` widescreen 16:9 kids storybook scenes supporting `storybook-day`, `space-wonder`, `progress`, and `chapters` flags. Artwork stays inside `y = 80..840`; read-along captions render in `y = 855..1035`.
- **Contact Sheet (`scripts/sheet.mjs`):** Renders 36 evenly spaced Remotion still frames into a labeled `1920×1080` (`6×6` at `320×180`) review grid at `tech-shorts/out/review/<ep>.jpg` (mirrored to `outputs/contact-sheets/`).
- **MP4 Render (`scripts/render.mjs`):** Renders H.264 1080p MP4 via Remotion + Chrome to `tech-shorts/out/<ep>-<slug>.mp4` (mirrored to `outputs/videos/`).

## Direct Playwright Browser Research (`lib/research-browser.mjs`)

- Scrapes 7+ minute (`minSeconds: 420`) kids educational & storytelling videos from channel `/videos` tabs and long-form searches (`shortsOnly: false`), filtering out Shorts and short clips under 7 minutes.
- Fetches kid-safe trending science/nature feeds (`fetchTrendingKidsTopics`) with adult/violent keyword filtering.
- Re-grounds numeric view counts deterministically against scraped DOM data.

## Local Dashboard (`http://127.0.0.1:4777`)

Launch with `node agent.mjs dashboard`. Displays all 14 nodes, live run logs, **Dec 31 1M Views goal tracker**, Antigravity token telemetry, Local-Only safety status, contact sheets, MP4 previews, and one-click local approval.

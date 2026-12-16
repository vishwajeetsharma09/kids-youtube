# WonderSprout Kids Studio — Setup Guide

This project runs on **Antigravity CLI (`agy`)**, **Node.js**, **Google Chrome (Playwright)**, and the project-local **`./tech-shorts`** Remotion (1920×1080 @ 30fps) + Kokoro TTS engine inside `<project-root>`.

## 1. Your `.env` Setup (Left for You to Configure)

Copy `.env.example` to `.env` (or edit `.env`) and fill in your YouTube credentials when ready to go live:

1. **YouTube Data API v3 & Analytics API (`YT_API_KEY`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`):**
   - Enable **YouTube Data API v3** and **YouTube Analytics API** in Google Cloud Console.
   - Add OAuth Desktop Client credentials to `.env`.
   - Run `node agent.mjs login` and select your **WonderSprout Kids** YouTube channel.
2. **Unlocking Live Uploads (when ready):**
   - Set `publish.enabled: true` in `config.json`
   - Set `BITSLOGIC_ALLOW_PUBLISH=true` in `.env`
   - Note: `publish.madeForKids` is `true` by default for COPPA compliance.

## 2. Upload Channel Branding to YouTube Studio

Ready-to-upload channel artwork is saved in `assets/`:
- **Profile Picture (`800×800`):** `assets/youtube-channel-logo-800x800.png`
- **Channel Cover Banner (`2560×1440`, `<6MB`):** `assets/youtube-channel-banner-2560x1440.jpg` (or `assets/youtube-channel-banner-2560x1440.png`)

## 3. Verify & Run

```powershell
node agent.mjs status
node agent.mjs dashboard   # http://127.0.0.1:4777
node agent.mjs plan        # dry-run research -> style
node agent.mjs run         # build 2 x 7+ min kids episodes
```

See [`GROWTH_PLAN_1M_DEC.md`](GROWTH_PLAN_1M_DEC.md) for the Dec 13 – Dec 31 1M Views execution plan.

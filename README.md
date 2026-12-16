<div align="center">

![WonderSprout Kids Studio](assets/banner.svg)

<br/>

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Antigravity CLI](https://img.shields.io/badge/Antigravity_CLI-agy_Runtime-38BDF8?style=for-the-badge&logo=google&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-Chrome_Research-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Remotion](https://img.shields.io/badge/Remotion-16%3A9_HD_Engine-818CF8?style=for-the-badge&logo=react&logoColor=white)
![Made For Kids](https://img.shields.io/badge/YouTube-Made_for_Kids_(7%2B_Min)-FF0000?style=for-the-badge&logo=youtube&logoColor=white)

</div>

---

## Overview

**WonderSprout Kids Studio** is a self-contained, automated **Kids Long-Form (7+ Minute) YouTube Creation Pipeline** powered by **Google Antigravity CLI (`agy`)**, **Node.js**, **Playwright Chrome**, and a project-local **Remotion (1920×1080 @ 30fps) + Kokoro TTS** animation engine (`./tech-shorts`).

- **Channel Brand:** `WonderSprout Kids` (`@SproutyKidsTV`)
- **Channel Art Ready in `assets/`:**
  - Cover Banner (`2560×1440`, `<6MB`): [`assets/youtube-channel-banner-2560x1440.jpg`](assets/youtube-channel-banner-2560x1440.jpg) (and [`youtube-channel-banner-2560x1440.png`](assets/youtube-channel-banner-2560x1440.png))
  - Profile Logo (`800×800`): [`assets/youtube-channel-logo-800x800.png`](assets/youtube-channel-logo-800x800.png)
- **Format:** 100% **7+ minute widescreen (1920×1080) kids educational & storybook adventures** (NO Shorts, `shortsOnly: false`, `madeForKids: true`).
- **December Sprint Plan:** See [`GROWTH_PLAN_1M_DEC.md`](GROWTH_PLAN_1M_DEC.md) for the Dec 13 – Dec 31 roadmap to **1,000,000 views**.

> **Setup:** See [`SETUP.md`](SETUP.md) for `.env` setup and YouTube OAuth login instructions.

---

## Pipeline Stages (All 14 Agents)

| # | Agent | What It Does | Runtime / Tooling |
|---|-------|--------------|-------------------|
| 1 | **Research** | Scrapes 7+ min kids educational channels (`/videos` + search, `minSeconds: 420`) and kid-safe science/nature feeds. | Chrome + Playwright / `agy` |
| 2 | **Hooks** | Extracts joyful Wonder/Mystery/Adventure opening hooks into `data/hook-bank.json`. | `agy` (`textOnly`) |
| 3 | **Strategy** | Reviews `data/content-map.json`, `data/lessons.json`, and outliers to pick today's 7+ min episode. | `agy` (`textOnly`) |
| 4 | **Script** | Writes a 5-chapter, 960–1,350 word (7.5–9.5 min) kid-safe story with an interactive quiz & autoplay tease. | `agy` (`textOnly`) |
| 5 | **Fact Check** | Uses `search_web` to verify all science/nature facts and kid-safety; rewrites flagged lines automatically. | `agy` (`factcheck`) |
| 6 | **Style** | Rotates across `storybook-day`, `space-wonder`, and `adventure-chapters`. | Deterministic (`config.json`) |
| 7 | **Video** | Synthesizes warm storyteller Kokoro voice (`af_heart`), cheerful marimba BGM + sparkle SFX, and 1920×1080 TSX scenes. | `./tech-shorts` + `agy` |
| 8 | **Frame Check** | Fresh `agy` session inspects the 16:9 `out/review/<ep>.jpg` contact sheet and renders the HD MP4. | `./tech-shorts` + `agy` |
| 9 | **Cover & Caption** | Generates kid-curious title, timestamped chapters description, SEO tags, and `1920×1080` JPG thumbnail. | `agy` (`textOnly`) + Remotion |
| 10 | **Approval** | Writes `outputs/videos/<ep>-APPROVE.txt` for local review before upload. | Local Folder / UI |
| 11 | **Publish** | Triple-locked in local testing mode; uploads with `selfDeclaredMadeForKids: true` & `categoryId: "27"` once unlocked. | Local Pack / YouTube OAuth |
| 12 | **Reply** | Gracefully skips auto-disabled Made-for-Kids comments or drafts parent/community replies. | `agy` (`textOnly`) |
| 13 | **Analytics** | Tracks Day +3 retention, watch time, and progress toward the **1M Dec Views** target. | YouTube Analytics / Local Stats |
| 14 | **Lesson / Remix** | Generates sequel hooks for winners (`>= 100K` views / `3x`) and trains on top kids channels for underperformers. | `agy` (`textOnly`) |

---

## CLI Commands

| Command | Description |
|---------|-------------|
| `node agent.mjs dashboard` | Launch live dashboard at `http://127.0.0.1:4777` |
| `node agent.mjs status` | Check Antigravity CLI, safety locks, video engine, and keys |
| `node agent.mjs plan` | Run `research` → `style` dry-run (no video render) |
| `node agent.mjs run` | Generate `videosPerRun` (2/day) 7+ min kids episodes |
| `node agent.mjs step <name>` | Run a single stage (`research`, `script`, `video`, `framecheck`, `cover`, `publish`, etc.) |
| `node agent.mjs approve <eNN>` | Approve an episode locally |
| `node agent.mjs tick` | Process pending approvals, analytics, and reply drafts |
| `node agent.mjs login` | Sign in with your YouTube channel Google OAuth after configuring `.env` |
| `node --test tests/*.test.mjs` | Run automated unit, security, browser, video, and dashboard tests |
"# kids-youtube" 

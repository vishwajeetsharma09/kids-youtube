# WonderSprout Kids — 18-Day Sprint to 1,000,000 Views (Dec 13 – Dec 31, 2026)

**Channel Name:** WonderSprout Kids (`@SproutyKidsTV`)  
**Format:** 100% Kids-Only Long-Form 16:9 HD (`1920×1080 @ 30fps`), **7+ Minutes per Episode** (`960–1,350 words`, 5 Chapters, `madeForKids: true`, Category `27` Education)  
**Sprint Window:** **December 13, 2026 → December 31, 2026 (18 Days)**  
**Goal:** **1,000,000 Total Views** by midnight Dec 31, 2026.

---

## 1. The Math Behind 1,000,000 Long-Form Kids Views in 18 Days

Unlike Shorts, long-form kids videos win through **Suggested / Up-Next Autoplay + Holiday Family TV Binge Sessions** (kids watching 2–4 episodes in a row on smart TVs and tablets during December winter break!).

- **Publishing Cadence (Configured in `config.json`):**
  - `videosPerRun: 2` → **2 episodes/day** at **`09:00`** (morning cartoons) and **`16:00`** (after-school / family TV).
  - **18 days × 2 episodes/day = 36 full 7+ minute episodes** live before Dec 31.
- **View Distribution Needed for 1M Views:**
  - 28 baseline episodes × 10K–15K views = **~350,000 views**
  - 6 mid-tier winners × 45K–60K views = **~320,000 views**
  - 2 breakout Suggested/Browse hits × 165K+ views = **~330,000+ views**
  - **Total = 1,000,000+ views** (and huge Watch Time hours: ~55,000–75,000 watch hours!).

---

## 2. How YouTube Kids (`madeForKids: true`) Works — Critical Rules

Because `madeForKids: true` disables personalized ads, notifications, and comments on YouTube, **90%+ of discovery comes from**:
1. **Home / Browse & YouTube Kids Home** (driven by **Thumbnail CTR** + **First 30s Hook**)
2. **Up-Next / Suggested Sidebar Autoplay** (driven by **55%+ Average View Duration** on 7–9 min episodes + **Playlists**)
3. **Search** (parents searching *"science for kids"*, *"dinosaurs for kids 10 minutes"*, *"winter story for kids"*)

**Non-negotiable rules baked into this pipeline:**
- **Zero Shorts (`shortsOnly: false`, `minSeconds: 420`)** — every scraped benchmark and generated episode is **7+ minutes**.
- **5-Chapter Retention Structure** — keeps kids engaged through minute 7+ with an interactive **Chapter 4 Explorer Quiz** (`"Count 1, 2, 3!"`) and a **Chapter 5 Next-Adventure Autoplay Tease**.
- **Playlists** — group episodes manually into 3 YouTube playlists on day 1 (*Dino Mysteries*, *Space Adventures*, *Winter & Animal Wonders*) so autoplay chains your own videos back-to-back!

---

## 3. 18-Day Execution Calendar (Dec 13 – Dec 31, 2026)

### Phase 1: Launch & Seed Library (Dec 13 – Dec 17 · Days 1–5 · 10 Episodes)
*Goal: Establish watch-time history & seed 3 bingeable playlists before school winter holidays peak.*
- **Dec 13 (Today):** Set up `.env` (`YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_API_KEY`), upload `assets/youtube-channel-logo-800x800.png` and `assets/youtube-channel-banner-2560x1440.png` to `@WonderSproutKids`, run `node agent.mjs login`, publish **e01** (*Why Did T-Rex Have Tiny Arms?*) + **e02** (*Inside Saturn's Icy Rings*).
- **Dec 14–15:** Publish **Winter / December Holiday High-Search Topics** (*How Do Snowflakes Get 6 Sides?*, *Where Do Polar Bears Sleep in Winter?*, *How Rainbows Are Born*).
- **Dec 16–17:** Complete 10 episodes across Dinosaurs, Space, Ocean Giants, and Volcanoes. Create 3 playlists and link End-Screen next-video cards inside YouTube Studio.

### Phase 2: Day +3 Analytics & Double-Down (Dec 18 – Dec 23 · Days 6–11 · +12 Episodes = 22 Total)
*Goal: Identify the top 2 winning themes via `node agent.mjs analytics` & `node agent.mjs train` and spin immediate sequels.*
- Run `node agent.mjs tick` twice daily to sync Day +3 retention (`averageViewPercentage`), CTR clues, and automatically trigger `train()` if any episode underperforms.
- Double down on whichever lane hits highest average view duration (e.g., if **Dinosaurs** or **Space** crosses 55%+ retention, generate 3–4 sequel episodes in that exact series so Suggested Autoplay locks onto your channel!).

### Phase 3: Winter Holiday Peak Surge (Dec 24 – Dec 31 · Days 12–18 · +14 Episodes = 36 Total)
*Goal: Capture peak family TV / tablet viewing week (Dec 24–31) with 30-minute weekend/holiday compilations + daily drops.*
- Kids are out of school globally during Dec 24–31 — tablet and smart-TV watch time surges 2x–3x.
- Combine your top 3 performing 7–9 min episodes into **25–30 min "WonderSprout Holiday Mega-Adventure" compilations** in YouTube Studio / Remotion to capture massive 20+ minute session watch time!
- Track daily total toward `1,000,000` in the live dashboard header (`node agent.mjs dashboard`).

---

## 4. Daily Operator Checklist

1. **Morning (`08:00`):** Run `node agent.mjs run` (generates 2 × 7+ min episodes for `09:00` and `16:00` slots).
2. **Review & Approve:** Watch rendered `outputs/videos/<ep>-<slug>.mp4` & thumbnail `outputs/thumbnails/<ep>-cover.jpg`, then run `node agent.mjs approve <ep>` (or click **Approve** in `http://127.0.0.1:4777`).
3. **Publish / Tick:** Run `node agent.mjs tick` (writes upload packs in local-lock mode, or uploads & schedules to YouTube once you configure `.env` and unlock publishing).
4. **Every 3 Days:** Check `Analytics` & `Train` in the dashboard so the viral playbook updates automatically for the next batch!

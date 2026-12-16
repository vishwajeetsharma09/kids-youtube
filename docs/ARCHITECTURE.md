# WonderSprout Kids Studio — Architecture & Agent Execution

## Overview

**WonderSprout Kids Studio** is a self-contained, single-folder Node.js ESM automation pipeline for **7+ minute Kids Educational & Storybook Long-Form YouTube Videos (1920×1080 HD, Made for Kids)**.

Every AI stage executes through the local **Antigravity CLI (`agy`)** via `lib/llm.mjs`.

## Pipeline Architecture (14 Stages)

```text
node agent.mjs run
  ├─ 1. Research      (lib/research-browser.mjs Chrome Playwright 7+ min /videos + search -> Antigravity textOnly scoring)
  ├─ 2. Hooks         (prompts/hooks.md -> data/hook-bank.json & data/content-map.json)
  ├─ 3. Strategy      (prompts/strategy.md -> picks today's 7+ min kids episode)
  ├─ 4. Script        (prompts/script.md -> 48-72 line, 960-1,350 word 5-chapter kids story)
  ├─ 5. Fact Check    (prompts/factcheck.md -> Antigravity search_web accuracy & kid-safety check)
  ├─ 6. Style         (deterministic A/B rotation: storybook-day / space-wonder / adventure-chapters)
  ├─ 7. Video         (Antigravity videoBuild inside ./tech-shorts -> voice, kids BGM/SFX, 16:9 scenes)
  ├─ 8. Frame Check   (fresh Antigravity frameCheck session inspects 16:9 sheet -> fixes -> 1080p MP4 render)
  ├─ 9. Cover+Caption (prompts/caption.md -> metadata, timestamps + 16:9 Remotion thumbnail JPG)
  ├─ 10. Approval     (Folder gate outputs/videos/<ep>-APPROVE.txt or Dashboard)
  └─ 11. Publish      (Triple-locked kill switch -> local upload pack or YouTube upload with madeForKids=true)

node agent.mjs tick
  ├─ Resumes approved runs pending publish
  ├─ 12. Replies      (prompts/reply.md -> gracefully skips auto-disabled Made-for-Kids comments)
  ├─ 13. Analytics    (Day +3 check via YouTube Analytics or data/channel-stats.json toward 1M Dec Goal)
  └─ 14. Remix/Lesson (Hit >=100K/3x -> 3 sequel hooks; Flop -> corpus train + rule in data/lessons.json)
```

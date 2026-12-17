// Direct Playwright Chrome research collector (replaces @playwright/mcp browser control).
// Stores browser profiles in .cache/browser/, screenshots in data/research-shots/, and structured JSON in data/.
import { existsSync, mkdirSync, openSync, closeSync, writeFileSync, readFileSync, unlinkSync, rmSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { CACHE_DIR, DATA_DIR, TEMP_DIR, resolveInsideRoot, assertSafeWritePath, isApprovedExternalExecutable } from "./paths.mjs";

// One Chrome at a time may use the shared YouTube profile (Chrome exits with code 21 when the
// profile is already open). Run research, Analytics' after-flop training and the Train button take
// turns through a lock file; a stale lock from a dead process is cleared.
const pidAlive = (pid) => {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; }
};

async function acquireProfileLock(profileDir, { waitMs = 30 * 60e3, pollMs = 3000, log = console.log } = {}) {
  const lockPath = profileDir + ".lock";
  const started = Date.now();
  let announced = false;
  for (;;) {
    try {
      const fd = openSync(lockPath, "wx");
      writeFileSync(fd, JSON.stringify({ pid: process.pid, at: new Date().toISOString() }));
      closeSync(fd);
      return () => { try { if (JSON.parse(readFileSync(lockPath, "utf8")).pid === process.pid) unlinkSync(lockPath); } catch {} };
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
    }
    let holder = null;
    try { holder = JSON.parse(readFileSync(lockPath, "utf8")); } catch {}
    if (!holder || !pidAlive(holder.pid)) {
      try { unlinkSync(lockPath); } catch {}
      continue;
    }
    if (Date.now() - started > waitMs) return null; // caller falls back to a private profile
    if (!announced) {
      log(`  browser: YouTube profile busy (pid ${holder.pid}), waiting for it to finish...`);
      announced = true;
    }
    await new Promise((r) => setTimeout(r, pollMs));
  }
}

// Launch Chrome on the shared profile under the lock. If the lock can't be had or Chrome still
// refuses the profile, use a throwaway profile for this run instead of failing the whole step.
async function launchYouTubeContext(browserLauncher, profileDir, launchOpts, lockOpts = {}) {
  const release = await acquireProfileLock(profileDir, lockOpts);
  if (release) {
    try {
      const context = await browserLauncher.launchPersistentContext(profileDir, launchOpts);
      return { context, cleanup: release };
    } catch (e) {
      release();
      if (!/closed|exitCode=21|user data directory is already in use|ProcessSingleton/i.test(String(e?.message))) throw e;
      (lockOpts.log || console.log)(`  browser: shared profile unavailable (${String(e.message).split(/\r?\n/)[0]}), using a temporary profile`);
    }
  }
  const tmpDir = `${profileDir}-tmp-${process.pid}-${Date.now()}`;
  mkdirSync(tmpDir, { recursive: true });
  const context = await browserLauncher.launchPersistentContext(tmpDir, launchOpts);
  return { context, cleanup: () => { try { rmSync(tmpDir, { recursive: true, force: true, maxRetries: 3 }); } catch {} } };
}

export function parseViewCount(raw) {
  if (typeof raw === "number" && Number.isFinite(raw)) return Math.round(raw);
  if (!raw || typeof raw !== "string") return null;
  const cleaned = raw.replace(/\u00a0/g, " ").trim();
  // Match forms like "1.2M views", "845K views", "12,340 views", "980 views"
  const m = cleaned.match(/(\d[\d,.]*)\s*([KMB])?(?:\s*views?)?/i);
  if (!m) return null;
  const num = Number(m[1].replace(/,/g, ""));
  if (!Number.isFinite(num)) return null;
  const unit = (m[2] || "").toUpperCase();
  const mult = unit === "B" ? 1e9 : unit === "M" ? 1e6 : unit === "K" ? 1e3 : 1;
  return Math.round(num * mult);
}

export function parseDurationSeconds(raw) {
  if (typeof raw === "number" && Number.isFinite(raw)) return Math.max(0, Math.round(raw));
  if (!raw || typeof raw !== "string") return null;
  const m = raw.trim().match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1] || 0);
  const min = Number(m[2] || 0);
  const sec = Number(m[3] || 0);
  return h * 3600 + min * 60 + sec;
}

export function computeMedian(values) {
  const sorted = [...values].filter((n) => typeof n === "number" && Number.isFinite(n) && n >= 0).sort((a, b) => a - b);
  if (!sorted.length) return 0;
  return sorted[Math.floor(sorted.length / 2)];
}

export function findChromeExecutable() {
  const candidates = [
    process.env.BITSLOGIC_CHROME_BIN,
    process.env.ProgramFiles && join(process.env.ProgramFiles, "Google", "Chrome", "Application", "chrome.exe"),
    process.env["ProgramFiles(x86)"] && join(process.env["ProgramFiles(x86)"], "Google", "Chrome", "Application", "chrome.exe"),
    process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe"),
    ...(process.platform !== "win32" ? [
      "/usr/bin/google-chrome",
      "/usr/bin/google-chrome-stable",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
      "/snap/bin/chromium",
      "/opt/google/chrome/chrome",
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ] : []),
  ].filter(Boolean);

  for (const c of candidates) {
    if (existsSync(c) && isApprovedExternalExecutable(c)) return c;
  }
  return null;
}

function sanitizeFileSlug(text) {
  return String(text || "page")
    .toLowerCase()
    .replace(/^@/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "page";
}

async function dismissConsentIfPresent(page) {
  try {
    const buttons = [
      page.getByRole("button", { name: /reject all/i }).first(),
      page.getByRole("button", { name: /accept all/i }).first(),
    ];
    for (const btn of buttons) {
      if (await btn.isVisible({ timeout: 1500 }).catch(() => false)) {
        await btn.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(800);
        return true;
      }
    }
  } catch {}
  return false;
}

/**
 * Extract video items (long-form 7+ min by default, or Shorts when shortsOnly=true)
 * from a YouTube /videos tab, /shorts tab, or search results page using DOM evaluation.
 */
export async function extractYouTubeItemsFromPage(page, maxItems = 30, opts = {}) {
  const { shortsOnly = false, minSeconds = 0 } = opts;
  return page.evaluate(({ limit, shortsOnlyMode, minSec }) => {
    const items = [];
    const seenUrls = new Set();

    const parseDur = (txt) => {
      const m = String(txt || "").trim().match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})$/);
      if (!m) return null;
      return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
    };

    // Map videoId -> @handle and rich metadata from embedded ytInitialData when available
    const handleByVideoId = new Map();
    const metaByVideoId = new Map();
    try {
      const seenObjs = new Set();
      const walk = (node, depth = 0) => {
        if (!node || typeof node !== "object" || depth > 24 || seenObjs.has(node)) return;
        seenObjs.add(node);
        if (Array.isArray(node)) {
          for (const el of node) walk(el, depth + 1);
          return;
        }
        const vid = node.videoId || node.contentId || node.reelWatchEndpoint?.videoId || node.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId;
        if (vid && typeof vid === "string" && /^[\w-]{8,}$/.test(vid)) {
          const textBlob = JSON.stringify(node);
          if (textBlob.length < 15000) {
            const hm = textBlob.match(/"canonicalBaseUrl":"\/(@[\w.-]+)"/) || textBlob.match(/"text":"(@[\w.-]+)"/);
            if (hm && !handleByVideoId.has(vid)) handleByVideoId.set(vid, hm[1]);

            const vm = textBlob.match(/"(\d[\d,.]*\s*[KMB]?\s*views?)"/i);
            const dm = textBlob.match(/"(\d{1,2}:\d{2}(?::\d{2})?)"/);
            const pm = textBlob.match(/"(\d+\s+(?:minute|minutes|hour|hours|day|days|week|weeks|month|months|year|years)\s+ago)"/i);
            if (!metaByVideoId.has(vid) && (vm || dm || pm)) {
              metaByVideoId.set(vid, {
                viewsText: vm ? vm[1] : "",
                durationText: dm ? dm[1] : "",
                publishedText: pm ? pm[1] : "",
              });
            }
          }
        }
        for (const v of Object.values(node)) {
          if (v && typeof v === "object") walk(v, depth + 1);
        }
      };
      if (window.ytInitialData) walk(window.ytInitialData, 0);
    } catch {}

    const selector = shortsOnlyMode
      ? 'a[href*="/shorts/"], a#video-title'
      : 'a#video-title, a#video-title-link, a.yt-lockup-metadata-view-model__title, a[href*="/watch?v="]';
    const anchors = Array.from(document.querySelectorAll(selector));
    for (const a of anchors) {
      if (items.length >= limit) break;
      if (a.closest("ytd-ad-slot-renderer, ytd-in-feed-ad-layout-renderer, ytd-promoted-sparkles-web-renderer")) continue;
      const href = a.getAttribute("href") || "";
      let videoId = "";
      let fullUrl = "";

      if (shortsOnlyMode) {
        const idMatch = href.match(/\/shorts\/([\w-]{6,})/);
        if (!idMatch) continue;
        videoId = idMatch[1];
        fullUrl = `https://www.youtube.com/shorts/${videoId}`;
      } else {
        if (href.includes("/shorts/")) continue;
        const idMatch = href.match(/[?&]v=([\w-]{6,})/);
        if (!idMatch) continue;
        videoId = idMatch[1];
        fullUrl = `https://www.youtube.com/watch?v=${videoId}`;
      }
      if (seenUrls.has(fullUrl)) continue;

      const card = a.closest(
        "ytd-rich-item-renderer, yt-lockup-view-model, ytm-shorts-lockup-view-model, ytd-reel-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, div[class*='shorts']"
      ) || a.parentElement?.parentElement;

      const rawText = (card?.innerText || a.innerText || "").trim();
      const lines = rawText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

      const ariaLabel = a.getAttribute("aria-label") || "";
      const titleEl = card?.querySelector("#video-title, h3, .yt-lockup-metadata-view-model__title span, .shortsLockupViewModelHostMetadataTitle span, [id*='title']");
      let title = (titleEl?.textContent || a.getAttribute("title") || lines[0] || "").trim();
      if (!title && ariaLabel) title = ariaLabel.split(/\s+-\s+\d/)[0].trim();

      const ytMeta = metaByVideoId.get(videoId) || {};

      // Parse duration badge on long-form cards (e.g. "8:24", "12:05")
      let durationText = "";
      let durationSeconds = null;
      const durCandidates = card
        ? Array.from(card.querySelectorAll("ytd-thumbnail-overlay-time-status-renderer #text, badge-shape .yt-badge-shape__text, span.ytd-thumbnail-overlay-time-status-renderer, span"))
        : [];
      for (const durEl of durCandidates) {
        const parsed = parseDur(durEl.textContent);
        if (parsed !== null) {
          durationText = durEl.textContent.trim();
          durationSeconds = parsed;
          break;
        }
      }
      if (durationSeconds === null) {
        for (const line of lines) {
          const parsed = parseDur(line);
          if (parsed !== null) {
            durationText = line;
            durationSeconds = parsed;
            break;
          }
        }
      }
      if (durationSeconds === null && ytMeta.durationText) {
        const parsed = parseDur(ytMeta.durationText);
        if (parsed !== null) {
          durationText = ytMeta.durationText;
          durationSeconds = parsed;
        }
      }
      if (!shortsOnlyMode && minSec > 0 && durationSeconds !== null && durationSeconds < minSec) {
        continue;
      }

      let viewsText = "";
      let publishedText = "";
      const metaSpans = card
        ? Array.from(card.querySelectorAll("#metadata-line span, yt-content-metadata-view-model span, .yt-content-metadata-view-model__metadata-text")).map((el) => el.textContent?.trim() || "")
        : [];
      const viewCandidates = [...metaSpans, ...lines, ariaLabel, ytMeta.viewsText || "", ytMeta.publishedText || ""];
      for (const line of viewCandidates) {
        if (!line) continue;
        if (!viewsText) {
          const m = line.match(/(\d[\d,.]*\s*[KMB]?\s*views?)/i)
            || (!line.includes(":") && !/\bago\b/i.test(line) ? line.match(/^(?:▷\s*)?(\d[\d,.]*\s*[KMB])\b/i) : null);
          if (m) viewsText = m[1];
        }
        if (!publishedText) {
          const pm = line.match(/\b(\d+\s+(?:minute|minutes|hour|hours|day|days|week|weeks|month|months|year|years)\s+ago)\b/i);
          if (pm) publishedText = pm[1];
        }
      }
      if (!viewsText && ytMeta.viewsText) viewsText = ytMeta.viewsText;
      if (!publishedText && ytMeta.publishedText) publishedText = ytMeta.publishedText;

      let channel = "";
      const chLink = card?.querySelector('a[href^="/@"]');
      if (chLink) {
        const hm = (chLink.getAttribute("href") || "").match(/\/(@[\w.-]+)/);
        if (hm) channel = hm[1];
      }
      if (!channel && handleByVideoId.has(videoId)) {
        channel = handleByVideoId.get(videoId);
      }

      if (title) {
        seenUrls.add(fullUrl);
        items.push({ title, url: fullUrl, viewsText, publishedText, durationText, durationSeconds, channel });
      }
    }
    return items;
  }, { limit: maxItems, shortsOnlyMode: Boolean(shortsOnly), minSec: Number(minSeconds) || 0 });
}

async function resolveChannelHandleForVideo(page, videoUrl) {
  const m = String(videoUrl || "").match(/(?:\/shorts\/|[?&]v=)([\w-]{6,})/);
  if (!m) return "";
  await page.goto(`https://www.youtube.com/watch?v=${m[1]}`, { waitUntil: "domcontentloaded", timeout: 20000 });
  await dismissConsentIfPresent(page);
  await page.waitForTimeout(1000);
  return page.evaluate(() => {
    const html = document.documentElement?.innerHTML || "";
    const link = document.querySelector('ytd-channel-name a[href^="/@"], a.yt-simple-endpoint[href^="/@"]');
    if (link) {
      const hm = (link.getAttribute("href") || "").match(/\/(@[\w.-]+)/);
      if (hm) return hm[1];
    }
    const jm = html.match(/"ownerProfileUrl":"https?:\/\/www\.youtube\.com\/(@[\w.-]+)"/) ||
      html.match(/"canonicalBaseUrl":"\/(@[\w.-]+)"/);
    return jm ? jm[1] : "";
  });
}

async function visitAndExtract(page, url, shotPath, maxItems = 30, scrollSteps = 2, extractOpts = {}) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
  await dismissConsentIfPresent(page);
  await page.waitForSelector("ytd-rich-item-renderer, ytd-video-renderer, yt-lockup-view-model", { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(1600);
  // Scroll gently to trigger lazy tile loading
  for (let i = 0; i < scrollSteps; i++) {
    await page.evaluate(() => window.scrollBy(0, 1000));
    await page.waitForTimeout(800);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);

  const rawItems = await extractYouTubeItemsFromPage(page, maxItems, extractOpts);
  let savedShot = null;
  if (shotPath) {
    const safeShot = assertSafeWritePath(shotPath, { requireSubdir: "data" });
    await page.screenshot({ path: safeShot, fullPage: false });
    savedShot = safeShot;
  }

  const parsed = rawItems.map((it) => ({
    title: it.title,
    url: it.url,
    channel: it.channel || "",
    viewsText: it.viewsText || "",
    publishedText: it.publishedText || "",
    durationText: it.durationText || "",
    durationSeconds: it.durationSeconds ?? parseDurationSeconds(it.durationText),
    recent: /\b(?:minute|minutes|hour|hours|day|days)\s+ago\b/i.test(it.publishedText || ""),
    views: parseViewCount(it.viewsText),
  }));

  return { items: parsed, screenshot: savedShot };
}

/**
 * Fetch today's live kid-safe science, space, nature, and wildlife wonder headlines.
 */
export async function fetchTrendingKidsTopics({ limit = 24 } = {}) {
  const feeds = [
    {
      name: "NASA Science",
      url: "https://science.nasa.gov/feed/",
      take: 6,
    },
    {
      name: "Science News Explores",
      url: "https://www.snexplores.org/feed",
      take: 6,
    },
    {
      name: "Smithsonian Science & Nature",
      url: "https://www.smithsonianmag.com/rss/science-nature/",
      take: 5,
    },
    {
      name: "Google News Science",
      url: "https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=en-US&gl=US&ceid=US:en",
      take: 5,
    },
  ];
  const blockedWords = /\b(murder|kill|death|dead|war|attack|shooting|crash|abuse|drug|suicide|cancer|politics|election|trump|biden|warfare|explosion|terror)\b/i;
  const topics = [];
  const seen = new Set();
  for (const feed of feeds) {
    try {
      const res = await fetch(feed.url, { signal: AbortSignal.timeout(7000) });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = [...xml.matchAll(/<(?:item|entry)>[\s\S]*?<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>[\s\S]*?(?:<(?:pubDate|published|updated)>([\s\S]*?)<\/(?:pubDate|published|updated)>)?[\s\S]*?<\/(?:item|entry)>/g)];
      let taken = 0;
      for (const m of items) {
        const rawTitle = (m[1] || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/<[^>]+>/g, "").trim();
        if (!rawTitle || blockedWords.test(rawTitle) || seen.has(rawTitle.toLowerCase())) continue;
        seen.add(rawTitle.toLowerCase());
        topics.push({ title: rawTitle, source: feed.name, pubDate: (m[2] || "").trim() });
        taken++;
        if (taken >= feed.take || topics.length >= limit) break;
      }
    } catch {}
    if (topics.length >= limit) break;
  }
  return topics;
}

export const fetchTrendingTechTopics = fetchTrendingKidsTopics;

/**
 * Launch Chrome via project-local Playwright and collect YouTube Kids Long-Form (7+ min) research data.
 */
export async function collectYouTubeResearch({
  date,
  myChannel,
  knownChannels = [],
  channelsPerRun = 10,
  searches = [],
  lastN = 25,
  maxDiscover = 6,
  maxPages = 24,
  outlierMultiple = 2.0,
  shortsOnly = false,
  minSeconds = 420,
  showBrowser = false,
  trending = true,
  browserLauncher = chromium,
  visitFn = visitAndExtract,
} = {}) {
  const shotsDir = resolveInsideRoot(join("data", "research-shots", date || "latest"), { requireSubdir: "data" });
  const profileDir = resolveInsideRoot(join(".cache", "browser", "youtube-profile"), { requireSubdir: ".cache" });
  const downloadsDir = resolveInsideRoot(join("temp", "downloads"), { requireSubdir: "temp" });
  mkdirSync(shotsDir, { recursive: true });
  mkdirSync(profileDir, { recursive: true });
  mkdirSync(downloadsDir, { recursive: true });

  const chromePath = findChromeExecutable();
  const launchOpts = {
    headless: !showBrowser,
    viewport: { width: 1280, height: 1000 },
    acceptDownloads: true,
    downloadsPath: downloadsDir,
    args: ["--disable-blink-features=AutomationControlled", "--no-first-run", "--no-default-browser-check"],
    ...(chromePath ? { executablePath: chromePath } : { channel: "chrome" }),
  };

  let context;
  let releaseProfile = () => {};
  const shots = [];
  const warnings = [];
  let pageCount = 0;
  const tabSuffix = shortsOnly ? "shorts" : "videos";
  const extractOpts = { shortsOnly, minSeconds };

  try {
    ({ context, cleanup: releaseProfile } = await launchYouTubeContext(browserLauncher, profileDir, launchOpts));
    const page = context.pages()[0] || await context.newPage();

    // Step 0: Own channel long-form videos
    let ownShorts = [];
    if (myChannel && pageCount < maxPages) {
      pageCount++;
      const handle = myChannel.startsWith("@") ? myChannel : `@${myChannel}`;
      try {
        const res = await visitFn(
          page,
          `https://www.youtube.com/${handle}/${tabSuffix}`,
          join(shotsDir, "00-our-channel.png"),
          lastN,
          2,
          extractOpts
        );
        shots.push(res.screenshot);
        ownShorts = res.items.filter((x) => typeof x.views === "number");
        if (!ownShorts.length) warnings.push(`No parseable video metrics extracted for own channel ${handle}.`);
      } catch (e) {
        warnings.push(`Own channel ${handle} failed: ${e.message}`);
      }
    }

    // Step 1: Rotate across seeded + discovered kids channels while reserving budget for search queries
    const channelsChecked = [];
    const candidateOutliers = [];
    const checkedHandles = new Set();
    const dedupedKnown = [];
    const seenKnown = new Set();
    for (const h of knownChannels) {
      const normalized = h.startsWith("@") ? h : `@${h}`;
      const low = normalized.toLowerCase();
      if (!seenKnown.has(low)) {
        seenKnown.add(low);
        dedupedKnown.push(normalized);
      }
    }
    const seedHash = String(date || "").split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const channelCap = Math.max(1, Number(channelsPerRun) || dedupedKnown.length || 1);
    const rotated = dedupedKnown.length > channelCap
      ? Array.from({ length: channelCap }, (_, idx) => dedupedKnown[(seedHash + idx) % dedupedKnown.length])
      : dedupedKnown;
    const searchReserve = Math.min(searches.length, Math.max(2, Math.floor(maxPages / 3)));

    for (let i = 0; i < rotated.length && pageCount < Math.max(1, maxPages - searchReserve); i++) {
      const handle = rotated[i];
      const normHandle = handle.toLowerCase();
      if (checkedHandles.has(normHandle)) continue;
      checkedHandles.add(normHandle);
      pageCount++;

      try {
        const shotFile = join(shotsDir, `${String(i + 1).padStart(2, "0")}-${sanitizeFileSlug(handle)}.png`);
        const res = await visitFn(page, `https://www.youtube.com/${handle}/${tabSuffix}`, shotFile, lastN, 2, extractOpts);
        shots.push(res.screenshot);
        const valid = res.items.filter((x) => typeof x.views === "number");
        const med = computeMedian(valid.map((x) => x.views));
        channelsChecked.push({ handle, shortsSeen: valid.length, videosSeen: valid.length, median: med });
        if (med >= 50) {
          for (const v of valid) {
            if (v.views >= med * outlierMultiple) {
              candidateOutliers.push({
                title: v.title,
                url: v.url,
                channel: handle,
                views: v.views,
                durationText: v.durationText || "",
                durationSeconds: v.durationSeconds ?? null,
                channelNormal: med,
                multiple: +(v.views / med).toFixed(1),
              });
            }
          }
        }
      } catch (e) {
        warnings.push(`Channel ${handle} failed: ${e.message}`);
      }
    }

    // Step 2: Search queries -> discover high-view 7+ min kids videos & channels
    const searchHits = [];
    const discoveredCandidates = new Map();

    for (let i = 0; i < searches.length && pageCount < maxPages; i++) {
      const q = searches[i];
      pageCount++;
      try {
        const shotFile = join(shotsDir, `search-${String(i + 1).padStart(2, "0")}-${sanitizeFileSlug(q)}.png`);
        const querySuffix = shortsOnly ? " shorts" : "";
        const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(q + querySuffix)}`;
        const res = await visitFn(page, url, shotFile, 20, 2, extractOpts);
        shots.push(res.screenshot);
        for (const item of res.items) {
          searchHits.push({ ...item, searchQuery: q });
          if (item.channel && !checkedHandles.has(item.channel.toLowerCase()) && !discoveredCandidates.has(item.channel.toLowerCase())) {
            discoveredCandidates.set(item.channel.toLowerCase(), {
              handle: item.channel,
              sampleTitle: item.title,
              sampleViews: item.views || 0,
              query: q,
            });
          }
        }
      } catch (e) {
        warnings.push(`Search "${q}" failed: ${e.message}`);
      }
    }

    // Resolve handles for top high-view search videos lacking @handle on card
    if (discoveredCandidates.size < maxDiscover && visitFn === visitAndExtract) {
      const unresolved = [...searchHits]
        .filter((item) => !item.channel && (item.views || 0) >= 5000)
        .sort((a, b) => (b.views || 0) - (a.views || 0))
        .slice(0, maxDiscover * 2);

      for (const item of unresolved) {
        if (discoveredCandidates.size >= maxDiscover || pageCount >= maxPages) break;
        pageCount++;
        try {
          const handle = await resolveChannelHandleForVideo(page, item.url);
          if (handle) {
            item.channel = handle;
            if (!checkedHandles.has(handle.toLowerCase()) && !discoveredCandidates.has(handle.toLowerCase())) {
              discoveredCandidates.set(handle.toLowerCase(), {
                handle,
                sampleTitle: item.title,
                sampleViews: item.views || 0,
                query: item.searchQuery,
              });
            }
          }
        } catch (e) {
          warnings.push(`Handle resolve for ${item.url} failed: ${e.message}`);
        }
      }
    }

    // Visit top discovered channels up to maxDiscover & maxPages
    const topDiscover = [...discoveredCandidates.values()]
      .sort((a, b) => b.sampleViews - a.sampleViews)
      .slice(0, maxDiscover);

    const discoveredChecked = [];
    for (let i = 0; i < topDiscover.length && pageCount < maxPages; i++) {
      const d = topDiscover[i];
      checkedHandles.add(d.handle.toLowerCase());
      pageCount++;
      try {
        const shotFile = join(shotsDir, `discover-${String(i + 1).padStart(2, "0")}-${sanitizeFileSlug(d.handle)}.png`);
        const res = await visitFn(page, `https://www.youtube.com/${d.handle}/${tabSuffix}`, shotFile, lastN, 2, extractOpts);
        shots.push(res.screenshot);
        const valid = res.items.filter((x) => typeof x.views === "number");
        const med = computeMedian(valid.map((x) => x.views));
        channelsChecked.push({ handle: d.handle, shortsSeen: valid.length, videosSeen: valid.length, median: med });
        discoveredChecked.push({ handle: d.handle, sampleTitle: d.sampleTitle, median: med, shortsSeen: valid.length, videosSeen: valid.length });
        if (med >= 50) {
          for (const v of valid) {
            if (v.views >= med * outlierMultiple) {
              candidateOutliers.push({
                title: v.title,
                url: v.url,
                channel: d.handle,
                views: v.views,
                durationText: v.durationText || "",
                durationSeconds: v.durationSeconds ?? null,
                channelNormal: med,
                multiple: +(v.views / med).toFixed(1),
              });
            }
          }
        }
      } catch (e) {
        warnings.push(`Discovered channel ${d.handle} failed: ${e.message}`);
      }
    }

    const trendingTopics = trending && visitFn === visitAndExtract ? await fetchTrendingKidsTopics() : [];
    const sortedSearchHits = [...searchHits]
      .sort((a, b) => (Number(Boolean(b.recent)) - Number(Boolean(a.recent))) || ((b.views || 0) - (a.views || 0)))
      .slice(0, 30);

    return {
      date,
      pagesVisited: pageCount,
      ownShorts,
      ownVideos: ownShorts,
      channelsChecked,
      candidateOutliers: candidateOutliers.sort((a, b) => b.multiple - a.multiple),
      discoveredChecked,
      searchHits: sortedSearchHits,
      trendingTopics,
      shots,
      warnings,
      chromeExecutable: chromePath || "playwright-chrome-channel",
    };
  } finally {
    if (context) await context.close().catch(() => {});
    releaseProfile();
  }
}

/**
 * Wide training crawl: scans long-form kids educational & storytelling channels (7+ min)
 * to extract viral patterns when diagnosing underperformers or running manual training.
 */
export async function collectChannelCorpusTraining({
  knownChannels = [],
  searches = [],
  maxSearchPages = 16,
  maxChannelsToInspect = 28,
  shortsOnly = false,
  minSeconds = 420,
  showBrowser = false,
  browserLauncher = chromium,
  visitFn = visitAndExtract,
} = {}) {
  const profileDir = resolveInsideRoot(join(".cache", "browser", "youtube-profile"), { requireSubdir: ".cache" });
  const downloadsDir = resolveInsideRoot(join("temp", "downloads"), { requireSubdir: "temp" });
  mkdirSync(profileDir, { recursive: true });
  mkdirSync(downloadsDir, { recursive: true });

  const chromePath = findChromeExecutable();
  const launchOpts = {
    headless: !showBrowser,
    viewport: { width: 1280, height: 1000 },
    acceptDownloads: true,
    downloadsPath: downloadsDir,
    args: ["--disable-blink-features=AutomationControlled", "--no-first-run", "--no-default-browser-check"],
    ...(chromePath ? { executablePath: chromePath } : { channel: "chrome" }),
  };

  let context;
  let releaseProfile = () => {};
  const allShorts = new Map();
  const discoveredHandles = new Map();
  const channelsChecked = [];
  const warnings = [];
  const tabSuffix = shortsOnly ? "shorts" : "videos";
  const extractOpts = { shortsOnly, minSeconds };

  try {
    ({ context, cleanup: releaseProfile } = await launchYouTubeContext(browserLauncher, profileDir, launchOpts));
    const page = context.pages()[0] || await context.newPage();

    // 1. Wide search sweep across long-form kids educational/adventure queries
    for (let i = 0; i < Math.min(searches.length, maxSearchPages); i++) {
      const q = searches[i];
      try {
        const querySuffix = shortsOnly ? " shorts" : "";
        const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(q + querySuffix)}`;
        const res = await visitFn(page, url, null, 45, 3, extractOpts);
        for (const item of res.items) {
          if (!allShorts.has(item.url)) allShorts.set(item.url, { ...item, searchQuery: q });
          if (item.channel && !discoveredHandles.has(item.channel.toLowerCase())) {
            discoveredHandles.set(item.channel.toLowerCase(), {
              handle: item.channel,
              sampleTitle: item.title,
              sampleViews: item.views || 0,
              query: q,
            });
          }
        }
      } catch (e) {
        warnings.push(`Train search "${q}" failed: ${e.message}`);
      }
    }

    // Resolve handles from highest-viewed search hits that lacked handle on card
    if (visitFn === visitAndExtract) {
      const topUnresolved = [...allShorts.values()]
        .filter((x) => !x.channel && (x.views || 0) >= 50000)
        .sort((a, b) => (b.views || 0) - (a.views || 0))
        .slice(0, 12);
      for (const item of topUnresolved) {
        try {
          const handle = await resolveChannelHandleForVideo(page, item.url);
          if (handle) {
            item.channel = handle;
            if (!discoveredHandles.has(handle.toLowerCase())) {
              discoveredHandles.set(handle.toLowerCase(), {
                handle,
                sampleTitle: item.title,
                sampleViews: item.views || 0,
                query: item.searchQuery,
              });
            }
          }
        } catch {}
      }
    }

    // 2. Merge seeded + discovered handles and inspect up to maxChannelsToInspect
    const targetHandles = [];
    const seen = new Set();
    for (const h of [...knownChannels, ...[...discoveredHandles.values()].sort((a, b) => b.sampleViews - a.sampleViews).map((d) => d.handle)]) {
      const norm = h.startsWith("@") ? h : `@${h}`;
      const low = norm.toLowerCase();
      if (!seen.has(low)) {
        seen.add(low);
        targetHandles.push(norm);
      }
      if (targetHandles.length >= maxChannelsToInspect) break;
    }

    for (const handle of targetHandles) {
      try {
        const res = await visitFn(page, `https://www.youtube.com/${handle}/${tabSuffix}`, null, 30, 2, extractOpts);
        const valid = res.items.filter((x) => typeof x.views === "number");
        const med = computeMedian(valid.map((x) => x.views));
        channelsChecked.push({ handle, shortsSeen: valid.length, videosSeen: valid.length, median: med });
        for (const v of valid) {
          const mult = med >= 50 ? +(v.views / med).toFixed(1) : 1;
          allShorts.set(v.url, { ...v, channel: handle, channelNormal: med, multiple: mult });
        }
      } catch (e) {
        warnings.push(`Train channel ${handle} failed: ${e.message}`);
      }
    }

    const viralShorts = [...allShorts.values()]
      .filter((v) => typeof v.views === "number" && v.views >= 1000)
      .sort((a, b) => ((b.multiple || 1) * Math.log10((b.views || 10) + 10)) - ((a.multiple || 1) * Math.log10((a.views || 10) + 10)))
      .slice(0, 60);

    return {
      scannedShortsCount: allShorts.size,
      scannedVideosCount: allShorts.size,
      channelsCount: channelsChecked.length + discoveredHandles.size,
      channelsChecked,
      discoveredChannels: [...discoveredHandles.values()].sort((a, b) => b.sampleViews - a.sampleViews).slice(0, 40),
      viralShorts,
      viralVideos: viralShorts,
      warnings,
    };
  } finally {
    if (context) await context.close().catch(() => {});
    releaseProfile();
  }
}

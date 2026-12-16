import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { EpisodeTiming, LineTiming, ScriptEntry, StyleFlags } from "../types.ts";
import { toShownText } from "./timing.ts";

interface SceneShellProps {
  episode: string;
  script: ScriptEntry;
  timing: EpisodeTiming;
  flags?: StyleFlags;
  hasAudio?: boolean;
  audioFile?: string;
  renderScene: (ctx: {
    lineIndex: number;
    line: LineTiming;
    sceneTime: number;
    sceneDuration: number;
    globalTime: number;
    neon: boolean;
    chapterIndex: number;
  }) => React.ReactNode;
}

const CHAPTER_LABELS = [
  "Chapter 1 · Big Mystery",
  "Chapter 2 · Adventure Time",
  "Chapter 3 · Science Secret",
  "Chapter 4 · Explorer Quiz",
  "Chapter 5 · Wonder Takeaway",
];

export const SceneShell: React.FC<SceneShellProps> = ({
  episode,
  script,
  timing,
  flags = {},
  hasAudio = true,
  audioFile,
  renderScene,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const globalTime = frame / fps;
  const neon = !!flags.neon;

  const lines = timing.lines;
  let activeIdx = 0;
  for (let i = 0; i < lines.length; i++) {
    if (globalTime >= lines[i].s) activeIdx = i;
  }
  const activeLine = lines[activeIdx];
  const nextStart = lines[activeIdx + 1]?.s ?? timing.duration ?? (activeLine?.e ?? 1);
  const sceneTime = Math.max(0, globalTime - (activeLine?.s ?? 0));
  const sceneDuration = Math.max(0.5, nextStart - (activeLine?.s ?? 0));

  const chapterIndex = Math.min(4, Math.floor((activeIdx / Math.max(1, lines.length)) * 5));
  const accent = neon ? "#38bdf8" : "#4ade80";
  const accent2 = neon ? "#f472b6" : "#fde047";
  const bg = neon ? "#0f172a" : "#0c4a6e";

  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames - 1)) * 100));
  const totalSec = timing.duration || durationInFrames / Math.max(1, fps);
  const gentleZoom = interpolate(sceneTime, [0, sceneDuration], [1.0, 1.028], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const nextCtaReveal = interpolate(
    globalTime,
    [Math.max(0, totalSec - 10), Math.max(0.5, totalSec - 8.5)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Group words into easy-to-read 5-6 word storybook caption chunks for kids ages 4-10
  const rawWords = activeLine?.words?.length
    ? activeLine.words
    : toShownText(activeLine?.text || script.title)
        .split(/\s+/)
        .map((word) => ({ word, spoken: word, s: 0, e: 999 }));
  const chunks: typeof rawWords[] = [];
  for (let i = 0; i < rawWords.length; i += 6) {
    const rem = rawWords.length - i;
    if (rem === 7) {
      chunks.push(rawWords.slice(i, i + 4), rawWords.slice(i + 4, i + 7));
      break;
    }
    chunks.push(rawWords.slice(i, i + 6));
  }
  const activeChunk =
    chunks.find((ch) => globalTime >= ch[0].s && globalTime <= ch[ch.length - 1].e) ||
    chunks.find((ch) => globalTime < ch[0].s) ||
    chunks[chunks.length - 1] ||
    [];

  void episode;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        color: "#ffffff",
        fontFamily: '"Segoe UI", "Nunito", "Inter", system-ui, sans-serif',
        overflow: "hidden",
      }}
    >
      {hasAudio && audioFile ? <Audio src={staticFile(audioFile)} /> : null}

      {/* Top storybook progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: flags.progress ? 10 : 7,
          backgroundColor: "rgba(255,255,255,0.18)",
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${accent}, ${accent2})`,
          }}
        />
      </div>

      {/* Chapter badge (top-left, safe above artwork) */}
      <div
        style={{
          position: "absolute",
          top: 22,
          left: 32,
          zIndex: 28,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.72)",
          border: `2px solid ${accent2}`,
          fontSize: 22,
          fontWeight: 800,
          color: "#fef08a",
          pointerEvents: "none",
        }}
      >
        <span>✨</span>
        <span>{CHAPTER_LABELS[chapterIndex]}</span>
      </div>

      {/* Brand watermark pill (top-right) */}
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 32,
          zIndex: 28,
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.72)",
          border: `2px solid ${accent}`,
          fontSize: 20,
          fontWeight: 800,
          color: "#bbf7d0",
          pointerEvents: "none",
        }}
      >
        🌱 WonderSprout Kids
      </div>

      {/* Full-bleed 1920x1080 widescreen animated stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          transform: `scale(${gentleZoom.toFixed(4)})`,
          transformOrigin: "center 45%",
        }}
      >
        {activeLine
          ? renderScene({
              lineIndex: activeIdx,
              line: activeLine,
              sceneTime,
              sceneDuration,
              globalTime,
              neon,
              chapterIndex,
            })
          : null}
      </div>

      {/* Warm bottom caption backdrop gradient for crisp kid-friendly readability */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 245,
          background: "linear-gradient(to top, rgba(2, 6, 23, 0.78) 0%, rgba(2, 6, 23, 0.42) 60%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 18,
        }}
      />

      {/* Read-along Kids Story Captions (y = 855..1035) */}
      <div
        style={{
          position: "absolute",
          top: 855,
          left: 140,
          right: 140,
          height: 185,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          pointerEvents: "none",
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px 18px",
            backgroundColor: "rgba(15, 23, 42, 0.58)",
            padding: "14px 32px",
            borderRadius: 28,
            border: "2px solid rgba(255,255,255,0.22)",
          }}
        >
          {activeChunk.map((w, idx) => {
            const active = globalTime >= w.s && globalTime <= w.e;
            return (
              <span
                key={`${activeIdx}-${w.s}-${idx}`}
                style={{
                  display: "inline-block",
                  fontSize: 44,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  color: active ? "#fde047" : "#ffffff",
                  transform: active ? "scale(1.08)" : "scale(1)",
                  WebkitTextStroke: "2px rgba(2, 6, 23, 0.9)",
                  paintOrder: "stroke fill",
                  textShadow: "0 4px 12px rgba(0,0,0,0.65)",
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      </div>

      {/* Gentle Next-Episode Autoplay Preview pill in final 10s */}
      {nextCtaReveal > 0.02 ? (
        <div
          style={{
            position: "absolute",
            top: 785,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: nextCtaReveal,
            pointerEvents: "none",
            zIndex: 28,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(6, 78, 59, 0.92)",
              border: "3px solid #fde047",
              fontSize: 24,
              fontWeight: 800,
              color: "#fef08a",
            }}
          >
            <span>🚀</span>
            <span>More WonderSprout Adventures Coming Up Next!</span>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

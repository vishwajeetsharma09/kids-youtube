import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SceneShell } from "../lib/SceneShell.tsx";
import { at, clamp01 } from "../lib/timing.ts";
import type { EpisodeDef, EpisodeProps } from "../types.ts";

function pop(fps: number, sceneTime: number, startSec: number): number {
  if (sceneTime < startSec) return 0;
  return spring({
    frame: Math.max(0, Math.round((sceneTime - startSec) * fps)),
    fps,
    config: { damping: 12, stiffness: 150 },
  });
}

function getBeatBadge(lineIndex: number): { title: string; value: string } {
  if (lineIndex <= 5) {
    return {
      title: "🌋 VOLCANO ADVENTURE · 5 CHAPTERS",
      value: lineIndex === 5 ? "COUNTDOWN: 3 · 2 · 1 · DIVE!" : "WHAT'S COOKING UNDERGROUND?",
    };
  }
  if (lineIndex <= 9) {
    return {
      title: "🍑 EARTH'S CRUST · ROCKY SKIN",
      value: lineIndex <= 6 ? "ROOTS · WORMS · MOLE TUNNELS" : "30-MILE PUZZLE-PIECE PLATES!",
    };
  }
  if (lineIndex <= 14) {
    return {
      title: "🍪 TECTONIC PLATES & MANTLE",
      value: lineIndex <= 11 ? "GRAHAM CRACKERS ON PUDDING!" : "WARM STRETCHY ROCK LAYER",
    };
  }
  if (lineIndex <= 19) {
    return {
      title: "✨ CRYSTAL CAVE & MAGMA KITCHEN",
      value: lineIndex <= 16 ? "PLATES PART · ROCK MELTS!" : "GLOWING TANGERINE CHAMBER!",
    };
  }
  if (lineIndex <= 25) {
    return {
      title: "🍯 SCIENCE SECRET · MAGMA",
      value: lineIndex <= 22 ? "2,000°F · THICK LIKE HONEY!" : "TRAPPED GAS BUBBLES RISE!",
    };
  }
  if (lineIndex <= 31) {
    return {
      title: "🫧 FIZZY SODA CHIMNEY RIDE",
      value: lineIndex <= 28 ? "BUBBLES GROW BIGGER & LIFT!" : "EARTH'S NATURAL SAFETY VALVE!",
    };
  }
  if (lineIndex <= 34) {
    return {
      title: "🔥 MAGMA BECOMES LAVA!",
      value: "UNDERGROUND = MAGMA · AIR = LAVA",
    };
  }
  if (lineIndex <= 42) {
    return {
      title: "🌟 VOLCANO EXPLORER QUIZ!",
      value: "COUNT 1 · 2 · 3 WITH SPROUTY!",
    };
  }
  if (lineIndex <= 48) {
    return {
      title: "🌺 VOLCANOES BUILD GREEN LAND!",
      value: lineIndex <= 43 ? "HAWAII BUILT BY LAVA!" : "RICH SOIL · FERNS & FLOWERS!",
    };
  }
  return {
    title: "🌊 NEXT ADVENTURE PREVIEW",
    value: "SUBMARINE VOLCANOES & ISLANDS!",
  };
}

const SproutyVolcanoExplorer: React.FC<{
  x: number;
  y: number;
  scale?: number;
  waveAngle?: number;
  inSub?: boolean;
  sparklePulse: number;
  blink?: boolean;
}> = ({ x, y, scale = 1, waveAngle = 0, inSub = true, sparklePulse, blink = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {inSub ? (
      <g>
        {/* Magma-Bubble Submarine Outer Hull */}
        <ellipse cx="0" cy="18" rx="195" ry="158" fill="url(#subBubble)" stroke="#38bdf8" strokeWidth="6" />
        {/* Top periscope / crystal dome fin */}
        <rect x="-24" y="-168" width="48" height="36" rx="14" fill="#f59e0b" stroke="#92400e" strokeWidth="5" />
        <circle cx="0" cy="-168" r="18" fill="#fef08a" opacity={0.8 + 0.2 * sparklePulse} />
        {/* Submarine headlights */}
        <path
          d="M 188 18 L 320 -45 L 320 85 Z"
          fill="url(#headlightBeam)"
          opacity={0.45 + 0.2 * sparklePulse}
        />
        <circle cx="184" cy="18" r="22" fill="#fde047" stroke="#b45309" strokeWidth="4" />
        {/* Side bumper ring */}
        <ellipse cx="0" cy="82" rx="185" ry="38" fill="#f97316" stroke="#9a3412" strokeWidth="5" />
        <circle cx="-95" cy="82" r="12" fill="#fef08a" />
        <circle cx="0" cy="82" r="12" fill="#fef08a" />
        <circle cx="95" cy="82" r="12" fill="#fef08a" />
        {/* Specular bubble shine */}
        <ellipse cx="-78" cy="-76" rx="46" ry="18" transform="rotate(-26 -78 -76)" fill="#ffffff" opacity={0.55} />
      </g>
    ) : null}

    {/* Sprouty's sprout leaves */}
    <path d="M 0 -105 Q -46 -170 -84 -138 Q -48 -84 0 -98 Z" fill="#84cc16" stroke="#3f6212" strokeWidth="4" />
    <path d="M 0 -105 Q 52 -174 88 -134 Q 48 -80 0 -98 Z" fill="#a3e635" stroke="#3f6212" strokeWidth="4" />

    {/* Glowing Crystal Helmet */}
    <circle cx="0" cy="-12" r="118" fill="url(#crystalHelmet)" stroke="#67e8f9" strokeWidth="5" />
    <ellipse cx="-42" cy="-76" rx="28" ry="12" transform="rotate(-25 -42 -76)" fill="#ffffff" opacity={0.65} />

    {/* Sprouty round cute body */}
    <circle cx="0" cy="0" r="88" fill="url(#sproutBody)" stroke="#365314" strokeWidth="5" />

    {/* Explorer goggles */}
    <rect x="-66" y="-56" width="132" height="26" rx="12" fill="#92400e" />
    <circle cx="-30" cy="-43" r="19" fill="#e0f2fe" stroke="#b45309" strokeWidth="5" />
    <circle cx="30" cy="-43" r="19" fill="#e0f2fe" stroke="#b45309" strokeWidth="5" />

    {/* Expressive eyes */}
    {blink ? (
      <g stroke="#1e293b" strokeWidth="5" strokeLinecap="round">
        <path d="M -42 -4 Q -28 4 -14 -4" fill="none" />
        <path d="M 14 -4 Q 28 4 42 -4" fill="none" />
      </g>
    ) : (
      <g>
        <circle cx="-28" cy="-4" r="18" fill="#ffffff" />
        <circle cx="28" cy="-4" r="18" fill="#ffffff" />
        <circle cx="-25" cy="-4" r="10" fill="#0f172a" />
        <circle cx="31" cy="-4" r="10" fill="#0f172a" />
        <circle cx="-22" cy="-8" r="4" fill="#ffffff" />
        <circle cx="34" cy="-8" r="4" fill="#ffffff" />
      </g>
    )}

    {/* Rosy cheeks & big happy smile */}
    <ellipse cx="-52" cy="18" rx="13" ry="8" fill="#fb7185" opacity={0.6} />
    <ellipse cx="52" cy="18" rx="13" ry="8" fill="#fb7185" opacity={0.6} />
    <path d="M -26 24 Q 0 50 26 24" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />

    {/* Waving explorer arm */}
    <g transform={`translate(76, 18) rotate(${waveAngle})`}>
      <rect x="0" y="-11" width="44" height="22" rx="11" fill="#a3e635" stroke="#365314" strokeWidth="4" />
      <circle cx="46" cy="0" r="12" fill="#bef264" stroke="#365314" strokeWidth="4" />
    </g>

    {/* Golden star explorer badge */}
    <polygon
      points="0,42 7,56 22,58 11,68 14,83 0,75 -14,83 -11,68 -22,58 -7,56"
      fill="#fde047"
      stroke="#b45309"
      strokeWidth="3"
    />
  </g>
);

const FriendlyVolcano: React.FC<{
  x: number;
  y: number;
  scale?: number;
  steamPhase: number;
  lavaActive: boolean;
  lushGarden: boolean;
  rumbleOffset: number;
}> = ({ x, y, scale = 1, steamPhase, lavaActive, lushGarden, rumbleOffset }) => (
  <g transform={`translate(${x + rumbleOffset}, ${y}) scale(${scale})`}>
    {/* Warm crater sky glow */}
    <circle cx="0" cy="-285" r="175" fill="url(#lavaGlow)" opacity={lavaActive ? 0.95 : 0.55} />

    {/* Cheerful steam puffs rising from crater */}
    {[0, 1, 2].map((i) => {
      const t = (steamPhase + i * 0.33) % 1;
      const sy = -310 - t * 145;
      const sx = Math.sin(t * 5 + i) * 28;
      const r = 34 + t * 28;
      return (
        <g key={i} transform={`translate(${sx}, ${sy})`} opacity={1 - t * 0.85}>
          <circle cx="0" cy="0" r={r} fill="#ffffff" />
          <circle cx="-26" cy="10" r={r * 0.72} fill="#f8fafc" />
          <circle cx="28" cy="12" r={r * 0.7} fill="#f8fafc" />
        </g>
      );
    })}

    {/* Main green storybook volcano mountain */}
    <path
      d="M -360 220 Q -210 20 -95 -270 L 95 -270 Q 210 20 360 220 Z"
      fill="url(#volcanoSlope)"
      stroke="#14532d"
      strokeWidth="6"
    />

    {/* Rocky crater rim */}
    <ellipse cx="0" cy="-270" rx="96" ry="26" fill="#78350f" stroke="#451a03" strokeWidth="5" />
    <ellipse cx="0" cy="-272" rx="74" ry="17" fill="#fb923c" />

    {/* Friendly smiling volcano face */}
    <circle cx="-48" cy="-95" r="16" fill="#ffffff" />
    <circle cx="48" cy="-95" r="16" fill="#ffffff" />
    <circle cx="-45" cy="-95" r="8" fill="#0f172a" />
    <circle cx="51" cy="-95" r="8" fill="#0f172a" />
    <ellipse cx="-78" cy="-70" rx="16" ry="9" fill="#fb7185" opacity={0.55} />
    <ellipse cx="78" cy="-70" rx="16" ry="9" fill="#fb7185" opacity={0.55} />
    <path d="M -32 -60 Q 0 -32 32 -60" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />

    {/* Glowing lava streams when active */}
    {lavaActive ? (
      <g>
        <path
          d="M -38 -265 Q -75 -165 -115 -65 Q -150 20 -185 110"
          fill="none"
          stroke="url(#lavaStream)"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M 28 -265 Q 68 -150 108 -50 Q 145 45 170 135"
          fill="none"
          stroke="url(#lavaStream)"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </g>
    ) : null}

    {/* Lush green ferns & flowers around the base */}
    {lushGarden ? (
      <g>
        {[-250, -155, 165, 255].map((fx, idx) => (
          <g key={fx} transform={`translate(${fx}, 178)`}>
            <ellipse cx="0" cy="0" rx="44" ry="24" fill="#22c55e" stroke="#15803d" strokeWidth="4" />
            <circle cx="-12" cy="-18" r="11" fill={idx % 2 === 0 ? "#f472b6" : "#fde047"} />
            <circle cx="14" cy="-14" r="10" fill={idx % 2 === 0 ? "#fde047" : "#38bdf8"} />
          </g>
        ))}
      </g>
    ) : null}
  </g>
);

const MagmaBlob: React.FC<{ x: number; y: number; r: number; bounce: number }> = ({ x, y, r, bounce }) => (
  <g transform={`translate(${x}, ${y + bounce})`}>
    <circle cx="0" cy="0" r={r * 1.45} fill="url(#lavaGlow)" opacity={0.7} />
    <circle cx="0" cy="0" r={r} fill="url(#magmaBlobGrad)" stroke="#ea580c" strokeWidth="4" />
    {/* Cute friendly eyes */}
    <circle cx={-r * 0.28} cy={-r * 0.1} r={r * 0.14} fill="#ffffff" />
    <circle cx={r * 0.28} cy={-r * 0.1} r={r * 0.14} fill="#ffffff" />
    <circle cx={-r * 0.26} cy={-r * 0.1} r={r * 0.07} fill="#0f172a" />
    <circle cx={r * 0.3} cy={-r * 0.1} r={r * 0.07} fill="#0f172a" />
    <path
      d={`M ${-r * 0.22} ${r * 0.22} Q 0 ${r * 0.42} ${r * 0.22} ${r * 0.22}`}
      fill="none"
      stroke="#7c2d12"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </g>
);

export const EpisodeE05: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
  const { fps } = useVideoConfig();

  return (
    <SceneShell
      episode={episode}
      script={script}
      timing={timing}
      flags={flags}
      audioFile={`audio/${episode}-mix.wav`}
      renderScene={({ lineIndex, line, sceneTime, globalTime, chapterIndex }) => {
        const enter = pop(fps, sceneTime, 0.05);
        const tKeyword = at(
          line,
          lineIndex === 0 ? "Sprouty" : lineIndex === 32 ? "lava" : lineIndex === 43 ? "Hawaii" : "magma",
          0.25
        );
        const beat = interpolate(sceneTime, [tKeyword, tKeyword + 0.45], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const bob = Math.sin(globalTime * 2.5) * 11;
        const armWave = Math.sin(globalTime * 4.4) * 16;
        const cloudDrift = (globalTime * 24) % 2200;
        const steamPhase = (globalTime * 0.28) % 1;
        const sparklePulse = 0.55 + 0.45 * Math.sin(globalTime * 4.8);
        const blink = Math.sin(globalTime * 1.45) > 0.96;
        const rumble = lineIndex === 2 ? Math.sin(globalTime * 18) * 4 : 0;

        const badge = getBeatBadge(lineIndex);

        const isSurfaceIntro = lineIndex <= 5;
        const isUnderground = lineIndex >= 6 && lineIndex <= 31;
        const isEruptionSurface = lineIndex >= 32 && lineIndex <= 48;
        const isNextPreview = lineIndex === 49;

        const isQuizQuestion = lineIndex === 36 || lineIndex === 38 || lineIndex === 41;
        const isQuizAnswer = lineIndex === 37 || lineIndex === 39 || lineIndex === 42;
        const isCountdownDive = lineIndex === 5;

        const skyTop = isUnderground
          ? lineIndex <= 11
            ? "#451a03"
            : lineIndex <= 19
              ? "#7c2d12"
              : "#9a3412"
          : isNextPreview
            ? "#0c4a6e"
            : chapterIndex === 3
              ? "#1e1b4b"
              : "#0284c7";
        const skyBot = isUnderground
          ? lineIndex <= 11
            ? "#78350f"
            : "#ea580c"
          : isNextPreview
            ? "#0284c7"
            : chapterIndex === 3
              ? "#4338ca"
              : "#bae6fd";

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <defs>
              <linearGradient id="volSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} />
                <stop offset="68%" stopColor={skyBot} />
                <stop offset="100%" stopColor={isUnderground ? "#fb923c" : "#fef9c3"} />
              </linearGradient>
              <linearGradient id="volcanoSlope" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="55%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
              <linearGradient id="meadowGround" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#166534" />
              </linearGradient>
              <linearGradient id="sproutBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#4d7c0f" />
              </linearGradient>
              <radialGradient id="crystalHelmet" cx="0.35" cy="0.3" r="0.65">
                <stop offset="0%" stopColor="#ecfeff" stopOpacity={0.35} />
                <stop offset="70%" stopColor="#67e8f9" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.42} />
              </radialGradient>
              <radialGradient id="subBubble" cx="0.35" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.28} />
                <stop offset="75%" stopColor="#38bdf8" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#0284c7" stopOpacity={0.5} />
              </radialGradient>
              <linearGradient id="headlightBeam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.75} />
                <stop offset="100%" stopColor="#fef08a" stopOpacity={0} />
              </linearGradient>
              <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.95} />
                <stop offset="60%" stopColor="#fde047" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#fde047" stopOpacity={0} />
              </radialGradient>
              <radialGradient id="lavaGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.9} />
                <stop offset="45%" stopColor="#fb923c" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#ea580c" stopOpacity={0} />
              </radialGradient>
              <linearGradient id="lavaStream" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="50%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
              <radialGradient id="magmaBlobGrad" cx="0.35" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#ea580c" />
              </radialGradient>
            </defs>

            {/* Full-bleed sky / underground backdrop */}
            <rect width="1920" height="1080" fill="url(#volSky)" />

            {/* Surface Sun & Drifting Clouds */}
            {!isUnderground && !isNextPreview ? (
              <g>
                <circle cx="1650" cy="200" r="185" fill="url(#sunGlow)" />
                <circle cx="1650" cy="200" r="78" fill="#fde047" />
                {[0, 1, 2].map((c) => {
                  const cx = ((cloudDrift + c * 680) % 2200) - 180;
                  const cy = 150 + (c % 2) * 80;
                  return (
                    <g key={c} transform={`translate(${cx}, ${cy})`} opacity={0.9}>
                      <ellipse cx="0" cy="0" rx="115" ry="42" fill="#ffffff" />
                      <circle cx="-46" cy="-22" r="44" fill="#ffffff" />
                      <circle cx="30" cy="-26" r="52" fill="#ffffff" />
                    </g>
                  );
                })}
                {/* Rolling meadow hills */}
                <ellipse cx="450" cy="860" rx="820" ry="260" fill="#22c55e" />
                <ellipse cx="1450" cy="870" rx="860" ry="270" fill="url(#meadowGround)" />
                <rect x="0" y="800" width="1920" height="280" fill="#15803d" />
              </g>
            ) : null}

            {/* Underground Backdrop Details (Lines 6..31) */}
            {isUnderground ? (
              <g>
                {/* Layered rocky strata bands */}
                <rect x="0" y="760" width="1920" height="320" fill="#431407" opacity={0.65} />
                {lineIndex <= 8 ? (
                  /* Topsoil roots, earthworm & mole tunnel */
                  <g>
                    <rect x="0" y="0" width="1920" height="190" fill="#15803d" opacity={0.45} />
                    {/* Tangled tree roots */}
                    <path
                      d="M 280 120 Q 340 240 260 350 M 320 120 Q 410 210 440 320 M 1480 120 Q 1420 250 1510 360"
                      fill="none"
                      stroke="#78350f"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    {/* Cute pink earthworm */}
                    <path
                      d={`M 380 ${450 + bob * 0.5} Q 430 ${420 + bob} 480 ${450 + bob * 0.5} Q 530 ${480 - bob * 0.5} 580 ${450 + bob * 0.5}`}
                      fill="none"
                      stroke="#f472b6"
                      strokeWidth="26"
                      strokeLinecap="round"
                    />
                    <circle cx="578" cy={444 + bob * 0.5} r="5" fill="#0f172a" />
                  </g>
                ) : null}

                {/* Sparkling Crystal Cave (Lines 17..19) */}
                {lineIndex >= 17 && lineIndex <= 22 ? (
                  <g opacity={0.85}>
                    {[260, 420, 1520, 1680].map((cx, i) => (
                      <polygon
                        key={cx}
                        points={`${cx},780 ${cx - 42},620 ${cx},530 ${cx + 42},620`}
                        fill={i % 2 === 0 ? "#fde047" : "#fb923c"}
                        stroke="#fef08a"
                        strokeWidth="4"
                        opacity={0.7 + 0.25 * sparklePulse}
                      />
                    ))}
                  </g>
                ) : null}

                {/* Glowing Magma Kitchen Chamber & Bouncing Magma Blobs (Lines 19..31) */}
                {lineIndex >= 19 ? (
                  <g>
                    <ellipse cx="1220" cy="670" rx="520" ry="210" fill="url(#lavaGlow)" opacity={0.65} />
                    <MagmaBlob x={1080} y={640} r={62} bounce={Math.sin(globalTime * 3.1) * 18} />
                    <MagmaBlob x={1270} y={590} r={74} bounce={Math.cos(globalTime * 2.6) * 22} />
                    <MagmaBlob x={1460} y={660} r={54} bounce={Math.sin(globalTime * 3.7 + 1) * 16} />
                    {/* Rising fizzy gas bubbles */}
                    {[0, 1, 2, 3, 4, 5].map((b) => {
                      const bt = ((globalTime * 0.45) + b * 0.17) % 1;
                      const bx = 1040 + b * 88 + Math.sin(bt * 6 + b) * 18;
                      const by = 740 - bt * 480;
                      const br = 12 + bt * (lineIndex >= 27 ? 24 : 10);
                      return (
                        <circle
                          key={b}
                          cx={bx}
                          cy={by}
                          r={br}
                          fill="#fef08a"
                          stroke="#fb923c"
                          strokeWidth="3"
                          opacity={0.85 - bt * 0.5}
                        />
                      );
                    })}
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* Next Episode Preview: Deep Blue Sea & Submarine Volcano (Line 49) */}
            {isNextPreview ? (
              <g>
                <ellipse cx="1300" cy="640" rx="340" ry="180" fill="url(#lavaGlow)" opacity={0.7} />
                <path
                  d="M 980 820 Q 1140 560 1230 430 L 1370 430 Q 1460 560 1620 820 Z"
                  fill="#0f766e"
                  stroke="#134e4a"
                  strokeWidth="6"
                />
                <ellipse cx="1300" cy="430" rx="70" ry="18" fill="#fb923c" />
                {[0, 1, 2, 3, 4].map((b) => {
                  const bt = ((globalTime * 0.4) + b * 0.2) % 1;
                  return (
                    <circle
                      key={b}
                      cx={1240 + b * 30}
                      cy={420 - bt * 240}
                      r={14 + bt * 14}
                      fill="#bae6fd"
                      opacity={0.8 - bt * 0.6}
                    />
                  );
                })}
              </g>
            ) : null}

            {/* Top-center Friendly HUD Pill (safe zone y=82..170) */}
            <g transform={`translate(960, 126) scale(${0.92 + 0.08 * enter})`}>
              <rect
                x="-370"
                y="-44"
                width="740"
                height="88"
                rx="44"
                fill="rgba(15, 23, 42, 0.84)"
                stroke="#fde047"
                strokeWidth="4"
              />
              <text x="0" y="-6" textAnchor="middle" fill="#fde047" fontSize="21" fontWeight="800">
                {badge.title}
              </text>
              <text x="0" y="27" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="900">
                {badge.value}
              </text>
            </g>

            {/* Surface Volcano Hero (Chapter 1 Intro & Chapter 4/5 Surface) */}
            {(isSurfaceIntro || isEruptionSurface) && !isNextPreview ? (
              <FriendlyVolcano
                x={1280}
                y={585}
                scale={0.92 + 0.04 * beat}
                steamPhase={steamPhase}
                lavaActive={lineIndex >= 33 && lineIndex <= 44}
                lushGarden={lineIndex >= 45 || lineIndex <= 2}
                rumbleOffset={rumble}
              />
            ) : null}

            {/* Story Beat Comparison Props inside safe art zone (y=230..780) */}
            {lineIndex === 8 ? (
              /* Giant Peach vs Earth's 30-mile Crust */
              <g transform={`translate(1280, ${490 + bob * 0.6}) scale(${enter})`}>
                <circle cx="0" cy="0" r="145" fill="#fb923c" stroke="#9a3412" strokeWidth="6" />
                <circle cx="0" cy="0" r="126" fill="#fde047" />
                <circle cx="0" cy="0" r="52" fill="#ea580c" />
                <rect x="-150" y="165" width="300" height="54" rx="27" fill="#0f172a" stroke="#fde047" strokeWidth="4" />
                <text x="0" y="201" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">
                  THIN SKIN = 30 MILES!
                </text>
              </g>
            ) : null}

            {lineIndex >= 10 && lineIndex <= 12 ? (
              /* Graham Crackers on Warm Pudding */
              <g transform={`translate(1280, ${500 + bob * 0.5}) scale(${enter})`}>
                <ellipse cx="0" cy="85" rx="235" ry="72" fill="#fb923c" stroke="#9a3412" strokeWidth="5" />
                <rect
                  x={-185 - Math.sin(globalTime * 2) * 14}
                  y="-45"
                  width="165"
                  height="105"
                  rx="14"
                  fill="#fcd34d"
                  stroke="#b45309"
                  strokeWidth="5"
                />
                <rect
                  x={20 + Math.sin(globalTime * 2) * 14}
                  y="-45"
                  width="165"
                  height="105"
                  rx="14"
                  fill="#fde68a"
                  stroke="#b45309"
                  strokeWidth="5"
                />
                <text x="0" y="205" textAnchor="middle" fill="#fef08a" fontSize="28" fontWeight="900">
                  PUZZLE PLATES ON PUDDING!
                </text>
              </g>
            ) : null}

            {lineIndex >= 21 && lineIndex <= 22 ? (
              /* 2,000°F Glowing Thermometer */
              <g transform={`translate(1590, ${440 + bob * 0.5}) scale(${enter})`}>
                <rect x="-34" y="-150" width="68" height="240" rx="34" fill="#ffffff" stroke="#0f172a" strokeWidth="5" />
                <rect x="-16" y="-120" width="32" height="200" rx="16" fill="#ef4444" />
                <circle cx="0" cy="105" r="52" fill="#ef4444" stroke="#0f172a" strokeWidth="5" />
                <text x="0" y="114" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900">
                  2,000°F
                </text>
              </g>
            ) : null}

            {lineIndex === 28 ? (
              /* Fizzy Soda Bottle Comparison */
              <g transform={`translate(1590, ${450 + bob * 0.5}) scale(${enter})`}>
                <rect x="-48" y="-95" width="96" height="210" rx="28" fill="#38bdf8" stroke="#0369a1" strokeWidth="5" />
                <rect x="-24" y="-135" width="48" height="42" rx="10" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
                <circle cx="-12" cy="20" r="11" fill="#ffffff" />
                <circle cx="16" cy="-25" r="14" fill="#ffffff" />
                <circle cx="0" cy="-60" r="10" fill="#ffffff" />
              </g>
            ) : null}

            {lineIndex === 32 ? (
              /* MAGMA -> LAVA Name Change Badge */
              <g transform={`translate(960, 295) scale(${enter})`}>
                <rect x="-290" y="-45" width="240" height="90" rx="24" fill="#ea580c" stroke="#fef08a" strokeWidth="5" />
                <text x="-170" y="10" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900">
                  MAGMA
                </text>
                <text x="0" y="12" textAnchor="middle" fill="#fde047" fontSize="42" fontWeight="900">
                  ➔
                </text>
                <rect x="50" y="-45" width="240" height="90" rx="24" fill="#ef4444" stroke="#fef08a" strokeWidth="5" />
                <text x="170" y="10" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900">
                  LAVA!
                </text>
              </g>
            ) : null}

            {lineIndex === 43 ? (
              /* Tropical Volcanic Island in Blue Ocean */
              <g transform={`translate(620, 295) scale(${enter})`}>
                <ellipse cx="0" cy="70" rx="190" ry="42" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" />
                <path d="M -125 65 Q 0 -35 125 65 Z" fill="#22c55e" stroke="#15803d" strokeWidth="4" />
                <text x="0" y="142" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="900">
                  🌺 HAWAII ISLANDS!
                </text>
              </g>
            ) : null}

            {/* Sprouty Hero in Crystal Helmet + Magma-Bubble Submarine */}
            <SproutyVolcanoExplorer
              x={isUnderground ? 540 : 560}
              y={545 - bob}
              scale={0.96 + 0.05 * enter}
              waveAngle={armWave}
              inSub={lineIndex !== 46 && lineIndex !== 47 && lineIndex !== 48}
              sparklePulse={sparklePulse}
              blink={blink}
            />

            {/* Countdown (Line 5) OR Chapter 4/5 Quiz Countdown Stars */}
            {isCountdownDive || isQuizQuestion ? (
              <g transform="translate(960, 290)">
                {(isCountdownDive ? [3, 2, 1] : [1, 2, 3]).map((num, idx) => {
                  const s = clamp01(sparklePulse + idx * 0.14);
                  return (
                    <g key={num} transform={`translate(${(idx - 1) * 145}, 0) scale(${0.88 + 0.15 * s})`}>
                      <circle r="48" fill="#fde047" stroke="#f59e0b" strokeWidth="5" />
                      <text y="15" textAnchor="middle" fill="#1e1b4b" fontSize="44" fontWeight="900">
                        {num}
                      </text>
                    </g>
                  );
                })}
              </g>
            ) : null}

            {/* Quiz Answer Celebration Pill */}
            {isQuizAnswer ? (
              <g transform={`translate(960, 285) scale(${0.9 + 0.1 * enter})`}>
                <rect x="-255" y="-44" width="510" height="88" rx="44" fill="#22c55e" stroke="#fef08a" strokeWidth="5" />
                <text x="0" y="12" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900">
                  {lineIndex === 37 ? "✨ MAGMA!" : lineIndex === 39 ? "🫧 GAS BUBBLES!" : "🪨 NEW SOLID ROCK!"}
                </text>
              </g>
            ) : null}
          </svg>
        );
      }}
    />
  );
};

const def: EpisodeDef = {
  id: "e05",
  component: EpisodeE05,
  flags: { progress: true, chapters: true },
};

export default def;

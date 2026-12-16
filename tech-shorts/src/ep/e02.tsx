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

interface PillInfo {
  title: string;
  value: string;
}

function getPillInfo(lineIndex: number, chapterIndex: number): PillInfo {
  if (lineIndex <= 5) {
    return {
      title: "❄️ ARCTIC WONDERLAND · WINTER MYSTERY",
      value: "WHERE DO POLAR BEARS SLEEP?",
    };
  }
  if (lineIndex <= 9) {
    return {
      title: "🌬️ CHILLY ARCTIC BREEZE",
      value: "-40°F OUTSIDE · COLDER THAN A FREEZER!",
    };
  }
  if (lineIndex <= 13) {
    return {
      title: "🐻‍❄️ MEET MAMA BEAR & LITTLE PIP!",
      value: "SNOWSHOE PAWS & SNOWBANK SLIDES",
    };
  }
  if (lineIndex <= 19) {
    return {
      title: "🏠 BUILDING A SECRET SNOW CAVE",
      value: "COZY IGLOO TUNNEL UNDER THE DRIFT",
    };
  }
  if (lineIndex <= 25) {
    return {
      title: "🔬 SECRET #1 · X-RAY FUR CHECK",
      value: "CLEAR HOLLOW TUBES BOUNCE LIGHT!",
    };
  }
  if (lineIndex <= 29) {
    return {
      title: "🖤 SECRET #2 · SURPRISE UNDER THE FUR",
      value: "JET-BLACK SKIN SOAKS UP SUNSHINE!",
    };
  }
  if (lineIndex <= 32) {
    return {
      title: "🥞 SECRET #3 · BUILT-IN WINTER COAT",
      value: "4-INCH BLUBBER + SNOW-BOOT PAWS!",
    };
  }
  if (lineIndex <= 38) {
    return {
      title: "🔥 SNOW CAVE HEAT MAGIC",
      value: "40°F WARMER INSIDE THE COZY DEN!",
    };
  }
  if (lineIndex <= 51) {
    return {
      title: "🌟 ARCTIC EXPLORER MINI-QUIZ!",
      value: "COUNT 1 · 2 · 3 WITH SPROUTY!",
    };
  }
  if (lineIndex <= 55) {
    return {
      title: "💤 SLEEPY POLAR BEAR TRICK",
      value: "CURL INTO A SNOWBALL TO STAY WARM!",
    };
  }
  if (lineIndex >= 65) {
    return {
      title: "❄️ NEXT ADVENTURE PREVIEW",
      value: "HOW DO SNOWFLAKES GET 6 SIDES?",
    };
  }
  if (chapterIndex === 4) {
    return {
      title: "🌱 ARCTIC WONDER TAKEAWAY",
      value: "NATURE'S COZY TEAMWORK & KINDNESS!",
    };
  }
  return {
    title: "❄️ ARCTIC EXPLORER ADVENTURE",
    value: "DISCOVERING WINTER SECRETS!",
  };
}

const STARS = [
  { x: 140, y: 120, r: 4 },
  { x: 290, y: 195, r: 3.2 },
  { x: 460, y: 110, r: 4.5 },
  { x: 640, y: 165, r: 3 },
  { x: 820, y: 95, r: 3.8 },
  { x: 1120, y: 115, r: 4.2 },
  { x: 1290, y: 185, r: 3 },
  { x: 1470, y: 105, r: 4.6 },
  { x: 1760, y: 140, r: 3.5 },
  { x: 1840, y: 245, r: 4 },
];

const SNOWFLAKES = [
  { x: 130, speed: 55, size: 7, phase: 0.2 },
  { x: 310, speed: 42, size: 5.5, phase: 1.4 },
  { x: 520, speed: 62, size: 8, phase: 2.7 },
  { x: 740, speed: 48, size: 6, phase: 0.9 },
  { x: 960, speed: 58, size: 7.5, phase: 3.5 },
  { x: 1180, speed: 44, size: 5.5, phase: 1.9 },
  { x: 1390, speed: 64, size: 8, phase: 4.2 },
  { x: 1610, speed: 50, size: 6.5, phase: 2.1 },
  { x: 1810, speed: 56, size: 7, phase: 0.6 },
];

const SproutyArctic: React.FC<{
  x: number;
  y: number;
  bob: number;
  enter: number;
  armWave: number;
  hasXray: boolean;
  scale?: number;
}> = ({ x, y, bob, enter, armWave, hasXray, scale = 1 }) => (
  <g transform={`translate(${x}, ${y - bob}) scale(${(0.95 + 0.05 * enter) * scale})`}>
    {/* Leaf sprouts */}
    <path d="M 0 -130 Q -55 -205 -95 -165 Q -55 -105 0 -120 Z" fill="#84cc16" stroke="#3f6212" strokeWidth="4" />
    <path d="M 0 -130 Q 60 -210 100 -160 Q 55 -100 0 -120 Z" fill="#a3e635" stroke="#3f6212" strokeWidth="4" />

    {/* Little waving arms */}
    <g transform={`translate(-105, 16) rotate(${-22 - armWave * 0.7})`}>
      <rect x="-54" y="-12" width="56" height="24" rx="12" fill="#84cc16" stroke="#365314" strokeWidth="4" />
      <circle cx="-54" cy="0" r="15" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
    </g>
    <g transform={`translate(105, 16) rotate(${18 + armWave})`}>
      <rect x="0" y="-12" width="56" height="24" rx="12" fill="#84cc16" stroke="#365314" strokeWidth="4" />
      <circle cx="56" cy="0" r="15" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
    </g>

    {/* Round cute body */}
    <circle cx="0" cy="-10" r="115" fill="url(#sproutBody)" stroke="#365314" strokeWidth="5" />

    {/* Explorer goggles (glowing cyan lens when X-Ray mode is active) */}
    <rect x="-82" y="-76" width="164" height="32" rx="14" fill="#92400e" />
    <circle
      cx="-38"
      cy="-60"
      r="24"
      fill={hasXray ? "#38bdf8" : "#e0f2fe"}
      stroke="#b45309"
      strokeWidth="6"
    />
    <circle
      cx="38"
      cy="-60"
      r="24"
      fill={hasXray ? "#38bdf8" : "#e0f2fe"}
      stroke="#b45309"
      strokeWidth="6"
    />

    {/* Sparkling eyes */}
    <circle cx="-36" cy="-12" r="22" fill="#ffffff" />
    <circle cx="36" cy="-12" r="22" fill="#ffffff" />
    <circle cx="-33" cy="-12" r="12" fill="#0f172a" />
    <circle cx="39" cy="-12" r="12" fill="#0f172a" />
    <circle cx="-29" cy="-17" r="4.5" fill="#ffffff" />
    <circle cx="43" cy="-17" r="4.5" fill="#ffffff" />

    {/* Happy smile & rosy cheeks */}
    <ellipse cx="-64" cy="18" rx="16" ry="10" fill="#fb7185" opacity={0.55} />
    <ellipse cx="64" cy="18" rx="16" ry="10" fill="#fb7185" opacity={0.55} />
    <path d="M -32 24 Q 0 56 32 24" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />

    {/* Warm bright red winter scarf! */}
    <path
      d="M -92 58 Q 0 92 92 58 L 84 96 Q 0 126 -84 96 Z"
      fill="#ef4444"
      stroke="#991b1b"
      strokeWidth="4"
    />
    <rect x="34" y="76" width="34" height="62" rx="12" fill="#dc2626" stroke="#991b1b" strokeWidth="4" />
    <line x1="34" y1="120" x2="68" y2="120" stroke="#fef08a" strokeWidth="5" />

    {/* Little boots */}
    <rect x="-46" y="96" width="26" height="52" rx="12" fill="#65a30d" stroke="#365314" strokeWidth="4" />
    <rect x="20" y="96" width="26" height="52" rx="12" fill="#65a30d" stroke="#365314" strokeWidth="4" />
  </g>
);

const PolarBear: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bob?: number;
  sleeping?: boolean;
  sliding?: boolean;
}> = ({ x, y, scale = 1, bob = 0, sleeping = false, sliding = false }) => {
  if (sleeping) {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Curled-up snowball bear */}
        <ellipse cx="0" cy="12" rx="115" ry="72" fill="url(#bearFur)" stroke="#94a3b8" strokeWidth="5" />
        <circle cx="-62" cy="-8" r="46" fill="url(#bearFur)" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="-86" cy="-42" r="15" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="-40" cy="-44" r="15" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
        {/* Closed peaceful eye */}
        <path d="M -82 -10 Q -70 0 -58 -10" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="-95" cy="4" rx="11" ry="8" fill="#0f172a" />
        {/* Rosy cheek */}
        <ellipse cx="-66" cy="8" rx="12" ry="7" fill="#fda4af" opacity={0.65} />
        {/* Cozy tail puff */}
        <circle cx="105" cy="8" r="20" fill="#ffffff" stroke="#94a3b8" strokeWidth="4" />
      </g>
    );
  }

  return (
    <g
      transform={`translate(${x}, ${y + bob}) rotate(${sliding ? -12 : 0}) scale(${scale})`}
    >
      {/* Tail */}
      <circle cx="-122" cy="14" r="22" fill="#ffffff" stroke="#94a3b8" strokeWidth="4" />
      {/* Back & front legs */}
      <rect x="-86" y="46" width="46" height="82" rx="22" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="4" />
      <rect x="34" y="46" width="46" height="82" rx="22" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
      {/* Fluffy body */}
      <ellipse cx="-6" cy="16" rx="122" ry="84" fill="url(#bearFur)" stroke="#94a3b8" strokeWidth="5" />
      <ellipse cx="14" cy="34" rx="76" ry="52" fill="#ffffff" opacity={0.8} />
      {/* Front paws */}
      <ellipse cx="-58" cy="126" rx="28" ry="14" fill="#ffffff" stroke="#94a3b8" strokeWidth="4" />
      <ellipse cx="56" cy="126" rx="28" ry="14" fill="#ffffff" stroke="#94a3b8" strokeWidth="4" />
      {/* Cute round head */}
      <g transform="translate(88, -56)">
        <circle cx="-42" cy="-42" r="19" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="28" cy="-44" r="19" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
        <circle cx="-42" cy="-42" r="9" fill="#fbcfe8" />
        <circle cx="28" cy="-44" r="9" fill="#fbcfe8" />
        <ellipse cx="0" cy="0" rx="68" ry="56" fill="url(#bearFur)" stroke="#94a3b8" strokeWidth="5" />
        {/* Snout */}
        <ellipse cx="32" cy="16" rx="34" ry="24" fill="#ffffff" />
        <ellipse cx="48" cy="8" rx="13" ry="9" fill="#0f172a" />
        {/* Friendly eyes */}
        <circle cx="-6" cy="-10" r="14" fill="#ffffff" />
        <circle cx="-3" cy="-10" r="8.5" fill="#0f172a" />
        <circle cx="0" cy="-13" r="3" fill="#ffffff" />
        {/* Smile & rosy cheek */}
        <ellipse cx="-14" cy="16" rx="13" ry="8" fill="#fda4af" opacity={0.65} />
        <path d="M 18 24 Q 32 36 46 24" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </g>
  );
};

const SecretCard: React.FC<{
  lineIndex: number;
  pulse: number;
}> = ({ lineIndex, pulse }) => {
  if (lineIndex < 20 || lineIndex > 35) return null;

  let title = "SECRET #1: CLEAR HOLLOW FUR";
  let subtitle = "Bounces light like snow mirrors!";
  let mode: "fur" | "skin" | "blubber" | "heat" = "fur";

  if (lineIndex >= 26 && lineIndex <= 29) {
    title = "SECRET #2: JET-BLACK SKIN";
    subtitle = "Soaks up warm sunshine fast!";
    mode = "skin";
  } else if (lineIndex >= 30 && lineIndex <= 32) {
    title = "SECRET #3: 4-INCH BLUBBER";
    subtitle = "Thick like a stack of pancakes!";
    mode = "blubber";
  } else if (lineIndex >= 33) {
    title = "SNOW CAVE QUILT EFFECT";
    subtitle = "+40°F warmer than outside!";
    mode = "heat";
  }

  return (
    <g transform={`translate(980, 315) scale(${0.96 + 0.04 * pulse})`}>
      <rect
        x="-210"
        y="-115"
        width="420"
        height="230"
        rx="32"
        fill="rgba(15, 23, 42, 0.86)"
        stroke="#38bdf8"
        strokeWidth="5"
      />
      <text x="0" y="-68" textAnchor="middle" fill="#38bdf8" fontSize="22" fontWeight="900">
        {title}
      </text>

      {mode === "fur" ? (
        <g transform="translate(0, 6)">
          {/* Clear hollow straw-like fur tube */}
          <rect x="-125" y="-26" width="250" height="44" rx="22" fill="rgba(224, 242, 254, 0.25)" stroke="#bae6fd" strokeWidth="4" />
          <ellipse cx="-125" cy="-4" rx="10" ry="22" fill="rgba(186, 230, 253, 0.45)" stroke="#bae6fd" strokeWidth="3" />
          <circle cx="-55" cy="-4" r="10" fill="#fde047" opacity={pulse} />
          <circle cx="5" cy="-4" r="10" fill="#ffffff" opacity={pulse} />
          <circle cx="65" cy="-4" r="10" fill="#fde047" opacity={pulse} />
        </g>
      ) : null}

      {mode === "skin" ? (
        <g transform="translate(0, 6)">
          <rect x="-120" y="-24" width="240" height="46" rx="18" fill="#0f172a" stroke="#fde047" strokeWidth="4" />
          {/* Warm sun rays hitting black skin */}
          <line x1="-60" y1="-55" x2="-40" y2="-26" stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
          <line x1="0" y1="-60" x2="0" y2="-26" stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
          <line x1="60" y1="-55" x2="40" y2="-26" stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
        </g>
      ) : null}

      {mode === "blubber" ? (
        <g transform="translate(0, 12)">
          {[0, 1, 2, 3].map((p) => (
            <ellipse
              key={p}
              cx="0"
              cy={12 - p * 14}
              rx="95"
              ry="16"
              fill={p % 2 === 0 ? "#fde68a" : "#fcd34d"}
              stroke="#b45309"
              strokeWidth="3"
            />
          ))}
        </g>
      ) : null}

      {mode === "heat" ? (
        <g transform="translate(0, 6)">
          <rect x="-130" y="-28" width="115" height="52" rx="18" fill="#0284c7" stroke="#bae6fd" strokeWidth="3" />
          <text x="-72" y="6" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900">
            -40°F
          </text>
          <text x="0" y="6" textAnchor="middle" fill="#fde047" fontSize="26" fontWeight="900">
            →
          </text>
          <rect x="18" y="-28" width="115" height="52" rx="18" fill="#ea580c" stroke="#fde047" strokeWidth="3" />
          <text x="75" y="6" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900">
            +40°F!
          </text>
        </g>
      ) : null}

      <text x="0" y="84" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="700">
        {subtitle}
      </text>
    </g>
  );
};

const QuizOverlay: React.FC<{
  lineIndex: number;
  pulse: number;
}> = ({ lineIndex, pulse }) => {
  if (lineIndex < 39 || lineIndex > 50) return null;

  let qLabel = "ARCTIC QUIZ! GET READY!";
  let optA = "PINK";
  let optB = "WHITE";
  let optC = "JET-BLACK";
  let highlight = -1;

  if (lineIndex >= 40 && lineIndex <= 42) {
    qLabel = "Q1: POLAR BEAR SKIN COLOR?";
    optA = "PINK";
    optB = "WHITE";
    optC = "JET-BLACK";
    if (lineIndex === 42) highlight = 2;
  } else if (lineIndex >= 43 && lineIndex <= 45) {
    qLabel = "Q2: WHAT IS EACH HAIR LIKE?";
    optA = "SOLID STRING";
    optB = "HOLLOW TUBE";
    optC = "ICICLE";
    if (lineIndex === 45) highlight = 1;
  } else if (lineIndex >= 46) {
    qLabel = "Q3: WHERE IS IT WARMER?";
    optA = "WINDY ICE";
    optB = "SNOW CAVE";
    optC = "SAME";
    if (lineIndex >= 48) highlight = 1;
  }

  return (
    <g transform="translate(960, 290)">
      <text x="0" y="-68" textAnchor="middle" fill="#fde047" fontSize="30" fontWeight="900">
        {qLabel}
      </text>
      {/* 1 · 2 · 3 Countdown Stars */}
      {[1, 2, 3].map((num, idx) => {
        const s = clamp01(pulse + idx * 0.12);
        return (
          <g key={num} transform={`translate(${(idx - 1) * 125}, -10) scale(${0.9 + 0.12 * s})`}>
            <circle r="38" fill="#fde047" stroke="#f59e0b" strokeWidth="5" />
            <text y="12" textAnchor="middle" fill="#1e1b4b" fontSize="34" fontWeight="900">
              {num}
            </text>
          </g>
        );
      })}
      {/* 3 Answer Pills */}
      {[optA, optB, optC].map((label, idx) => {
        const isWinner = highlight === idx;
        return (
          <g key={label} transform={`translate(${(idx - 1) * 235}, 78)`}>
            <rect
              x="-102"
              y="-26"
              width="204"
              height="52"
              rx="26"
              fill={isWinner ? "#22c55e" : "rgba(15, 23, 42, 0.85)"}
              stroke={isWinner ? "#fde047" : "#38bdf8"}
              strokeWidth="4"
            />
            <text y="7" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900">
              {isWinner ? `✓ ${label}` : label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const EpisodeE02: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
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
        const tTrigger = at(line, lineIndex === 0 ? "snowflake" : "Pip", 0.2);
        const beat = interpolate(sceneTime, [tTrigger, tTrigger + 0.4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const bob = Math.sin(globalTime * 2.5) * 9;
        const armWave = Math.sin(globalTime * 4.0) * 14;
        const auroraWave = Math.sin(globalTime * 1.4) * 24;
        const sparklePulse = 0.6 + 0.4 * Math.sin(globalTime * 5);

        const insideCave = lineIndex >= 16 && lineIndex <= 55;
        const isSleeping = lineIndex >= 52 && lineIndex <= 55;
        const isSliding = lineIndex === 12;
        const hasXray = lineIndex >= 20 && lineIndex <= 32;
        const showSnowflakePreview = lineIndex >= 65;

        const pill = getPillInfo(lineIndex, chapterIndex);

        const skyTop = insideCave ? "#0f172a" : "#0c4a6e";
        const skyMid = insideCave ? "#1e1b4b" : "#0369a1";

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <defs>
              <linearGradient id="arcticSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} />
                <stop offset="62%" stopColor={skyMid} />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
              <linearGradient id="auroraTeal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0} />
                <stop offset="35%" stopColor="#2dd4bf" stopOpacity={0.65} />
                <stop offset="70%" stopColor="#f472b6" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#f472b6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="snowHill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient id="bearFur" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id="sproutBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#4d7c0f" />
              </linearGradient>
              <radialGradient id="caveWarmth" cx="0.5" cy="0.55" r="0.52">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.95} />
                <stop offset="55%" stopColor="#fb923c" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.12} />
              </radialGradient>
              <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.95} />
                <stop offset="65%" stopColor="#e0f2fe" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#e0f2fe" stopOpacity={0} />
              </radialGradient>
            </defs>

            {/* Full-bleed Arctic Sky */}
            <rect width="1920" height="1080" fill="url(#arcticSky)" />

            {/* Twinkling Arctic Stars */}
            {STARS.map((st, idx) => (
              <circle
                key={idx}
                cx={st.x}
                cy={st.y}
                r={st.r * (0.75 + 0.35 * Math.sin(globalTime * 3 + idx))}
                fill="#fef9c3"
                opacity={0.85}
              />
            ))}

            {/* Glowing Moon */}
            <circle cx="1660" cy="200" r="165" fill="url(#moonGlow)" />
            <circle cx="1660" cy="200" r="68" fill="#fef9c3" />

            {/* Shimmering Northern Lights (Aurora Ribbons) */}
            <path
              d={`M 60 ${250 + auroraWave} Q 480 ${120 - auroraWave} 960 ${230 + auroraWave} T 1860 ${190 - auroraWave} L 1860 ${320 - auroraWave} Q 1400 ${390 + auroraWave} 960 ${330 + auroraWave} T 60 ${360 + auroraWave} Z`}
              fill="url(#auroraTeal)"
              opacity={0.78}
            />

            {/* Distant Snowy Mountains */}
            <polygon points="-40,780 280,410 610,780" fill="#94a3b8" opacity={0.55} />
            <polygon points="185,525 280,410 375,525 320,505 280,532 240,502" fill="#f8fafc" opacity={0.9} />
            <polygon points="1240,780 1560,440 1940,780" fill="#94a3b8" opacity={0.5} />
            <polygon points="1465,545 1560,440 1655,545 1605,525 1560,550 1515,525" fill="#f8fafc" opacity={0.88} />

            {/* Foreground Snowy Hills & Ground */}
            <ellipse cx="480" cy="860" rx="820" ry="260" fill="#e2e8f0" />
            <ellipse cx="1440" cy="870" rx="860" ry="270" fill="url(#snowHill)" />
            <rect x="0" y="790" width="1920" height="290" fill="#f1f5f9" />

            {/* Snow Cave Dome (Exterior or Glowing Cutaway Interior) */}
            {insideCave ? (
              <g transform="translate(520, 565)">
                {/* Outer snow mound */}
                <path
                  d="M -390 245 Q -360 -220 0 -220 Q 360 -220 390 245 Z"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="6"
                />
                {/* Tiny fresh-air vent at top */}
                <ellipse cx="0" cy="-215" rx="22" ry="10" fill="#38bdf8" />
                {/* Glowing cozy interior cutaway */}
                <path
                  d="M -320 225 Q -290 -155 0 -155 Q 290 -155 320 225 Z"
                  fill="url(#caveWarmth)"
                  stroke="#38bdf8"
                  strokeWidth="5"
                />
                {/* Cozy snow shelf inside */}
                <ellipse cx="-20" cy="195" rx="240" ry="38" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4" />
              </g>
            ) : (
              <g transform="translate(360, 620)">
                <path
                  d="M -230 165 Q -200 -110 0 -110 Q 200 -110 230 165 Z"
                  fill="#f8fafc"
                  stroke="#94a3b8"
                  strokeWidth="5"
                />
                <ellipse cx="0" cy="122" rx="72" ry="62" fill="#0f172a" opacity={0.78} />
                <ellipse cx="0" cy="126" rx="54" ry="46" fill="#fb923c" opacity={0.45} />
              </g>
            )}

            {/* Top-center playful info pill inside safe art zone (y=88..172) */}
            <g transform={`translate(960, 128) scale(${0.92 + 0.08 * enter})`}>
              <rect
                x="-385"
                y="-44"
                width="770"
                height="88"
                rx="44"
                fill="rgba(15, 23, 42, 0.85)"
                stroke="#38bdf8"
                strokeWidth="4"
              />
              <text x="0" y="-6" textAnchor="middle" fill="#fde047" fontSize="21" fontWeight="800">
                {pill.title}
              </text>
              <text x="0" y="26" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">
                {pill.value}
              </text>
            </g>

            {/* Hero Polar Bear Family (Mama Bear & Baby Pip) */}
            {isSleeping ? (
              <g>
                <PolarBear x={515} y={635} scale={1.15} sleeping />
                <PolarBear x={465} y={675} scale={0.62} sleeping />
                {/* Floating Zzz */}
                <text x="640" y={495 + bob} fill="#fde047" fontSize="38" fontWeight="900">
                  Z
                </text>
                <text x="685" y={455 + bob * 0.8} fill="#bae6fd" fontSize="30" fontWeight="900">
                  z
                </text>
                <text x="720" y={422 + bob * 0.6} fill="#ffffff" fontSize="24" fontWeight="900">
                  z
                </text>
              </g>
            ) : (
              <g>
                <PolarBear
                  x={insideCave ? 460 : 650}
                  y={insideCave ? 615 : 620}
                  scale={insideCave ? 0.96 : 1.08 + 0.04 * beat}
                  bob={bob * 0.45}
                />
                <PolarBear
                  x={insideCave ? 625 : 880}
                  y={insideCave ? 670 : isSliding ? 705 : 675}
                  scale={0.62}
                  bob={bob * 0.8}
                  sliding={isSliding}
                />
              </g>
            )}

            {/* Science Secret X-Ray Card */}
            <SecretCard lineIndex={lineIndex} pulse={sparklePulse} />

            {/* Chapter 4 Interactive Quiz Overlay */}
            <QuizOverlay lineIndex={lineIndex} pulse={sparklePulse} />

            {/* Right Hero: Sprouty Arctic Explorer Mascot (y=410..790) */}
            <SproutyArctic
              x={1490}
              y={615}
              bob={bob}
              enter={enter}
              armWave={armWave}
              hasXray={hasXray}
            />

            {/* Next Episode Snowflake Preview (Lines 65..67) */}
            {showSnowflakePreview ? (
              <g transform={`translate(1060, ${380 + bob}) scale(${0.92 + 0.1 * sparklePulse})`}>
                <circle r="115" fill="rgba(15, 23, 42, 0.82)" stroke="#bae6fd" strokeWidth="5" />
                {[0, 60, 120].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <line x1="-75" y1="0" x2="75" y2="0" stroke="#e0f2fe" strokeWidth="10" strokeLinecap="round" />
                    <line x1="42" y1="-22" x2="58" y2="0" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
                    <line x1="42" y1="22" x2="58" y2="0" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
                    <line x1="-42" y1="-22" x2="-58" y2="0" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
                    <line x1="-42" y1="22" x2="-58" y2="0" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
                  </g>
                ))}
                <circle r="16" fill="#fde047" />
              </g>
            ) : null}

            {/* Gentle Falling Snowflakes */}
            {SNOWFLAKES.map((sf, idx) => {
              const sy = ((globalTime * sf.speed + sf.phase * 180) % 860) + 20;
              const sx = sf.x + Math.sin(globalTime * 1.6 + sf.phase) * 28;
              return <circle key={idx} cx={sx} cy={sy} r={sf.size} fill="#ffffff" opacity={0.82} />;
            })}
          </svg>
        );
      }}
    />
  );
};

const def: EpisodeDef = {
  id: "e02",
  component: EpisodeE02,
  flags: { progress: true, chapters: true },
};

export default def;

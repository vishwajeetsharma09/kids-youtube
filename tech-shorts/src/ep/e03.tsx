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
  if (lineIndex === 0) {
    return {
      title: "❄️ WINTER SCIENCE ADVENTURE",
      value: "HOW DO SNOWFLAKES GET 6 SIDES?",
    };
  }
  if (lineIndex <= 4) {
    return {
      title: "☁️ PASTEL WINTER SKY · 3 SECRETS",
      value: "WHY 6 ARMS — NOT 4 OR 8?",
    };
  }
  if (lineIndex <= 9) {
    return {
      title: "🔬 SHRINK-RAY CLOUD-SHIP",
      value: lineIndex === 8 ? "1 SNOW CLOUD = 100s OF POOLS!" : "DIVING INTO THE CLOUD NURSERY!",
    };
  }
  if (lineIndex <= 13) {
    return {
      title: "✨ SECRET #1 · TINY SEED CRYSTAL",
      value: "DUST, POLLEN OR SALT = SNOWFLAKE HEART!",
    };
  }
  if (lineIndex <= 19) {
    return {
      title: "💧 H2O HEXAGON MAGIC (< 32°F)",
      value: "V-SHAPED MOLECULES LOCK INTO 6 SIDES!",
    };
  }
  if (lineIndex <= 24) {
    return {
      title: "🌟 SECRET #2 · 6 CORNERS SPROUT!",
      value: "FROZEN FIREWORKS GROW 6 LACY ARMS!",
    };
  }
  if (lineIndex <= 29) {
    return {
      title: "🌡️ SECRET #3 · CLOUD CAKE LAYERS",
      value:
        lineIndex === 27
          ? "28°F LAYER = FLAT CRYSTAL PLATES"
          : lineIndex === 28
            ? "23°F LAYER = LONG ICE NEEDLES"
            : lineIndex === 29
              ? "5°F LAYER = FEATHERY LACY STARS!"
              : "WARM & CHILLY SKY LAYERS!",
    };
  }
  if (lineIndex <= 35) {
    return {
      title: "🎢 ONE-OF-A-KIND SKY COASTER",
      value: lineIndex >= 34 ? "FLOATING DOWN AT 2 MPH (30 MIN)" : "UNIQUE PATH = UNIQUE SNOWFLAKE!",
    };
  }
  if (lineIndex === 36) {
    return {
      title: "🧤 SOFT MITTEN LANDING!",
      value: "POP! BACK TO EXPLORER SIZE!",
    };
  }
  if (lineIndex <= 43) {
    return {
      title: "🌟 WINTER EXPLORER QUIZ!",
      value: "COUNT 1 · 2 · 3 WITH SPROUTY!",
    };
  }
  if (lineIndex <= 47) {
    return {
      title: "🌈 SURPRISE CRYSTAL SECRET",
      value: "CLEAR ICE + RAINBOW LIGHT = WHITE SNOW!",
    };
  }
  if (lineIndex === 49) {
    return {
      title: "🚀 NEXT ADVENTURE PREVIEW",
      value: "ZOOMING TO SATURN'S ICE RINGS!",
    };
  }
  if (chapterIndex === 4) {
    return {
      title: "❄️ WONDER TAKEAWAY",
      value: "EVERY SNOWFLAKE SHINES TOGETHER!",
    };
  }
  return {
    title: "❄️ WINTER SCIENCE ADVENTURE",
    value: "HOW SNOWFLAKES GET SIX SIDES!",
  };
}

const TWINKLE_STARS = [
  { x: 140, y: 125, r: 4 },
  { x: 310, y: 195, r: 3.5 },
  { x: 490, y: 115, r: 4.5 },
  { x: 670, y: 165, r: 3.2 },
  { x: 1250, y: 160, r: 3.6 },
  { x: 1430, y: 110, r: 4.4 },
  { x: 1620, y: 185, r: 3.5 },
  { x: 1790, y: 130, r: 4.2 },
];

const FALLING_SNOW = [
  { x: 120, speed: 52, size: 6.5, phase: 0.3 },
  { x: 280, speed: 40, size: 5, phase: 1.5 },
  { x: 450, speed: 58, size: 7.5, phase: 2.6 },
  { x: 640, speed: 46, size: 6, phase: 0.8 },
  { x: 830, speed: 55, size: 7, phase: 3.3 },
  { x: 1050, speed: 44, size: 5.5, phase: 1.9 },
  { x: 1260, speed: 60, size: 7.5, phase: 4.1 },
  { x: 1470, speed: 48, size: 6, phase: 2.2 },
  { x: 1660, speed: 54, size: 7, phase: 0.5 },
  { x: 1830, speed: 42, size: 5.5, phase: 3.8 },
];

const HeroSnowflake: React.FC<{
  x: number;
  y: number;
  scale: number;
  rot: number;
  stage: "seed" | "hexagon" | "arms" | "full";
  pulse: number;
  clearCrystal?: boolean;
}> = ({ x, y, scale, rot, stage, pulse, clearCrystal }) => {
  const fillMain = clearCrystal ? "rgba(224, 242, 254, 0.55)" : "url(#iceCrystal)";
  const strokeMain = clearCrystal ? "#ffffff" : "#bae6fd";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rot})`}>
      {/* Soft radial aura */}
      <circle r={175} fill="url(#iceAura)" opacity={0.65 + 0.25 * pulse} />

      {/* Seed crystal / dust speck heart */}
      {stage === "seed" ? (
        <g>
          <circle r={42} fill="#fde047" opacity={0.45 + 0.3 * pulse} />
          <circle r={24} fill="#cbd5e1" stroke="#64748b" strokeWidth={4} />
          <circle cx={-6} cy={-5} r={5} fill="#94a3b8" />
          <circle cx={8} cy={6} r={4} fill="#94a3b8" />
          <circle cx={6} cy={-7} r={3} fill="#ffffff" />
        </g>
      ) : null}

      {/* Hexagon core (shown in hexagon, arms, full) */}
      {stage !== "seed" ? (
        <g>
          <polygon
            points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32"
            fill={fillMain}
            stroke={strokeMain}
            strokeWidth={6}
          />
          <polygon
            points="0,-38 33,-19 33,19 0,38 -33,19 -33,-19"
            fill="rgba(255,255,255,0.35)"
            stroke="#e0f2fe"
            strokeWidth={3}
          />
          {/* Tiny golden seed heart inside */}
          <circle r={11} fill="#fde047" stroke="#f59e0b" strokeWidth={3} />
        </g>
      ) : null}

      {/* 6 Crystal Arms (shown in arms & full) */}
      {stage === "arms" || stage === "full" ? (
        <g>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <line
                x1={0}
                y1={-56}
                x2={0}
                y2={stage === "full" ? -148 : -118}
                stroke={strokeMain}
                strokeWidth={11}
                strokeLinecap="round"
              />
              {/* Inner chevron branch */}
              <line
                x1={-26}
                y1={-105}
                x2={0}
                y2={-82}
                stroke="#7dd3fc"
                strokeWidth={8}
                strokeLinecap="round"
              />
              <line
                x1={26}
                y1={-105}
                x2={0}
                y2={-82}
                stroke="#7dd3fc"
                strokeWidth={8}
                strokeLinecap="round"
              />
              {stage === "full" ? (
                <g>
                  {/* Outer feathery lace branches */}
                  <line
                    x1={-34}
                    y1={-136}
                    x2={0}
                    y2={-112}
                    stroke="#e0f2fe"
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <line
                    x1={34}
                    y1={-136}
                    x2={0}
                    y2={-112}
                    stroke="#e0f2fe"
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <circle cx={0} cy={-152} r={8} fill="#fde047" />
                </g>
              ) : null}
            </g>
          ))}
        </g>
      ) : null}

      {/* Friendly cute storybook face on the snowflake */}
      {stage !== "seed" ? (
        <g>
          <circle cx={-16} cy={-6} r={7} fill="#0f172a" />
          <circle cx={16} cy={-6} r={7} fill="#0f172a" />
          <circle cx={-14} cy={-9} r={2.6} fill="#ffffff" />
          <circle cx={18} cy={-9} r={2.6} fill="#ffffff" />
          <ellipse cx={-26} cy={6} rx={7} ry={4.5} fill="#f472b6" opacity={0.65} />
          <ellipse cx={26} cy={6} rx={7} ry={4.5} fill="#f472b6" opacity={0.65} />
          <path
            d="M -11 10 Q 0 21 11 10"
            fill="none"
            stroke="#0f172a"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      ) : null}
    </g>
  );
};

const SproutyWinter: React.FC<{
  x: number;
  y: number;
  bob: number;
  enter: number;
  armWave: number;
  inCloudShip: boolean;
}> = ({ x, y, bob, enter, armWave, inCloudShip }) => (
  <g transform={`translate(${x}, ${y - bob}) scale(${0.94 + 0.06 * enter})`}>
    {/* Cute puffy Cloud-Ship when inside the sky adventure */}
    {inCloudShip ? (
      <g transform="translate(0, 75)">
        <ellipse cx={0} cy={22} rx={175} ry={48} fill="#f8fafc" stroke="#7dd3fc" strokeWidth={5} />
        <circle cx={-95} cy={-2} r={48} fill="#ffffff" />
        <circle cx={95} cy={-2} r={48} fill="#ffffff" />
        <ellipse cx={0} cy={14} rx={120} ry={34} fill="#38bdf8" stroke="#0284c7" strokeWidth={5} />
        <circle cx={-56} cy={14} r={11} fill="#fde047" />
        <circle cx={0} cy={14} r={11} fill="#f472b6" />
        <circle cx={56} cy={14} r={11} fill="#4ade80" />
      </g>
    ) : null}

    {/* Sprout leaves */}
    <path
      d="M 0 -130 Q -55 -205 -95 -165 Q -55 -105 0 -120 Z"
      fill="#84cc16"
      stroke="#3f6212"
      strokeWidth={4}
    />
    <path
      d="M 0 -130 Q 60 -210 100 -160 Q 55 -100 0 -120 Z"
      fill="#a3e635"
      stroke="#3f6212"
      strokeWidth={4}
    />

    {/* Waving explorer arms */}
    <g transform={`translate(-105, 8) rotate(${-22 - armWave * 0.7})`}>
      <rect x={-52} y={-14} width={60} height={28} rx={14} fill="#84cc16" stroke="#365314" strokeWidth={4} />
      <circle cx={-54} cy={0} r={17} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />
    </g>
    <g transform={`translate(105, 8) rotate(${22 + armWave})`}>
      <rect x={-8} y={-14} width={60} height={28} rx={14} fill="#84cc16" stroke="#365314" strokeWidth={4} />
      <circle cx={54} cy={0} r={17} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />
    </g>

    {/* Round Sprouty body */}
    <circle cx={0} cy={-10} r={112} fill="url(#sproutBody)" stroke="#365314" strokeWidth={5} />

    {/* Cozy winter scarf */}
    <path
      d="M -78 46 Q 0 78 78 46 L 86 76 Q 0 106 -86 76 Z"
      fill="#ef4444"
      stroke="#991b1b"
      strokeWidth={4}
    />
    <rect x={34} y={62} width={34} height={64} rx={12} fill="#dc2626" stroke="#991b1b" strokeWidth={4} />

    {/* Explorer goggles */}
    <rect x={-82} y={-76} width={164} height={32} rx={14} fill="#92400e" />
    <circle cx={-38} cy={-60} r={24} fill="#e0f2fe" stroke="#b45309" strokeWidth={6} />
    <circle cx={38} cy={-60} r={24} fill="#e0f2fe" stroke="#b45309" strokeWidth={6} />

    {/* Sparkling friendly eyes */}
    <circle cx={-36} cy={-12} r={22} fill="#ffffff" />
    <circle cx={36} cy={-12} r={22} fill="#ffffff" />
    <circle cx={-33} cy={-12} r={12} fill="#0f172a" />
    <circle cx={39} cy={-12} r={12} fill="#0f172a" />
    <circle cx={-29} cy={-17} r={4.5} fill="#ffffff" />
    <circle cx={43} cy={-17} r={4.5} fill="#ffffff" />

    {/* Rosy cheeks & happy smile */}
    <ellipse cx={-64} cy={18} rx={16} ry={10} fill="#fb7185" opacity={0.6} />
    <ellipse cx={64} cy={18} rx={16} ry={10} fill="#fb7185" opacity={0.6} />
    <path d="M -32 24 Q 0 56 32 24" fill="none" stroke="#1e293b" strokeWidth={7} strokeLinecap="round" />

    {/* Little boots (hidden when tucked in cloud-ship) */}
    {!inCloudShip ? (
      <g>
        <rect x={-42} y={96} width={24} height={52} rx={11} fill="#65a30d" stroke="#365314" strokeWidth={4} />
        <rect x={18} y={96} width={24} height={52} rx={11} fill="#65a30d" stroke="#365314" strokeWidth={4} />
      </g>
    ) : null}
  </g>
);

const MoleculeRing: React.FC<{ globalTime: number; lineIndex: number }> = ({ globalTime, lineIndex }) => {
  const locked = lineIndex >= 16;
  return (
    <g transform="translate(520, 490)">
      <rect
        x={-260}
        y={-210}
        width={520}
        height={410}
        rx={42}
        fill="rgba(15, 23, 42, 0.84)"
        stroke="#38bdf8"
        strokeWidth={5}
      />
      <text x={0} y={-158} textAnchor="middle" fill="#fde047" fontSize={26} fontWeight={900}>
        {locked ? "❄️ < 32°F: 6-SIDED H2O RING!" : "💧 WARM BOUNCING H2O"}
      </text>

      {/* 6 V-shaped H2O molecules */}
      {[0, 1, 2, 3, 4, 5].map((idx) => {
        const angle = (idx * 60 * Math.PI) / 180;
        const bounceX = locked ? 0 : Math.sin(globalTime * 4.5 + idx * 1.4) * 32;
        const bounceY = locked ? 0 : Math.cos(globalTime * 4.2 + idx * 1.7) * 26;
        const radius = locked ? 105 : 118;
        const mx = Math.cos(angle) * radius + bounceX;
        const my = Math.sin(angle) * radius + bounceY;
        const rotDeg = locked ? idx * 60 + 90 : (globalTime * 90 + idx * 60) % 360;

        return (
          <g key={idx} transform={`translate(${mx}, ${my + 18}) rotate(${rotDeg})`}>
            {/* V-shaped arms */}
            <line x1={0} y1={0} x2={-22} y2={-20} stroke="#e0f2fe" strokeWidth={7} strokeLinecap="round" />
            <line x1={0} y1={0} x2={22} y2={-20} stroke="#e0f2fe" strokeWidth={7} strokeLinecap="round" />
            <circle cx={-24} cy={-22} r={10} fill="#ffffff" stroke="#38bdf8" strokeWidth={3} />
            <circle cx={24} cy={-22} r={10} fill="#ffffff" stroke="#38bdf8" strokeWidth={3} />
            <circle cx={0} cy={0} r={18} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />
          </g>
        );
      })}

      {/* Honeycomb comparison badge on line 18 */}
      {lineIndex === 18 ? (
        <g transform="translate(175, 130)">
          <polygon
            points="0,-42 36,-21 36,21 0,42 -36,21 -36,-21"
            fill="#facc15"
            stroke="#b45309"
            strokeWidth={4}
          />
          <text x={0} y={7} textAnchor="middle" fill="#451a03" fontSize={18} fontWeight={900}>
            6 SIDES
          </text>
        </g>
      ) : null}
    </g>
  );
};

const CloudLayersDiagram: React.FC<{ lineIndex: number; pulse: number }> = ({ lineIndex, pulse }) => {
  const layers = [
    { temp: "5°F", label: "FEATHERY LACY STARS", color: "#312e81", active: lineIndex === 29 },
    { temp: "23°F", label: "SLENDER ICE NEEDLES", color: "#0369a1", active: lineIndex === 28 },
    { temp: "28°F", label: "FLAT CRYSTAL PLATES", color: "#0284c7", active: lineIndex === 27 },
  ];

  return (
    <g transform="translate(470, 485)">
      <rect
        x={-280}
        y={-215}
        width={560}
        height={420}
        rx={42}
        fill="rgba(15, 23, 42, 0.84)"
        stroke="#f472b6"
        strokeWidth={5}
      />
      <text x={0} y={-160} textAnchor="middle" fill="#fde047" fontSize={26} fontWeight={900}>
        🎂 CLOUD TEMPERATURE LAYERS
      </text>
      {layers.map((layer, idx) => {
        const ly = -92 + idx * 105;
        return (
          <g key={layer.temp} transform={`translate(0, ${ly}) scale(${layer.active ? 1.04 + 0.03 * pulse : 0.98})`}>
            <rect
              x={-235}
              y={-40}
              width={470}
              height={80}
              rx={24}
              fill={layer.color}
              stroke={layer.active ? "#fde047" : "#bae6fd"}
              strokeWidth={layer.active ? 5 : 3}
            />
            <text x={-195} y={10} fill="#fde047" fontSize={30} fontWeight={900}>
              {layer.temp}
            </text>
            <text x={-95} y={9} fill="#ffffff" fontSize={23} fontWeight={800}>
              {layer.label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const QuizOverlay: React.FC<{ lineIndex: number; pulse: number }> = ({ lineIndex, pulse }) => {
  if (lineIndex < 37 || lineIndex > 43) return null;

  let qTitle = "3-QUESTION WINTER QUIZ!";
  let qAnswer = "GET READY TO COUNT 1 · 2 · 3!";
  let showAnswer = false;

  if (lineIndex === 38 || lineIndex === 39) {
    qTitle = "Q1: SNOWFLAKE'S TINY CENTER HELPER?";
    qAnswer = "✨ DUST, POLLEN OR SEA SALT!";
    showAnswer = lineIndex === 39;
  } else if (lineIndex === 40 || lineIndex === 41) {
    qTitle = "Q2: HOW MANY SIDES IN THE RING?";
    qAnswer = "⬡ 6 SIDES · A CRYSTAL HEXAGON!";
    showAnswer = lineIndex === 41;
  } else if (lineIndex === 42 || lineIndex === 43) {
    qTitle = "Q3: CAN TWO SNOWFLAKES MATCH 100%?";
    qAnswer = "❄️ FALSE! EVERY PATH IS UNIQUE!";
    showAnswer = lineIndex === 43;
  }

  return (
    <g transform="translate(960, 340)">
      <rect
        x={-370}
        y={-115}
        width={740}
        height={230}
        rx={38}
        fill="rgba(15, 23, 42, 0.88)"
        stroke="#fde047"
        strokeWidth={5}
      />
      <text x={0} y={-60} textAnchor="middle" fill="#38bdf8" fontSize={25} fontWeight={900}>
        {qTitle}
      </text>

      {[1, 2, 3].map((num, idx) => {
        const s = clamp01(pulse + idx * 0.14);
        return (
          <g key={num} transform={`translate(${(idx - 1) * 140}, 8) scale(${0.88 + 0.14 * s})`}>
            <circle r={38} fill="#fde047" stroke="#f59e0b" strokeWidth={5} />
            <text y={12} textAnchor="middle" fill="#1e1b4b" fontSize={36} fontWeight={900}>
              {num}
            </text>
          </g>
        );
      })}

      <text
        x={0}
        y={86}
        textAnchor="middle"
        fill={showAnswer ? "#4ade80" : "#f472b6"}
        fontSize={26}
        fontWeight={900}
      >
        {showAnswer ? qAnswer : "COUNT 1 · 2 · 3 WITH SPROUTY!"}
      </text>
    </g>
  );
};

export const EpisodeE03: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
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
        const tTrigger = at(line, lineIndex === 0 ? "snowflakes" : "hexagon", 0.2);
        const beat = interpolate(sceneTime, [tTrigger, tTrigger + 0.4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const bob = Math.sin(globalTime * 2.5) * 10;
        const armWave = Math.sin(globalTime * 4.2) * 14;
        const cloudDrift = (globalTime * 20) % 2100;
        const sparklePulse = 0.6 + 0.4 * Math.sin(globalTime * 5);
        const gentleSpin = (globalTime * 14) % 360;

        const pill = getPillInfo(lineIndex, chapterIndex);
        const inCloud = lineIndex >= 5 && lineIndex <= 35;
        const showMolecules = lineIndex >= 14 && lineIndex <= 18;
        const showCloudLayers = lineIndex >= 26 && lineIndex <= 29;
        const showMitten = lineIndex === 2 || lineIndex === 36;
        const showRainbowPrism = lineIndex >= 45 && lineIndex <= 47;
        const showSaturn = lineIndex === 49;

        let flakeStage: "seed" | "hexagon" | "arms" | "full" = "full";
        if (lineIndex >= 10 && lineIndex <= 13) flakeStage = "seed";
        else if (lineIndex >= 19 && lineIndex <= 22) flakeStage = "hexagon";
        else if (lineIndex >= 23 && lineIndex <= 23) flakeStage = "arms";

        const skyTop = chapterIndex === 3 ? "#312e81" : inCloud ? "#0369a1" : "#1e3a8a";
        const skyMid = chapterIndex === 3 ? "#7c3aed" : inCloud ? "#38bdf8" : "#60a5fa";
        const skyBot = inCloud ? "#fbcfe8" : "#e0f2fe";

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <defs>
              <linearGradient id="winterSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} />
                <stop offset="60%" stopColor={skyMid} />
                <stop offset="100%" stopColor={skyBot} />
              </linearGradient>
              <linearGradient id="snowHill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>
              <linearGradient id="iceCrystal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
              <radialGradient id="iceAura" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.85} />
                <stop offset="55%" stopColor="#38bdf8" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
              </radialGradient>
              <radialGradient id="winterSun" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.95} />
                <stop offset="60%" stopColor="#fde047" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#fde047" stopOpacity={0} />
              </radialGradient>
              <linearGradient id="sproutBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#4d7c0f" />
              </linearGradient>
            </defs>

            {/* Full-bleed pastel winter sky */}
            <rect width="1920" height="1080" fill="url(#winterSky)" />

            {/* Warm glowing winter sun */}
            <circle cx="1640" cy="210" r="190" fill="url(#winterSun)" />
            <circle cx="1640" cy="210" r="78" fill="#fef08a" />

            {/* Twinkling stars in upper sky */}
            {TWINKLE_STARS.map((st, idx) => (
              <circle
                key={idx}
                cx={st.x}
                cy={st.y}
                r={st.r * (0.8 + 0.35 * Math.sin(globalTime * 3 + idx))}
                fill="#fef9c3"
                opacity={0.85}
              />
            ))}

            {/* Drifting cotton-candy clouds */}
            {[0, 1, 2].map((c) => {
              const cx = ((cloudDrift + c * 680) % 2150) - 180;
              const cy = 175 + (c % 2) * 85;
              return (
                <g key={c} transform={`translate(${cx}, ${cy})`} opacity={0.88}>
                  <ellipse cx={0} cy={0} rx={125} ry={46} fill={inCloud ? "#fce7f3" : "#ffffff"} />
                  <circle cx={-48} cy={-24} r={46} fill={inCloud ? "#fce7f3" : "#ffffff"} />
                  <circle cx={30} cy={-30} r={54} fill={inCloud ? "#fce7f3" : "#ffffff"} />
                </g>
              );
            })}

            {/* Ground snowy hills & cozy pine trees (below cloud level when not inside cloud) */}
            {!inCloud ? (
              <g>
                <ellipse cx="460" cy="855" rx="780" ry="240" fill="#e0f2fe" />
                <ellipse cx="1460" cy="865" rx="840" ry="260" fill="url(#snowHill)" />
                <rect x="0" y="795" width="1920" height="285" fill="#bae6fd" />
                {/* Cute pine trees */}
                {[210, 340, 1680, 1790].map((tx, idx) => (
                  <g key={tx} transform={`translate(${tx}, ${695 + (idx % 2) * 28})`}>
                    <polygon points="0,-110 -52,0 52,0" fill="#0f766e" />
                    <polygon points="0,-145 -38,-55 38,-55" fill="#14b8a6" />
                    <polygon points="0,-145 -20,-98 20,-98" fill="#ffffff" />
                  </g>
                ))}
              </g>
            ) : (
              /* Soft cloud nursery floor when shrunk inside the snow cloud */
              <g opacity={0.9}>
                <ellipse cx="380" cy="850" rx="520" ry="150" fill="#e0f2fe" />
                <ellipse cx="960" cy="870" rx="560" ry="160" fill="#fce7f3" />
                <ellipse cx="1540" cy="850" rx="520" ry="150" fill="#e0f2fe" />
              </g>
            )}

            {/* Top-center playful info pill inside safe art zone (y=88..172) */}
            <g transform={`translate(960, 128) scale(${0.92 + 0.08 * enter})`}>
              <rect
                x={-390}
                y={-44}
                width={780}
                height={88}
                rx={44}
                fill="rgba(15, 23, 42, 0.85)"
                stroke="#38bdf8"
                strokeWidth={4}
              />
              <text x={0} y={-6} textAnchor="middle" fill="#fde047" fontSize={21} fontWeight={800}>
                {pill.title}
              </text>
              <text x={0} y={26} textAnchor="middle" fill="#ffffff" fontSize={26} fontWeight={900}>
                {pill.value}
              </text>
            </g>

            {/* Left Hero: Snowflake Crystal OR Science Diagrams */}
            {showMolecules ? (
              <MoleculeRing globalTime={globalTime} lineIndex={lineIndex} />
            ) : showCloudLayers ? (
              <CloudLayersDiagram lineIndex={lineIndex} pulse={sparklePulse} />
            ) : (
              <HeroSnowflake
                x={560}
                y={485 + bob * 0.65}
                scale={1.08 + 0.08 * beat}
                rot={gentleSpin}
                stage={flakeStage}
                pulse={sparklePulse}
                clearCrystal={showRainbowPrism}
              />
            )}

            {/* Cozy Red Knitted Mitten on lines 2 & 36 */}
            {showMitten ? (
              <g transform={`translate(560, ${675 + bob * 0.4}) rotate(-10)`}>
                <rect x={-72} y={-40} width={144} height={150} rx={65} fill="#ef4444" stroke="#991b1b" strokeWidth={5} />
                <ellipse cx={76} cy={22} rx={36} ry={52} transform="rotate(28 76 22)" fill="#ef4444" stroke="#991b1b" strokeWidth={5} />
                <rect x={-78} y={76} width={156} height={36} rx={14} fill="#fef08a" stroke="#b45309" strokeWidth={4} />
              </g>
            ) : null}

            {/* Rainbow Light Refraction Rays on lines 45..47 */}
            {showRainbowPrism ? (
              <g transform="translate(860, 460)" opacity={0.9}>
                {["#ef4444", "#fb923c", "#fde047", "#4ade80", "#38bdf8", "#a855f7"].map((col, idx) => (
                  <line
                    key={col}
                    x1={-120}
                    y1={-40 + idx * 14}
                    x2={140}
                    y2={-95 + idx * 36}
                    stroke={col}
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            ) : null}

            {/* Chapter 4 Interactive Quiz Overlay */}
            <QuizOverlay lineIndex={lineIndex} pulse={sparklePulse} />

            {/* Right Hero: Sprouty Winter Explorer Mascot (y=360..790) */}
            <SproutyWinter
              x={1420}
              y={565}
              bob={bob}
              enter={enter}
              armWave={armWave}
              inCloudShip={inCloud || lineIndex === 0 || lineIndex === 5}
            />

            {/* Next Episode Saturn Preview (Line 49) */}
            {showSaturn ? (
              <g transform={`translate(960, ${380 + bob}) scale(${0.94 + 0.08 * sparklePulse})`}>
                <circle r={120} fill="rgba(15, 23, 42, 0.85)" stroke="#fde047" strokeWidth={5} />
                <ellipse cx={0} cy={0} rx={96} ry={28} transform="rotate(-18)" fill="none" stroke="#f472b6" strokeWidth={12} />
                <circle r={48} fill="#fde047" stroke="#f59e0b" strokeWidth={4} />
                <ellipse cx={0} cy={0} rx={96} ry={28} transform="rotate(-18)" fill="none" stroke="#38bdf8" strokeWidth={6} strokeDasharray="120 200" />
              </g>
            ) : null}

            {/* Gentle Falling Snowflakes */}
            {FALLING_SNOW.map((sf, idx) => {
              const sy = ((globalTime * sf.speed + sf.phase * 180) % 850) + 25;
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
  id: "e03",
  component: EpisodeE03,
  flags: { neon: true },
};

export default def;

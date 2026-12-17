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
  if (lineIndex === 0) {
    return {
      title: "🐳 OCEAN SUPERPOWERS · 5-CHAPTER QUEST",
      value: "SPLASH! WHICH FRIEND GLOWS IN THE DARK?",
    };
  }
  if (lineIndex <= 5) {
    return {
      title: "🤿 SPROUTY'S BUBBLE SUBMARINE",
      value: lineIndex === 5 ? "DIVING FOR SUPERPOWER #1!" : "5 GIANT OCEAN SUPERPOWERS!",
    };
  }
  if (lineIndex <= 11) {
    if (lineIndex <= 7) {
      return {
        title: "🐳 SUPERPOWER #1 · BLUE WHALE",
        value: lineIndex === 6 ? "LONGER THAN 3 SCHOOL BUSES!" : "BIGGEST ANIMAL ON EARTH!",
      };
    }
    if (lineIndex === 8) {
      return {
        title: "👅 GIANT WHALE FACT",
        value: "TONGUE = WEIGHT OF 1 ELEPHANT!",
      };
    }
    if (lineIndex <= 10) {
      return {
        title: "❤️ THUMP-THUMP · WHALE HEART",
        value: lineIndex === 9 ? "HEART SIZE = FAMILY CAR!" : "SLOWS DOWN ON KRILL DIVES",
      };
    }
    return {
      title: "🎵 SUPERPOWER #1 UNLOCKED!",
      value: "UNDERWATER SONGS TRAVEL 100s OF MILES!",
    };
  }
  if (lineIndex <= 19) {
    if (lineIndex === 12) {
      return {
        title: "🪸 STEERING TO CORAL REEF",
        value: "NEXT UP: SUPERPOWER #2!",
      };
    }
    if (lineIndex <= 15) {
      return {
        title: "🐙 SUPERPOWER #2 · CLEVER OCTOPUS",
        value: "COLOR CAMOUFLAGE IN < 1 SECOND!",
      };
    }
    if (lineIndex === 16) {
      return {
        title: "🐙 8 SQUISHY ARMS",
        value: "SUCTION CUPS TASTE EVERYTHING!",
      };
    }
    if (lineIndex <= 18) {
      return {
        title: "💙 3 HEARTS · BRIGHT BLUE BLOOD",
        value: "2 FOR GILLS · 1 FOR BODY!",
      };
    }
    return {
      title: "📡 SUBMARINE RADAR PING!",
      value: "FLOATING UP TO SUPERPOWER #3!",
    };
  }
  if (lineIndex <= 26) {
    if (lineIndex <= 22) {
      return {
        title: "🦦 SUPERPOWER #3 · SEA OTTER",
        value: lineIndex === 22 ? "1,000,000 HAIRS PER SQ INCH!" : "COZIEST FUR COAT ON EARTH!",
      };
    }
    if (lineIndex <= 24) {
      return {
        title: "🌿 GOLDEN KELP BLANKET",
        value: "ANCHORED & HOLDING PAWS!",
      };
    }
    return {
      title: "🪨 TAP-TAP-CRACK! TOOL TRICK",
      value: "FAVORITE FLAT ROCK IN POCKET!",
    };
  }
  if (lineIndex <= 35) {
    if (lineIndex <= 28) {
      return {
        title: "🔦 TWILIGHT ZONE · 200+ METERS",
        value: "TWINKLING BLUE-GREEN LIGHTS!",
      };
    }
    if (lineIndex <= 30) {
      return {
        title: "✨ SUPERPOWER #4 · BIOLUMINESCENCE",
        value: "LANTERNFISH BELLY FLASHLIGHTS!",
      };
    }
    return {
      title: "🎆 BIGGEST MIGRATION ON EARTH",
      value: "NIGHTTIME UNDERWATER FIREWORK PARADE!",
    };
  }
  if (lineIndex <= 44) {
    return {
      title: "🧠 SUPERPOWER #5 · YOUR SUPER BRAIN!",
      value:
        lineIndex <= 38
          ? "QUIZ #1: GIANT ELEPHANT TONGUE!"
          : lineIndex <= 41
            ? "QUIZ #2: HOW MANY OCTOPUS HEARTS?"
            : lineIndex <= 43
              ? "QUIZ #3: KELP BLANKET & ROCK TOOL!"
              : "BONUS CHEER: TWILIGHT PARADE!",
    };
  }
  if (lineIndex <= 48) {
    return {
      title: "🌟 SPARKLE METER · 100%!",
      value: lineIndex === 45 ? "EVERY OCEAN MYSTERY SOLVED!" : "PROTECT OUR BIG BLUE OCEAN!",
    };
  }
  return {
    title: "👩‍🔬 NEXT ON WONDERSPROUT KIDS",
    value: "SPROUTY'S KITCHEN SCIENCE LAB!",
  };
}

const SproutySubmarine: React.FC<{
  x: number;
  y: number;
  scale?: number;
  waveAngle?: number;
  sparklePulse: number;
  blink?: boolean;
  headlightsOn?: boolean;
  inSub?: boolean;
  chefHat?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  waveAngle = 0,
  sparklePulse,
  blink = false,
  headlightsOn = false,
  inSub = true,
  chefHat = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {inSub ? (
      <g>
        {/* Headlight beam in deep water */}
        {headlightsOn ? (
          <path
            d="M -215 10 L -540 -120 L -540 140 Z"
            fill="url(#subBeam)"
            opacity={0.55 + 0.25 * sparklePulse}
          />
        ) : null}
        {/* Propeller tail */}
        <rect x="195" y="-12" width="38" height="24" rx="10" fill="#f97316" stroke="#9a3412" strokeWidth="4" />
        <ellipse
          cx="238"
          cy="-26"
          rx="10"
          ry="24"
          fill="#fde047"
          stroke="#b45309"
          strokeWidth="3"
          transform={`rotate(${waveAngle * 1.4} 238 0)`}
        />
        <ellipse
          cx="238"
          cy="26"
          rx="10"
          ry="24"
          fill="#fde047"
          stroke="#b45309"
          strokeWidth="3"
          transform={`rotate(${waveAngle * 1.4} 238 0)`}
        />
        {/* Periscope */}
        <path
          d="M 18 -135 L 18 -182 Q 18 -198 -8 -198 L -28 -198"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <circle cx="-30" cy="-198" r="14" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" />
        {/* Bubble-powered yellow submarine hull */}
        <ellipse cx="0" cy="18" rx="210" ry="138" fill="url(#yellowSub)" stroke="#b45309" strokeWidth="6" />
        <ellipse cx="0" cy="76" rx="194" ry="34" fill="#fb923c" stroke="#9a3412" strokeWidth="5" />
        <circle cx="-95" cy="76" r="11" fill="#fef08a" />
        <circle cx="0" cy="76" r="11" fill="#fef08a" />
        <circle cx="95" cy="76" r="11" fill="#fef08a" />
        {/* Front headlight */}
        <circle cx="-206" cy="14" r="22" fill="#fef08a" stroke="#b45309" strokeWidth="5" />
        {/* Round viewing dome */}
        <circle cx="-12" cy="-8" r="108" fill="url(#glassDome)" stroke="#0284c7" strokeWidth="6" />
        <ellipse cx="-52" cy="-64" rx="34" ry="13" transform="rotate(-24 -52 -64)" fill="#ffffff" opacity={0.6} />
      </g>
    ) : null}

    {/* Sprouty mascot */}
    <g transform="translate(-12, 8)">
      {/* Sprout leaves */}
      {!chefHat ? (
        <g>
          <path d="M 0 -86 Q -42 -142 -74 -114 Q -42 -68 0 -80 Z" fill="#84cc16" stroke="#3f6212" strokeWidth="4" />
          <path d="M 0 -86 Q 46 -146 78 -110 Q 42 -66 0 -80 Z" fill="#a3e635" stroke="#3f6212" strokeWidth="4" />
        </g>
      ) : (
        <g transform="translate(0, -96)">
          {/* Tall Chef Hat for Kitchen Science Lab preview */}
          <path
            d="M -48 10 L -56 -48 Q -74 -92 -28 -96 Q 0 -116 28 -96 Q 74 -92 56 -48 L 48 10 Z"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="4"
          />
          <rect x="-52" y="2" width="104" height="22" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
        </g>
      )}

      {/* Round cute green body */}
      <circle cx="0" cy="0" r="76" fill="url(#sproutBody)" stroke="#365314" strokeWidth="5" />

      {/* Shiny diving goggles */}
      {!chefHat ? (
        <g>
          <rect x="-60" y="-48" width="120" height="22" rx="10" fill="#0284c7" />
          <circle cx="-26" cy="-37" r="18" fill="#e0f2fe" stroke="#0369a1" strokeWidth="5" />
          <circle cx="26" cy="-37" r="18" fill="#e0f2fe" stroke="#0369a1" strokeWidth="5" />
        </g>
      ) : null}

      {/* Expressive eyes */}
      {blink ? (
        <g stroke="#1e293b" strokeWidth="5" strokeLinecap="round">
          <path d="M -38 -4 Q -24 4 -10 -4" fill="none" />
          <path d="M 10 -4 Q 24 4 38 -4" fill="none" />
        </g>
      ) : (
        <g>
          <circle cx="-24" cy="-4" r="16" fill="#ffffff" />
          <circle cx="24" cy="-4" r="16" fill="#ffffff" />
          <circle cx="-22" cy="-4" r="9" fill="#0f172a" />
          <circle cx="26" cy="-4" r="9" fill="#0f172a" />
          <circle cx="-19" cy="-8" r="3.5" fill="#ffffff" />
          <circle cx="29" cy="-8" r="3.5" fill="#ffffff" />
        </g>
      )}

      {/* Rosy cheeks & smile */}
      <ellipse cx="-46" cy="15" rx="12" ry="7" fill="#fb7185" opacity={0.6} />
      <ellipse cx="46" cy="15" rx="12" ry="7" fill="#fb7185" opacity={0.6} />
      <path d="M -24 20 Q 0 44 24 20" fill="none" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />

      {/* Waving arm */}
      <g transform={`translate(66, 16) rotate(${waveAngle})`}>
        <rect x="0" y="-10" width="38" height="20" rx="10" fill="#a3e635" stroke="#365314" strokeWidth="4" />
        <circle cx="40" cy="0" r="11" fill="#bef264" stroke="#365314" strokeWidth="4" />
      </g>

      {/* Golden star badge */}
      <polygon
        points="0,34 6,46 19,48 9,57 12,70 0,63 -12,70 -9,57 -19,48 -6,46"
        fill="#fde047"
        stroke="#b45309"
        strokeWidth="3"
      />
    </g>
  </g>
);

const BlueWhaleHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tailAngle: number;
  showTongue?: boolean;
  showHeart?: boolean;
  showSong?: boolean;
  heartPulse: number;
  sparklePulse: number;
}> = ({
  x,
  y,
  scale = 1,
  tailAngle,
  showTongue = false,
  showHeart = false,
  showSong = false,
  heartPulse,
  sparklePulse,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Tail fluke */}
    <g transform={`translate(-245, 18) rotate(${tailAngle})`}>
      <path
        d="M 18 -14 Q -85 -48 -140 -95 Q -120 -18 -75 0 Q -120 18 -140 95 Q -85 48 18 14 Z"
        fill="url(#whaleBody)"
        stroke="#1e3a8a"
        strokeWidth="5"
      />
    </g>
    {/* Main chubby whale body */}
    <path
      d="M -255 18 Q -210 -138 65 -140 Q 255 -135 285 10 Q 290 120 95 128 Q -135 130 -255 18 Z"
      fill="url(#whaleBody)"
      stroke="#1e3a8a"
      strokeWidth="6"
    />
    {/* Pale grooved belly */}
    <path
      d="M -165 55 Q 15 140 245 78 Q 205 130 65 132 Q -95 130 -165 55 Z"
      fill="#bae6fd"
    />
    {/* Friendly eye */}
    <circle cx="178" cy="-26" r="24" fill="#ffffff" stroke="#1e3a8a" strokeWidth="4" />
    <circle cx="183" cy="-26" r="13" fill="#0f172a" />
    <circle cx="187" cy="-32" r="5" fill="#ffffff" />
    {/* Rosy cheek & big smile */}
    <ellipse cx="145" cy="14" rx="18" ry="10" fill="#f472b6" opacity={0.55} />
    <path d="M 162 42 Q 222 60 272 24" fill="none" stroke="#1e3a8a" strokeWidth="6" strokeLinecap="round" />
    {/* Side flipper */}
    <path
      d="M 42 54 Q 10 148 -58 142 Q -28 84 6 48 Z"
      fill="#38bdf8"
      stroke="#1e3a8a"
      strokeWidth="5"
    />
    {/* Blowhole water spout */}
    <g transform="translate(88, -148)" opacity={0.85}>
      <path d="M 0 8 Q -28 -54 -64 -48" fill="none" stroke="#e0f2fe" strokeWidth="10" strokeLinecap="round" />
      <path d="M 0 8 Q 28 -54 64 -48" fill="none" stroke="#e0f2fe" strokeWidth="10" strokeLinecap="round" />
      <circle cx="-66" cy="-46" r="9" fill="#ffffff" />
      <circle cx="66" cy="-46" r="9" fill="#ffffff" />
    </g>

    {/* Optional silly pink tongue */}
    {showTongue ? (
      <path
        d="M 215 38 Q 285 45 278 88 Q 245 104 202 68 Z"
        fill="#fb7185"
        stroke="#be123c"
        strokeWidth="4"
      />
    ) : null}

    {/* Optional glowing car-sized heart */}
    {showHeart ? (
      <g transform={`translate(35, -8) scale(${0.92 + 0.16 * heartPulse})`}>
        <circle r="68" fill="url(#heartGlow)" />
        <path
          d="M 0 38 C -46 8 -54 -34 -22 -44 C -6 -48 0 -32 0 -24 C 0 -32 6 -48 22 -44 C 54 -34 46 8 0 38 Z"
          fill="#fb7185"
          stroke="#ffffff"
          strokeWidth="4"
        />
      </g>
    ) : null}

    {/* Optional echoing whale song soundwaves */}
    {showSong ? (
      <g transform="translate(305, -25)">
        {[0, 1, 2].map((r) => (
          <path
            key={r}
            d={`M ${20 + r * 36} ${-48 - r * 20} Q ${54 + r * 42} 0 ${20 + r * 36} ${48 + r * 20}`}
            fill="none"
            stroke="#fde047"
            strokeWidth="6"
            strokeLinecap="round"
            opacity={0.45 + 0.45 * sparklePulse}
          />
        ))}
        <text x="85" y="-65" fill="#fef08a" fontSize="42" fontWeight="900">
          🎵
        </text>
        <text x="135" y="15" fill="#bae6fd" fontSize="36" fontWeight="900">
          🎶
        </text>
      </g>
    ) : null}
  </g>
);

const OctopusHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  wiggle: number;
  colorMode: "sand" | "orange" | "purple";
  showThreeHearts?: boolean;
  heartPulse: number;
}> = ({ x, y, scale = 1, wiggle, colorMode, showThreeHearts = false, heartPulse }) => {
  const fillMain = colorMode === "sand" ? "#eab308" : colorMode === "orange" ? "#fb923c" : "#a855f7";
  const fillLight = colorMode === "sand" ? "#fef08a" : colorMode === "orange" ? "#fed7aa" : "#e9d5ff";
  const strokeCol = colorMode === "sand" ? "#854d0e" : colorMode === "orange" ? "#9a3412" : "#581c87";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 8 wiggly arms */}
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((idx) => {
        const angle = (idx - 0.5) * 22 + Math.sin(wiggle + idx * 0.9) * 9;
        const armLen = 145 + (idx % 2) * 18;
        return (
          <g key={idx} transform={`translate(${(idx - 0.5) * 22}, 58) rotate(${angle})`}>
            <path
              d={`M -16 0 Q -12 ${armLen * 0.55} 0 ${armLen} Q 18 ${armLen * 0.55} 16 0 Z`}
              fill={fillMain}
              stroke={strokeCol}
              strokeWidth="4"
            />
            <circle cx="0" cy={armLen * 0.45} r="7" fill={fillLight} />
            <circle cx="0" cy={armLen * 0.72} r="6" fill={fillLight} />
          </g>
        );
      })}
      {/* Big round octopus head */}
      <ellipse cx="0" cy="-22" rx="122" ry="112" fill={fillMain} stroke={strokeCol} strokeWidth="6" />
      <ellipse cx="-42" cy="-76" rx="34" ry="16" transform="rotate(-20 -42 -76)" fill={fillLight} opacity={0.65} />
      {/* Big expressive eyes */}
      <circle cx="-42" cy="-14" r="28" fill="#ffffff" stroke={strokeCol} strokeWidth="4" />
      <circle cx="42" cy="-14" r="28" fill="#ffffff" stroke={strokeCol} strokeWidth="4" />
      <circle cx="-38" cy="-14" r="15" fill="#0f172a" />
      <circle cx="46" cy="-14" r="15" fill="#0f172a" />
      <circle cx="-33" cy="-20" r="6" fill="#ffffff" />
      <circle cx="51" cy="-20" r="6" fill="#ffffff" />
      {/* Cute smile */}
      <path d="M -26 28 Q 0 54 26 28" fill="none" stroke={strokeCol} strokeWidth="6" strokeLinecap="round" />

      {/* 3 glowing hearts */}
      {showThreeHearts ? (
        <g transform={`translate(0, -18) scale(${0.92 + 0.14 * heartPulse})`}>
          {[-54, 0, 54].map((hx, i) => (
            <g key={i} transform={`translate(${hx}, ${i === 1 ? -18 : 8})`}>
              <path
                d="M 0 18 C -20 4 -24 -16 -10 -20 C -2 -22 0 -14 0 -10 C 0 -14 2 -22 10 -20 C 24 -16 20 4 0 18 Z"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="3"
              />
            </g>
          ))}
        </g>
      ) : null}
    </g>
  );
};

const SeaOtterHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bob: number;
  showKelp?: boolean;
  showRock?: boolean;
  showBuddy?: boolean;
}> = ({ x, y, scale = 1, bob, showKelp = false, showRock = false, showBuddy = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Golden kelp blanket ribbons */}
    {showKelp ? (
      <g>
        <path
          d="M -240 42 Q -120 -18 0 38 Q 120 88 245 18"
          fill="none"
          stroke="#eab308"
          strokeWidth="26"
          strokeLinecap="round"
          opacity={0.9}
        />
        <path
          d="M -220 74 Q -90 112 35 64 Q 150 26 230 68"
          fill="none"
          stroke="#ca8a04"
          strokeWidth="18"
          strokeLinecap="round"
          opacity={0.85}
        />
      </g>
    ) : null}

    {/* Main floating sea otter on back */}
    <g transform={`translate(0, ${bob * 0.5})`}>
      {/* Tail & webbed feet */}
      <ellipse cx="155" cy="24" rx="58" ry="26" fill="#78350f" stroke="#451a03" strokeWidth="5" />
      <ellipse cx="132" cy="-22" rx="22" ry="34" transform="rotate(24 132 -22)" fill="#92400e" stroke="#451a03" strokeWidth="4" />
      {/* Fluffy body */}
      <ellipse cx="12" cy="18" rx="132" ry="74" fill="#92400e" stroke="#451a03" strokeWidth="5" />
      <ellipse cx="16" cy="2" rx="92" ry="44" fill="#d97706" />
      {/* Cute round head */}
      <circle cx="-116" cy="-16" r="64" fill="#b45309" stroke="#451a03" strokeWidth="5" />
      <circle cx="-122" cy="-12" r="46" fill="#fde68a" />
      {/* Ears */}
      <circle cx="-154" cy="-68" r="16" fill="#78350f" stroke="#451a03" strokeWidth="4" />
      <circle cx="-82" cy="-68" r="16" fill="#78350f" stroke="#451a03" strokeWidth="4" />
      {/* Eyes & nose */}
      <circle cx="-138" cy="-24" r="10" fill="#0f172a" />
      <circle cx="-102" cy="-24" r="10" fill="#0f172a" />
      <circle cx="-135" cy="-28" r="3.5" fill="#ffffff" />
      <circle cx="-99" cy="-28" r="3.5" fill="#ffffff" />
      <ellipse cx="-120" cy="-6" rx="12" ry="8" fill="#451a03" />
      <path d="M -134 10 Q -120 24 -106 10" fill="none" stroke="#451a03" strokeWidth="4" strokeLinecap="round" />

      {/* Pocket flat rock & clam shell */}
      {showRock ? (
        <g transform="translate(15, -36)">
          <ellipse cx="0" cy="0" rx="44" ry="22" fill="#94a3b8" stroke="#475569" strokeWidth="4" />
          <path d="M -22 -18 Q 0 -46 22 -18 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth="4" />
          <text x="0" y="-54" textAnchor="middle" fill="#fef08a" fontSize="26" fontWeight="900">
            TAP-TAP-CRACK!
          </text>
        </g>
      ) : null}
    </g>

    {/* Holding-paws buddy otter */}
    {showBuddy ? (
      <g transform={`translate(22, 132) scale(0.76) translate(0, ${-bob * 0.4})`}>
        <ellipse cx="12" cy="18" rx="125" ry="68" fill="#78350f" stroke="#451a03" strokeWidth="5" />
        <circle cx="-108" cy="-12" r="56" fill="#92400e" stroke="#451a03" strokeWidth="5" />
        <circle cx="-112" cy="-8" r="38" fill="#fef3c7" />
        <circle cx="-126" cy="-16" r="8" fill="#0f172a" />
        <circle cx="-96" cy="-16" r="8" fill="#0f172a" />
        <ellipse cx="-111" cy="0" rx="10" ry="7" fill="#451a03" />
      </g>
    ) : null}
  </g>
);

const LanternfishParade: React.FC<{
  globalTime: number;
  sparklePulse: number;
  rising?: boolean;
}> = ({ globalTime, sparklePulse, rising = false }) => {
  const fishList = [
    { x: 360, y: 420, s: 1.0, phase: 0 },
    { x: 640, y: 560, s: 0.88, phase: 1.2 },
    { x: 520, y: 290, s: 0.82, phase: 2.1 },
    { x: 840, y: 460, s: 0.94, phase: 3.0 },
    { x: 960, y: 650, s: 0.8, phase: 4.2 },
  ];
  const riseOffset = rising ? ((globalTime * 55) % 240) - 120 : 0;

  return (
    <g>
      {fishList.map((f, idx) => {
        const fy = f.y - riseOffset + Math.sin(globalTime * 2.5 + f.phase) * 18;
        const fx = f.x + Math.cos(globalTime * 1.8 + f.phase) * 16;
        return (
          <g key={idx} transform={`translate(${fx}, ${fy}) scale(${f.s})`}>
            <circle cx="0" cy="0" r="88" fill="url(#bioGlow)" opacity={0.45 + 0.45 * sparklePulse} />
            <polygon points="-58,0 -92,-28 -92,28" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
            <ellipse cx="0" cy="0" rx="64" ry="34" fill="#94a3b8" stroke="#e0f2fe" strokeWidth="4" />
            <circle cx="34" cy="-8" r="13" fill="#ffffff" />
            <circle cx="37" cy="-8" r="7" fill="#0f172a" />
            {/* Glowing belly photophores */}
            {[-30, -14, 2, 18, 34].map((px, pi) => (
              <circle
                key={pi}
                cx={px}
                cy={18}
                r={5.5}
                fill="#5eead4"
                opacity={0.6 + 0.4 * Math.sin(globalTime * 6 + pi)}
              />
            ))}
          </g>
        );
      })}
      {/* Glowing jellyfish */}
      {rising ? (
        <g transform={`translate(1060, ${340 - riseOffset * 0.8})`}>
          <circle cx="0" cy="0" r="90" fill="url(#jellyGlow)" opacity={0.55 + 0.35 * sparklePulse} />
          <path d="M -52 10 Q 0 -64 52 10 Z" fill="#f472b6" stroke="#fbcfe8" strokeWidth="4" />
          {[-30, -10, 10, 30].map((tx, ti) => (
            <path
              key={ti}
              d={`M ${tx} 10 Q ${tx + Math.sin(globalTime * 4 + ti) * 14} 55 ${tx} 95`}
              fill="none"
              stroke="#fbcfe8"
              strokeWidth="5"
              strokeLinecap="round"
            />
          ))}
        </g>
      ) : null}
    </g>
  );
};

export const EpisodeE06: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
  const { fps } = useVideoConfig();

  return (
    <SceneShell
      episode={episode}
      script={script}
      timing={timing}
      flags={flags}
      audioFile={`audio/${episode}-mix.wav`}
      renderScene={({ lineIndex, line, sceneTime, globalTime }) => {
        const enter = pop(fps, sceneTime, 0.05);
        const targetWord =
          lineIndex === 0
            ? "SPLASH"
            : lineIndex === 6
              ? "three"
              : lineIndex === 13
                ? "POP"
                : lineIndex === 26
                  ? "TAP-TAP-CRACK"
                  : lineIndex === 29
                    ? "TWINKLE"
                    : "one";
        const tTrigger = at(line, targetWord, 0.15);
        const beat = interpolate(sceneTime, [tTrigger, tTrigger + 0.38], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const bob = Math.sin(globalTime * 2.5) * 11;
        const armWave = Math.sin(globalTime * 4.4) * 14;
        const tailAngle = Math.sin(globalTime * 3.2) * 16;
        const sparklePulse = 0.55 + 0.45 * Math.sin(globalTime * 5.2);
        const heartPulse = 0.5 + 0.5 * Math.sin(globalTime * 6.5);
        const blink = Math.sin(globalTime * 1.45) > 0.94;

        const badge = getBeatBadge(lineIndex);

        const isDeepTwilight = lineIndex >= 27 && lineIndex <= 35;
        const isCoralReef = lineIndex >= 12 && lineIndex <= 19;
        const isOtterSurface = (lineIndex >= 20 && lineIndex <= 26) || lineIndex >= 46;
        const isQuiz = lineIndex >= 36 && lineIndex <= 44;
        const isFinale = lineIndex >= 45;

        const skyTop = isDeepTwilight
          ? "#0f172a"
          : isQuiz
            ? "#1e1b4b"
            : isOtterSurface
              ? "#0ea5e9"
              : "#0284c7";
        const seaMid = isDeepTwilight
          ? "#1e1b4b"
          : isCoralReef
            ? "#0891b2"
            : isQuiz
              ? "#1d4ed8"
              : "#0369a1";
        const seaBot = isDeepTwilight ? "#090d1f" : "#0c4a6e";

        const octopusColor: "sand" | "orange" | "purple" =
          lineIndex === 14
            ? Math.floor(globalTime * 1.8) % 2 === 0
              ? "orange"
              : "purple"
            : lineIndex === 15
              ? sceneTime < 2.2
                ? "sand"
                : "purple"
              : "purple";

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <defs>
              <linearGradient id="oceanBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} />
                <stop offset="48%" stopColor={seaMid} />
                <stop offset="100%" stopColor={seaBot} />
              </linearGradient>
              <linearGradient id="yellowSub" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
              <radialGradient id="glassDome" cx="0.35" cy="0.35" r="0.65">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.92} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.45} />
              </radialGradient>
              <linearGradient id="sproutBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#4d7c0f" />
              </linearGradient>
              <linearGradient id="whaleBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              <linearGradient id="subBeam" x1="1" y1="0.5" x2="0" y2="0.5">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#fef08a" stopOpacity={0} />
              </linearGradient>
              <radialGradient id="bioGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#5eead4" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#5eead4" stopOpacity={0} />
              </radialGradient>
              <radialGradient id="jellyGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#f472b6" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#f472b6" stopOpacity={0} />
              </radialGradient>
              <radialGradient id="heartGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fb7185" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#fb7185" stopOpacity={0} />
              </radialGradient>
            </defs>

            {/* Full-bleed ocean backdrop */}
            <rect width="1920" height="1080" fill="url(#oceanBg)" />

            {/* Sunbeams in sunlit/coral chapters */}
            {!isDeepTwilight ? (
              <g opacity={0.18}>
                <polygon points="240,0 420,0 640,1080 340,1080" fill="#fef9c3" />
                <polygon points="780,0 980,0 1240,1080 920,1080" fill="#fef9c3" />
                <polygon points="1340,0 1520,0 1760,1080 1480,1080" fill="#fef9c3" />
              </g>
            ) : null}

            {/* Gentle surface waves when near ocean top */}
            {isOtterSurface || lineIndex === 0 ? (
              <path
                d="M 0 230 Q 240 190 480 230 T 960 230 T 1440 230 T 1920 230 L 1920 1080 L 0 1080 Z"
                fill="#0284c7"
                opacity={0.42}
              />
            ) : null}

            {/* Sandy ocean floor & colorful coral */}
            <path
              d="M 0 830 Q 480 785 960 825 T 1920 810 L 1920 1080 L 0 1080 Z"
              fill={isDeepTwilight ? "#1e293b" : "#fde68a"}
              opacity={isDeepTwilight ? 0.65 : 0.85}
            />
            {isCoralReef ? (
              <g opacity={0.9}>
                <path d="M 140 820 Q 120 690 170 670 Q 200 720 185 820 Z" fill="#fb7185" />
                <path d="M 210 820 Q 230 640 285 660 Q 290 730 265 820 Z" fill="#f97316" />
                <path d="M 1680 820 Q 1650 660 1715 650 Q 1745 720 1730 820 Z" fill="#a855f7" />
              </g>
            ) : null}

            {/* Floating bubbles across the ocean */}
            {[0, 1, 2, 3, 4, 5, 6].map((b) => {
              const bx = 180 + b * 260 + Math.sin(globalTime * 1.3 + b) * 26;
              const by = 810 - ((globalTime * 68 + b * 130) % 680);
              return (
                <circle
                  key={b}
                  cx={bx}
                  cy={by}
                  r={10 + (b % 3) * 6}
                  fill="#e0f2fe"
                  opacity={0.45}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              );
            })}

            {/* Top-center friendly HUD pill inside safe art zone (y=80..172) */}
            <g transform={`translate(960, 126) scale(${0.92 + 0.08 * enter})`}>
              <rect
                x="-390"
                y="-44"
                width="780"
                height="88"
                rx="44"
                fill="rgba(15, 23, 42, 0.84)"
                stroke="#fde047"
                strokeWidth="4"
              />
              <text x="0" y="-7" textAnchor="middle" fill="#fde047" fontSize="21" fontWeight="800">
                {badge.title}
              </text>
              <text x="0" y="27" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">
                {badge.value}
              </text>
            </g>

            {/* FRAME 1 & CHAPTER 1 (lines 0..5): Hero Blue Whale + Sprouty Submarine + Glowing Lanternfish */}
            {lineIndex <= 5 ? (
              <g>
                <BlueWhaleHero
                  x={560}
                  y={470 + bob * 0.6}
                  scale={0.95 + 0.05 * beat}
                  tailAngle={tailAngle}
                  showSong={lineIndex === 4}
                  heartPulse={heartPulse}
                  sparklePulse={sparklePulse}
                />
                {lineIndex === 0 || lineIndex >= 3 ? (
                  <g transform={`translate(240, ${320 - bob * 0.7}) scale(0.75)`}>
                    <circle cx="0" cy="0" r="85" fill="url(#bioGlow)" opacity={0.6 + 0.4 * sparklePulse} />
                    <ellipse cx="0" cy="0" rx="58" ry="30" fill="#94a3b8" stroke="#e0f2fe" strokeWidth="4" />
                    <circle cx="28" cy="-6" r="11" fill="#ffffff" />
                    <circle cx="31" cy="-6" r="6" fill="#0f172a" />
                    <circle cx="-16" cy="14" r="5" fill="#5eead4" />
                    <circle cx="4" cy="14" r="5" fill="#5eead4" />
                    <circle cx="24" cy="14" r="5" fill="#5eead4" />
                  </g>
                ) : null}
                {/* Countdown 5-item pills on lines 2 & 4 */}
                {lineIndex === 2 || lineIndex === 4 ? (
                  <g transform="translate(960, 265)">
                    {["1 🐳", "2 🐙", "3 🦦", "4 ✨", "5 🧠"].map((label, idx) => (
                      <g key={label} transform={`translate(${(idx - 2) * 165}, 0)`}>
                        <rect x="-68" y="-30" width="136" height="60" rx="30" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
                        <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="25" fontWeight="900">
                          {label}
                        </text>
                      </g>
                    ))}
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* SUPERPOWER #1: BLUE WHALE (lines 6..11) */}
            {lineIndex >= 6 && lineIndex <= 11 ? (
              <g>
                <BlueWhaleHero
                  x={580}
                  y={480 + bob * 0.5}
                  scale={1.02}
                  tailAngle={tailAngle}
                  showTongue={lineIndex === 8}
                  showHeart={lineIndex === 9 || lineIndex === 10}
                  showSong={lineIndex === 11}
                  heartPulse={heartPulse}
                  sparklePulse={sparklePulse}
                />
                {/* 3 School Buses comparison on line 6 */}
                {lineIndex === 6 ? (
                  <g transform="translate(640, 720)">
                    {[0, 1, 2].map((bus) => (
                      <g key={bus} transform={`translate(${(bus - 1) * 210}, 0)`}>
                        <rect x="-85" y="-30" width="170" height="58" rx="14" fill="#facc15" stroke="#854d0e" strokeWidth="4" />
                        <rect x="-65" y="-18" width="32" height="20" rx="4" fill="#bae6fd" />
                        <rect x="-22" y="-18" width="32" height="20" rx="4" fill="#bae6fd" />
                        <rect x="21" y="-18" width="32" height="20" rx="4" fill="#bae6fd" />
                        <circle cx="-48" cy="30" r="14" fill="#1e293b" />
                        <circle cx="48" cy="30" r="14" fill="#1e293b" />
                      </g>
                    ))}
                  </g>
                ) : null}
                {/* Cute Elephant Tongue Weight Badge on line 8 */}
                {lineIndex === 8 ? (
                  <g transform="translate(960, 290)">
                    <rect x="-195" y="-42" width="390" height="84" rx="42" fill="#be123c" stroke="#fda4af" strokeWidth="4" />
                    <text x="0" y="12" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900">
                      👅 TONGUE = 🐘 ELEPHANT!
                    </text>
                  </g>
                ) : null}
                {/* Tiny Krill shrimp on line 10 */}
                {lineIndex === 10 ? (
                  <g transform="translate(960, 340)">
                    {[0, 1, 2, 3].map((k) => (
                      <ellipse
                        key={k}
                        cx={(k - 1.5) * 65}
                        cy={Math.sin(globalTime * 4 + k) * 18}
                        rx="22"
                        ry="10"
                        fill="#fda4af"
                        stroke="#e11d48"
                        strokeWidth="3"
                      />
                    ))}
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* SUPERPOWER #2: CLEVER OCTOPUS (lines 12..19) */}
            {lineIndex >= 12 && lineIndex <= 19 ? (
              <OctopusHero
                x={580}
                y={470 + bob * 0.5}
                scale={1.06}
                wiggle={globalTime * 3.5}
                colorMode={octopusColor}
                showThreeHearts={lineIndex === 17 || lineIndex === 18}
                heartPulse={heartPulse}
              />
            ) : null}

            {/* SUPERPOWER #3: SEA OTTER (lines 20..26) */}
            {lineIndex >= 20 && lineIndex <= 26 ? (
              <g>
                <SeaOtterHero
                  x={560}
                  y={475}
                  scale={1.08}
                  bob={bob}
                  showKelp={lineIndex >= 23}
                  showRock={lineIndex === 25 || lineIndex === 26}
                  showBuddy={lineIndex === 24}
                />
                {lineIndex === 22 ? (
                  <g transform="translate(960, 285)">
                    <rect x="-240" y="-42" width="480" height="84" rx="42" fill="#0f172a" stroke="#fde047" strokeWidth="4" />
                    <text x="0" y="12" textAnchor="middle" fill="#fef08a" fontSize="29" fontWeight="900">
                      🫧 1,000,000 HAIRS / SQ INCH!
                    </text>
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* SUPERPOWER #4: TWILIGHT ZONE & LANTERNFISH PARADE (lines 27..35) */}
            {lineIndex >= 27 && lineIndex <= 35 ? (
              <LanternfishParade globalTime={globalTime} sparklePulse={sparklePulse} rising={lineIndex >= 31} />
            ) : null}

            {/* SUPERPOWER #5: EXPLORER QUIZ (lines 36..44) */}
            {isQuiz ? (
              <g>
                {/* Show relevant creature for each quiz beat */}
                {lineIndex === 38 ? (
                  <BlueWhaleHero
                    x={560}
                    y={510 + bob * 0.5}
                    scale={0.86}
                    tailAngle={tailAngle}
                    showTongue
                    heartPulse={heartPulse}
                    sparklePulse={sparklePulse}
                  />
                ) : lineIndex === 41 ? (
                  <OctopusHero
                    x={560}
                    y={500 + bob * 0.5}
                    scale={0.95}
                    wiggle={globalTime * 4}
                    colorMode="purple"
                    showThreeHearts
                    heartPulse={heartPulse}
                  />
                ) : lineIndex === 43 ? (
                  <SeaOtterHero x={560} y={505} scale={0.98} bob={bob} showKelp showRock />
                ) : lineIndex === 44 ? (
                  <LanternfishParade globalTime={globalTime} sparklePulse={sparklePulse} rising />
                ) : null}

                {/* 1-2-3 Countdown Stars */}
                {[37, 39, 40, 42].includes(lineIndex) ? (
                  <g transform="translate(960, 295)">
                    {[1, 2, 3].map((num, idx) => {
                      const s = clamp01(sparklePulse + idx * 0.15);
                      return (
                        <g key={num} transform={`translate(${(idx - 1) * 148}, 0) scale(${0.88 + 0.15 * s})`}>
                          <circle r="48" fill="#fde047" stroke="#f59e0b" strokeWidth="5" />
                          <text y="15" textAnchor="middle" fill="#1e1b4b" fontSize="42" fontWeight="900">
                            {num}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                ) : null}

                {/* Quiz 2 Heart Choice Cards on line 40 */}
                {lineIndex === 40 ? (
                  <g transform="translate(600, 560)">
                    {["1 ❤️", "2 ❤️❤️", "3 ❤️❤️❤️"].map((choice, idx) => (
                      <g key={choice} transform={`translate(${(idx - 1) * 215}, 0)`}>
                        <rect x="-92" y="-44" width="184" height="88" rx="26" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
                        <text x="0" y="12" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900">
                          {choice}
                        </text>
                      </g>
                    ))}
                  </g>
                ) : null}

                {/* Answer Celebration Pill */}
                {[38, 41, 43].includes(lineIndex) ? (
                  <g transform={`translate(960, 285) scale(${0.92 + 0.08 * enter})`}>
                    <rect x="-255" y="-44" width="510" height="88" rx="44" fill="#22c55e" stroke="#fef08a" strokeWidth="5" />
                    <text x="0" y="12" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="900">
                      {lineIndex === 38
                        ? "🐳 BLUE WHALE!"
                        : lineIndex === 41
                          ? "🐙 3 HEARTS & 8 ARMS!"
                          : "🦦 SEA OTTER!"}
                    </text>
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* CHAPTER 5 FINALE & NEXT EPISODE PREVIEW (lines 45..49) */}
            {isFinale ? (
              <g>
                {lineIndex === 45 ? (
                  <g transform="translate(620, 480)">
                    <rect x="-260" y="-56" width="520" height="112" rx="56" fill="#0f172a" stroke="#fde047" strokeWidth="6" />
                    <rect x="-240" y="-36" width="480" height="72" rx="36" fill="#22c55e" />
                    <text x="0" y="12" textAnchor="middle" fill="#ffffff" fontSize="36" fontWeight="900">
                      ✨ SPARKLE METER: 100%!
                    </text>
                  </g>
                ) : null}

                {lineIndex >= 46 && lineIndex <= 48 ? (
                  <g>
                    <BlueWhaleHero
                      x={460}
                      y={430 + bob * 0.4}
                      scale={0.62}
                      tailAngle={tailAngle}
                      heartPulse={heartPulse}
                      sparklePulse={sparklePulse}
                    />
                    <OctopusHero
                      x={820}
                      y={590 - bob * 0.4}
                      scale={0.65}
                      wiggle={globalTime * 3.5}
                      colorMode="purple"
                      heartPulse={heartPulse}
                    />
                    <SeaOtterHero x={420} y={650} scale={0.68} bob={bob} showKelp />
                  </g>
                ) : null}

                {/* Kitchen Science Lab next-episode preview on line 49 */}
                {lineIndex === 49 ? (
                  <g transform="translate(600, 500)">
                    <rect x="-210" y="-150" width="420" height="300" rx="36" fill="#fffbeb" stroke="#f59e0b" strokeWidth="6" />
                    {/* Fizzy Rainbow Beaker */}
                    <polygon points="-55,95 55,95 34,-25 -34,-25" fill="#bae6fd" stroke="#0284c7" strokeWidth="5" />
                    <path d="M -30 -25 Q 0 -105 30 -25" fill="#f472b6" opacity={0.85} />
                    <circle cx="-20" cy="-95" r="16" fill="#fde047" opacity={sparklePulse} />
                    <circle cx="24" cy="-110" r="12" fill="#4ade80" opacity={sparklePulse} />
                    <text x="0" y="135" textAnchor="middle" fill="#92400e" fontSize="26" fontWeight="900">
                      🧪 KITCHEN SCIENCE LAB!
                    </text>
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* Right Hero: Sprouty in Bubble-Powered Yellow Submarine (inside y=240..790) */}
            <SproutySubmarine
              x={1410}
              y={530 - bob}
              scale={0.94 + 0.05 * enter}
              waveAngle={armWave}
              sparklePulse={sparklePulse}
              blink={blink}
              headlightsOn={isDeepTwilight}
              inSub={lineIndex !== 49}
              chefHat={lineIndex === 49}
            />
          </svg>
        );
      }}
    />
  );
};

const def: EpisodeDef = {
  id: "e06",
  component: EpisodeE06,
  flags: { progress: true, chapters: true },
};

export default def;

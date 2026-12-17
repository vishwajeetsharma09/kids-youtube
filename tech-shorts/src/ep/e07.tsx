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
      title: "🧪 KITCHEN SCIENCE LAB · 5 AMAZING TRICKS",
      value: "RAINBOW FOAM VOLCANO ERUPTION!",
    };
  }
  if (lineIndex <= 3) {
    return {
      title: "🥽 SPROUTY'S SUNNY KITCHEN LAB",
      value: "EVERYDAY INGREDIENTS = SCIENCE SUPERHEROES!",
    };
  }
  if (lineIndex <= 7) {
    if (lineIndex <= 5) {
      return {
        title: "🌋 TRICK #1 · RAINBOW FOAM VOLCANO",
        value: lineIndex === 5 ? "FIZZ, POP, RUMBLE! FOUNTAIN ERUPTS!" : "WARM VINEGAR + BAKING SODA!",
      };
    }
    return {
      title: "🫧 CHAPTER 2 · MICROSCOPIC ZOOM",
      value: "VINEGAR + BAKING SODA = CO2 GAS BUBBLES!",
    };
  }
  if (lineIndex <= 11) {
    return {
      title: "🍇 TRICK #2 · DANCING RAISIN ASTRONAUTS",
      value:
        lineIndex === 9
          ? "HEAVY RAISINS SINK TO THE BOTTOM!"
          : lineIndex === 10
            ? "FIZZY BUBBLE LIFE-JACKETS LIFT THEM UP!"
            : "UP & DOWN LIKE TINY SPACEWALKERS!",
    };
  }
  if (lineIndex <= 19) {
    if (lineIndex <= 14) {
      return {
        title: "🥛 TRICK #3 · MAGIC MILK FIREWORKS",
        value: lineIndex === 14 ? "3 · 2 · 1 — DISH SOAP TOUCH!" : "RED, YELLOW & BLUE COLOR ISLANDS!",
      };
    }
    if (lineIndex <= 18) {
      return {
        title: "💥 SURFACE TENSION SECRET",
        value: "SOAP CHASES FAT DROPLETS LIKE BUMPER CARS!",
      };
    }
    return {
      title: "🌈 NEXT MYSTERY · CHAPTER 3",
      value: "HOW DOES WATER CLIMB UPHILL?",
    };
  }
  if (lineIndex <= 26) {
    if (lineIndex <= 22) {
      return {
        title: "🌉 TRICK #4 · WALKING WATER RAINBOW",
        value: "6 CUPS + PAPER TOWEL BRIDGES!",
      };
    }
    if (lineIndex <= 24) {
      return {
        title: "🌱 CAPILLARY ACTION POWER",
        value: "TINY PAPER FIBERS ACT LIKE STRAWS!",
      };
    }
    return {
      title: "🎨 RAINBOW MIXING COMPLETE!",
      value: "RED · ORANGE · YELLOW · GREEN · BLUE · PURPLE!",
    };
  }
  if (lineIndex <= 35) {
    if (lineIndex <= 31) {
      return {
        title: "🎈 TRICK #5 · SELF-INFLATING BALLOON",
        value: lineIndex >= 30 ? "SHAKA-SPLASH! BALLOON GROWS BY ITSELF!" : "VINEGAR + BAKING SODA IN A BOTTLE!",
      };
    }
    if (lineIndex <= 33) {
      return {
        title: "💨 INVISIBLE CO2 GAS POWER",
        value: "RUSHING GAS INFLATES THE BALLOON!",
      };
    }
    return {
      title: "🏆 ALL 5 SCIENCE SECRETS UNLOCKED!",
      value: "GET READY FOR SPROUTY'S EXPLORER QUIZ!",
    };
  }
  if (lineIndex <= 44) {
    if (lineIndex <= 38) {
      return {
        title: "🌟 EXPLORER QUIZ · QUESTION 1",
        value: lineIndex === 38 ? "YES! FIZZY GAS BUBBLES!" : "WHAT LIFTED THE WRINKLY RAISINS?",
      };
    }
    if (lineIndex <= 41) {
      return {
        title: "🌟 EXPLORER QUIZ · QUESTION 2",
        value: lineIndex === 41 ? "YES! SURFACE TENSION & MILK FAT!" : "WHAT DID DISH SOAP CHASE IN MILK?",
      };
    }
    return {
      title: "🌟 EXPLORER QUIZ · QUESTION 3",
      value: lineIndex === 44 ? "YES! CAPILLARY ACTION!" : "WHAT CARRIED WATER UPHILL?",
    };
  }
  if (lineIndex <= 48) {
    return {
      title: "✨ WONDER TAKEAWAY · KITCHEN SCIENTIST",
      value: "TINY MOLECULES TEAM UP EVERY SINGLE DAY!",
    };
  }
  return {
    title: "🚀 NEXT EPISODE PREVIEW",
    value: "CARDBOARD ROCKET SPACE ADVENTURE!",
  };
}

const KitchenLabBackdrop: React.FC<{
  cloudDrift: number;
  sparklePulse: number;
  isQuiz: boolean;
  isFinale: boolean;
}> = ({ cloudDrift, sparklePulse, isQuiz, isFinale }) => {
  const wallTop = isQuiz ? "#312e81" : isFinale ? "#1e1b4b" : "#fef3c7";
  const wallBot = isQuiz ? "#4c1d95" : isFinale ? "#0f172a" : "#fde68a";

  return (
    <g>
      <defs>
        <linearGradient id="e07WallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallTop} />
          <stop offset="100%" stopColor={wallBot} />
        </linearGradient>
        <linearGradient id="e07WindowSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        <linearGradient id="e07CounterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="30%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <radialGradient id="e07LabGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.75} />
          <stop offset="100%" stopColor="#fef08a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="e07SproutBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bef264" />
          <stop offset="100%" stopColor="#4d7c0f" />
        </linearGradient>
      </defs>

      {/* Full-bleed kitchen lab wall */}
      <rect width="1920" height="1080" fill="url(#e07WallGrad)" />

      {/* Sunny kitchen window (left-center background) */}
      <g transform="translate(150, 115)">
        <rect x="0" y="0" width="380" height="310" rx="28" fill="url(#e07WindowSky)" stroke="#ffffff" strokeWidth="12" />
        <circle cx="300" cy="70" r="38" fill="#fde047" />
        <g transform={`translate(${((cloudDrift * 0.4) % 320) - 20}, 95)`} opacity={0.9}>
          <ellipse cx="0" cy="0" rx="52" ry="22" fill="#ffffff" />
          <circle cx="-20" cy="-12" r="22" fill="#ffffff" />
          <circle cx="15" cy="-14" r="25" fill="#ffffff" />
        </g>
        {/* Window panes */}
        <line x1="190" y1="0" x2="190" y2="310" stroke="#ffffff" strokeWidth="8" />
        <line x1="0" y1="155" x2="380" y2="155" stroke="#ffffff" strokeWidth="8" />
      </g>

      {/* Kitchen shelf with colorful science jars (top-right background) */}
      <g transform="translate(1420, 210)">
        <rect x="0" y="135" width="390" height="22" rx="10" fill="#b45309" />
        {/* Jar 1 */}
        <rect x="35" y="45" width="66" height="90" rx="14" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" />
        <rect x="42" y="75" width="52" height="53" rx="8" fill="#f472b6" />
        <rect x="45" y="30" width="46" height="16" rx="6" fill="#92400e" />
        {/* Jar 2 */}
        <rect x="145" y="25" width="76" height="110" rx="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="4" />
        <rect x="153" y="65" width="60" height="62" rx="8" fill="#facc15" />
        <rect x="158" y="10" width="50" height="16" rx="6" fill="#92400e" />
        {/* Jar 3 */}
        <rect x="265" y="55" width="68" height="80" rx="14" fill="#fae8ff" stroke="#a855f7" strokeWidth="4" />
        <rect x="273" y="80" width="52" height="48" rx="8" fill="#38bdf8" />
        <rect x="276" y="40" width="46" height="16" rx="6" fill="#92400e" />
      </g>

      {/* Subtle polka-dot or star sparkles in quiz/finale */}
      {(isQuiz || isFinale) &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx={180 + i * 310}
            cy={160 + (i % 2) * 110}
            r={8 + (i % 3) * 4}
            fill="#fde047"
            opacity={0.35 + 0.55 * sparklePulse}
          />
        ))}

      {/* Backsplash tile strip */}
      <rect x="0" y="600" width="1920" height="125" fill={isQuiz ? "#3b0764" : "#fffbeb"} opacity={0.55} />
      {Array.from({ length: 16 }).map((_, i) => (
        <line
          key={i}
          x1={i * 128}
          y1="600"
          x2={i * 128}
          y2="725"
          stroke="#ffffff"
          strokeWidth="3"
          opacity={0.45}
        />
      ))}

      {/* Wooden lab counter spanning full width (top surface inside y=715..840) */}
      <rect x="0" y="715" width="1920" height="365" fill="url(#e07CounterGrad)" />
      <rect x="0" y="715" width="1920" height="18" fill="#fbbf24" opacity={0.7} />
    </g>
  );
};

const SproutyScientist: React.FC<{
  x: number;
  y: number;
  scale: number;
  waveAngle: number;
  blink: boolean;
  sparklePulse: number;
  rocketHelmet?: boolean;
}> = ({ x, y, scale, waveAngle, blink, sparklePulse, rocketHelmet = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Warm glow behind Sprouty */}
    <circle cx="0" cy="-10" r="175" fill="url(#e07LabGlow)" opacity={0.45 + 0.2 * sparklePulse} />

    {/* Sprout leaves on head */}
    <path d="M 0 -130 Q -55 -205 -95 -165 Q -55 -105 0 -120 Z" fill="#84cc16" stroke="#3f6212" strokeWidth="4" />
    <path d="M 0 -130 Q 60 -210 100 -160 Q 55 -100 0 -120 Z" fill="#a3e635" stroke="#3f6212" strokeWidth="4" />

    {/* Round cute lime body */}
    <circle cx="0" cy="-10" r="115" fill="url(#e07SproutBody)" stroke="#365314" strokeWidth="5" />

    {/* Tiny white lab coat */}
    <path
      d="M -98 20 Q -110 105 -75 118 L 75 118 Q 110 105 98 20 L 42 5 L 0 42 L -42 5 Z"
      fill="#ffffff"
      stroke="#cbd5e1"
      strokeWidth="4"
    />
    {/* Lab coat lapels & pocket */}
    <polygon points="-42,5 0,42 -24,62" fill="#e2e8f0" />
    <polygon points="42,5 0,42 24,62" fill="#e2e8f0" />
    <rect x="-62" y="54" width="38" height="34" rx="8" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3" />

    {/* Waving arm */}
    <g transform={`translate(-105, 32) rotate(${waveAngle})`}>
      <rect x="-68" y="-14" width="74" height="28" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="-72" cy="0" r="15" fill="#a3e635" stroke="#365314" strokeWidth="4" />
    </g>
    <g transform={`translate(105, 36) rotate(${-waveAngle * 0.5})`}>
      <rect x="-6" y="-14" width="68" height="28" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="66" cy="0" r="15" fill="#a3e635" stroke="#365314" strokeWidth="4" />
    </g>

    {/* Oversized blue scientist goggles */}
    <rect x="-92" y="-82" width="184" height="34" rx="14" fill="#1d4ed8" />
    <circle cx="-42" cy="-65" r="28" fill="#bae6fd" stroke="#2563eb" strokeWidth="6" />
    <circle cx="42" cy="-65" r="28" fill="#bae6fd" stroke="#2563eb" strokeWidth="6" />
    <circle cx="-50" cy="-73" r="7" fill="#ffffff" opacity={0.8} />
    <circle cx="34" cy="-73" r="7" fill="#ffffff" opacity={0.8} />

    {/* Sparkling eyes */}
    {blink ? (
      <g>
        <path d="M -54 -14 Q -36 -26 -18 -14" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
        <path d="M 18 -14 Q 36 -26 54 -14" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <circle cx="-36" cy="-14" r="21" fill="#ffffff" />
        <circle cx="36" cy="-14" r="21" fill="#ffffff" />
        <circle cx="-33" cy="-14" r="11" fill="#0f172a" />
        <circle cx="39" cy="-14" r="11" fill="#0f172a" />
        <circle cx="-29" cy="-19" r="4" fill="#ffffff" />
        <circle cx="43" cy="-19" r="4" fill="#ffffff" />
      </g>
    )}

    {/* Rosy cheeks & happy smile */}
    <ellipse cx="-64" cy="14" rx="15" ry="9" fill="#fb7185" opacity={0.55} />
    <ellipse cx="64" cy="14" rx="15" ry="9" fill="#fb7185" opacity={0.55} />
    <path d="M -30 22 Q 0 54 30 22" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />

    {/* Golden science star badge */}
    <polygon
      points="46,56 54,72 72,74 58,86 62,102 46,93 30,102 34,86 20,74 38,72"
      fill="#fde047"
      stroke="#b45309"
      strokeWidth="3"
    />

    {/* Little legs */}
    <rect x="-42" y="114" width="24" height="48" rx="12" fill="#65a30d" stroke="#365314" strokeWidth="4" />
    <rect x="18" y="114" width="24" height="48" rx="12" fill="#65a30d" stroke="#365314" strokeWidth="4" />

    {/* Optional space helmet glass bubble for Finale preview */}
    {rocketHelmet ? (
      <circle cx="0" cy="-18" r="142" fill="#bae6fd" fillOpacity={0.22} stroke="#e0f2fe" strokeWidth="6" />
    ) : null}
  </g>
);

const RainbowVolcanoHero: React.FC<{
  x: number;
  y: number;
  eruptProgress: number;
  bob: number;
  sparklePulse: number;
  showCO2Zoom: boolean;
}> = ({ x, y, eruptProgress, bob, sparklePulse, showCO2Zoom }) => {
  const foamRise = interpolate(eruptProgress, [0, 1], [0.45, 1.08]);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Tray under volcano */}
      <ellipse cx="0" cy="185" rx="260" ry="38" fill="#cbd5e1" stroke="#64748b" strokeWidth="5" />
      <ellipse cx="0" cy="180" rx="235" ry="26" fill="#f472b6" opacity={0.45} />

      {/* Giant bubbling rainbow foam eruption */}
      <g transform={`translate(0, -140) scale(${foamRise})`}>
        {/* Rainbow foam plumes */}
        <circle cx="-95" cy={-35 + bob * 0.6} r="58" fill="#f43f5e" />
        <circle cx="-40" cy={-95 - bob * 0.5} r="66" fill="#fb923c" />
        <circle cx="28" cy={-105 + bob * 0.4} r="68" fill="#facc15" />
        <circle cx="92" cy={-45 - bob * 0.6} r="56" fill="#4ade80" />
        <circle cx="0" cy={-155 + bob * 0.8} r="54" fill="#38bdf8" />
        <circle cx="-65" cy={30} r="48" fill="#a855f7" />
        <circle cx="70" cy={28} r="48" fill="#ec4899" />
        {/* Foam highlight bubbles */}
        <circle cx="-48" cy="-115" r="18" fill="#ffffff" opacity={0.7} />
        <circle cx="38" cy="-120" r="15" fill="#ffffff" opacity={0.7} />
        <circle cx="0" cy="-175" r="14" fill="#ffffff" opacity={0.8} />
        {/* Flying foam droplets */}
        <circle cx="-165" cy={-90 + bob} r="18" fill="#fb923c" opacity={sparklePulse} />
        <circle cx="170" cy={-110 - bob} r="20" fill="#38bdf8" opacity={sparklePulse} />
        <circle cx="120" cy={-195 + bob} r="14" fill="#facc15" opacity={sparklePulse} />
        <circle cx="-125" cy={-185 - bob} r="15" fill="#f43f5e" opacity={sparklePulse} />
      </g>

      {/* Tall clear lab bottle / volcano cone */}
      <polygon
        points="-120,175 -42,-130 42,-130 120,175"
        fill="#e0f2fe"
        fillOpacity={0.78}
        stroke="#0284c7"
        strokeWidth="6"
      />
      {/* Rainbow liquid layers inside bottle */}
      <polygon points="-102,165 -68,40 68,40 102,165" fill="#a855f7" opacity={0.75} />
      <polygon points="-85,105 -58,-15 58,-15 85,105" fill="#38bdf8" opacity={0.75} />
      <polygon points="-62,25 -44,-95 44,-95 62,25" fill="#fb7185" opacity={0.75} />

      {/* Cute friendly face on bottle */}
      <circle cx="-26" cy="55" r="10" fill="#0f172a" />
      <circle cx="26" cy="55" r="10" fill="#0f172a" />
      <path d="M -18 78 Q 0 96 18 78" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />

      {/* CO2 Microscopic Zoom Bubble on lines 6..7 */}
      {showCO2Zoom ? (
        <g transform="translate(275, -80)">
          <circle cx="0" cy="0" r="118" fill="#0f172a" stroke="#fde047" strokeWidth="6" />
          <circle cx="-42" cy="-25" r="28" fill="#38bdf8" />
          <text x="-42" y="-17" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900">
            CO2
          </text>
          <circle cx="38" cy="18" r="32" fill="#4ade80" />
          <text x="38" y="26" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">
            CO2
          </text>
          <circle cx="15" cy="-58" r="22" fill="#f472b6" />
          <text x="0" y="92" textAnchor="middle" fill="#fde047" fontSize="20" fontWeight="900">
            GAS BUBBLES!
          </text>
        </g>
      ) : null}
    </g>
  );
};

const DancingRaisinsHero: React.FC<{
  x: number;
  y: number;
  lineIndex: number;
  globalTime: number;
}> = ({ x, y, lineIndex, globalTime }) => {
  const isSinking = lineIndex === 9;
  const isFloating = lineIndex === 10;
  const isDancing = lineIndex >= 11;

  const raisins = [-85, -38, 0, 44, 88];

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Tall sparkling water glass */}
      <polygon
        points="-145,-190 145,-190 120,185 -120,185"
        fill="#e0f2fe"
        fillOpacity={0.55}
        stroke="#0284c7"
        strokeWidth="6"
      />
      {/* Sparkling fizzy water inside */}
      <polygon points="-132,-130 132,-130 112,175 -112,175" fill="#38bdf8" fillOpacity={0.45} />

      {/* Rising fizzy bubbles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const bx = -95 + (i * 19) % 190;
        const by = 160 - ((globalTime * 80 + i * 38) % 280);
        return <circle key={i} cx={bx} cy={by} r={5 + (i % 3) * 3} fill="#ffffff" opacity={0.75} />;
      })}

      {/* 5 Wrinkly Raisin Astronauts */}
      {raisins.map((rx, idx) => {
        let ry = 135;
        if (isSinking) {
          ry = 135 - (idx % 2) * 14;
        } else if (isFloating) {
          ry = -45 + Math.sin(globalTime * 2.5 + idx) * 24;
        } else if (isDancing) {
          ry = 20 + Math.sin(globalTime * 3.8 + idx * 1.4) * 105;
        } else {
          ry = -200 + (idx % 2) * 15;
        }

        return (
          <g key={idx} transform={`translate(${rx}, ${ry})`}>
            {/* Bubble life-jackets around raisin */}
            {(isFloating || isDancing) && (
              <g opacity={0.9}>
                <circle cx="-22" cy="-6" r="10" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
                <circle cx="22" cy="-4" r="11" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
                <circle cx="0" cy="20" r="9" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
              </g>
            )}
            {/* Wrinkly raisin body */}
            <ellipse cx="0" cy="0" rx="24" ry="18" fill="#78350f" stroke="#451a03" strokeWidth="3" />
            {/* Astronaut helmet rim */}
            <circle cx="0" cy="-2" r="27" fill="none" stroke="#bae6fd" strokeWidth="3" opacity={0.75} />
            {/* Cute eyes */}
            <circle cx="-7" cy="-3" r="3.5" fill="#ffffff" />
            <circle cx="7" cy="-3" r="3.5" fill="#ffffff" />
            <path d="M -6 5 Q 0 11 6 5" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

const MagicMilkHero: React.FC<{
  x: number;
  y: number;
  lineIndex: number;
  sceneTime: number;
  globalTime: number;
}> = ({ x, y, lineIndex, sceneTime, globalTime }) => {
  const isSwirl = lineIndex >= 15;
  const touchDip = lineIndex === 14 ? clamp01(sceneTime / 1.5) : 0;
  const burstScale = isSwirl ? 1 + 0.12 * Math.sin(globalTime * 4) : 1;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Wide shallow white milk dish */}
      <ellipse cx="0" cy="60" rx="295" ry="135" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="6" />
      <ellipse cx="0" cy="48" rx="268" ry="114" fill="#ffffff" />

      {/* Color drops or swirling Magic Milk Fireworks */}
      {!isSwirl ? (
        <g>
          <circle cx="-85" cy="45" r="28" fill="#ef4444" />
          <circle cx="10" cy="22" r="26" fill="#facc15" />
          <circle cx="92" cy="58" r="28" fill="#3b82f6" />
          <circle cx="-18" cy="86" r="22" fill="#22c55e" />
        </g>
      ) : (
        <g transform={`translate(0, 48) scale(${burstScale})`}>
          {[0, 1, 2, 3, 4, 5].map((arm) => {
            const angle = arm * 60 + globalTime * 28;
            const colors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#a855f7"];
            return (
              <g key={arm} transform={`rotate(${angle})`}>
                <path
                  d="M 10 0 Q 95 -45 195 -12 Q 145 38 15 18 Z"
                  fill={colors[arm]}
                  opacity={0.88}
                />
                <circle cx="185" cy="-8" r="18" fill={colors[(arm + 1) % 6]} />
              </g>
            );
          })}
          <circle cx="0" cy="0" r="28" fill="#4ade80" stroke="#ffffff" strokeWidth="5" />
        </g>
      )}

      {/* Cotton swab with green dish soap on line 14 */}
      {lineIndex === 14 ? (
        <g transform={`translate(0, ${-125 + touchDip * 165}) rotate(-18)`}>
          <rect x="-8" y="-120" width="16" height="145" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
          <ellipse cx="0" cy="28" rx="18" ry="24" fill="#4ade80" stroke="#16a34a" strokeWidth="3" />
        </g>
      ) : null}

      {/* Surface Tension Bumper Cars label on lines 16..18 */}
      {lineIndex >= 16 && lineIndex <= 18 ? (
        <g transform="translate(0, -155)">
          <rect x="-200" y="-36" width="400" height="72" rx="36" fill="#0f172a" stroke="#fde047" strokeWidth="5" />
          <text x="0" y="10" textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="900">
            ⚡ SURFACE TENSION BROKEN!
          </text>
        </g>
      ) : null}
    </g>
  );
};

const WalkingWaterHero: React.FC<{
  x: number;
  y: number;
  lineIndex: number;
  sparklePulse: number;
}> = ({ x, y, lineIndex, sparklePulse }) => {
  const isMixed = lineIndex >= 25;
  const isClimbing = lineIndex >= 22;

  const cupColors = [
    "#ef4444", // Red
    isMixed ? "#f97316" : "transparent", // Orange
    "#facc15", // Yellow
    isMixed ? "#22c55e" : "transparent", // Green
    "#3b82f6", // Blue
    isMixed ? "#a855f7" : "transparent", // Purple
  ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* 5 Paper Towel Bridges connecting 6 cups */}
      {[0, 1, 2, 3, 4].map((b) => {
        const bx = -275 + b * 110;
        const bridgeColor = isClimbing ? cupColors[b] : "#f8fafc";
        return (
          <path
            key={b}
            d={`M ${bx} 35 Q ${bx + 55} -110 ${bx + 110} 35`}
            fill="none"
            stroke={bridgeColor === "transparent" ? "#f1f5f9" : bridgeColor}
            strokeWidth="20"
            strokeLinecap="round"
            opacity={0.85}
          />
        );
      })}

      {/* 6 Clear Cups */}
      {cupColors.map((col, idx) => {
        const cx = -275 + idx * 110;
        return (
          <g key={idx} transform={`translate(${cx}, 65)`}>
            <polygon points="-38,-55 38,-55 30,85 -30,85" fill="#e0f2fe" fillOpacity={0.55} stroke="#0284c7" strokeWidth="4" />
            {col !== "transparent" ? (
              <polygon points="-33,-10 33,-10 27,80 -27,80" fill={col} opacity={0.88} />
            ) : null}
          </g>
        );
      })}

      {/* Capillary Action Fiber Zoom on lines 23..24 */}
      {lineIndex === 23 || lineIndex === 24 ? (
        <g transform="translate(0, -145)">
          <rect x="-215" y="-44" width="430" height="88" rx="44" fill="#0f172a" stroke="#4ade80" strokeWidth="5" />
          <text x="0" y="10" textAnchor="middle" fill="#4ade80" fontSize="26" fontWeight="900">
            🌱 CAPILLARY ACTION STRAWS!
          </text>
        </g>
      ) : null}

      {isMixed ? (
        <circle cx="0" cy="-120" r="14" fill="#fde047" opacity={sparklePulse} />
      ) : null}
    </g>
  );
};

const InflatingBalloonHero: React.FC<{
  x: number;
  y: number;
  lineIndex: number;
  globalTime: number;
  sparklePulse: number;
}> = ({ x, y, lineIndex, globalTime, sparklePulse }) => {
  const isInflated = lineIndex >= 31;
  const isFizzing = lineIndex >= 30;
  const balloonScale = isInflated ? 1 + 0.06 * Math.sin(globalTime * 4) : 0.36;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Clear plastic bottle */}
      <path
        d="M -68 175 L -68 35 Q -68 -10 -28 -25 L -28 -65 L 28 -65 L 28 -25 Q 68 -10 68 35 L 68 175 Z"
        fill="#e0f2fe"
        fillOpacity={0.7}
        stroke="#0284c7"
        strokeWidth="6"
      />
      {/* Vinegar & white fizz inside bottle */}
      <rect x="-60" y="95" width="120" height="74" rx="14" fill="#bae6fd" />
      {isFizzing ? (
        <g>
          <circle cx="-28" cy="92" r="14" fill="#ffffff" opacity={0.9} />
          <circle cx="8" cy="84" r="18" fill="#ffffff" opacity={0.9} />
          <circle cx="34" cy="95" r="12" fill="#ffffff" opacity={0.9} />
          <circle cx="0" cy="40" r="10" fill="#ffffff" opacity={sparklePulse} />
          <circle cx="-18" cy="10" r="8" fill="#ffffff" opacity={sparklePulse} />
        </g>
      ) : null}

      {/* Self-inflating yellow balloon on top */}
      <g transform={`translate(0, -68) scale(${balloonScale})`}>
        {isInflated ? (
          <g>
            <ellipse cx="0" cy="-125" rx="115" ry="135" fill="#facc15" stroke="#ca8a04" strokeWidth="6" />
            <ellipse cx="-42" cy="-175" rx="22" ry="38" fill="#fef08a" opacity={0.7} transform="rotate(-20 -42 -175)" />
            <text x="0" y="-115" textAnchor="middle" fill="#78350f" fontSize="34" fontWeight="900">
              CO2!
            </text>
          </g>
        ) : (
          <path
            d="M -28 0 Q -65 -55 -20 -85 Q 35 -95 45 -35 Q 30 0 28 0 Z"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="8"
          />
        )}
      </g>
    </g>
  );
};

const ExplorerQuizHero: React.FC<{
  lineIndex: number;
  line: EpisodeProps["timing"]["lines"][number] | undefined;
  sceneTime: number;
  sparklePulse: number;
}> = ({ lineIndex, line, sceneTime, sparklePulse }) => {
  const tOne = at(line, "one", 1.2);
  const tTwo = at(line, "two", 2.0);
  const tThree = at(line, "three", 2.8);

  const qNum = lineIndex <= 38 ? 1 : lineIndex <= 41 ? 2 : 3;
  const isReveal = lineIndex === 38 || lineIndex === 41 || lineIndex === 44;

  const choices =
    qNum === 1
      ? ["🧲 Tiny Magnets", "🪽 Invisible Wings", "🫧 Fizzy Gas Bubbles"]
      : qNum === 2
        ? ["🧊 Ice Cubes", "💥 Surface Tension & Fat", "🍬 Sugar Crystals"]
        : ["🌱 Capillary Action", "🥄 A Secret Spoon", "🪄 Magic Wand"];

  const correctIdx = qNum === 1 ? 2 : qNum === 2 ? 1 : 0;

  return (
    <g transform="translate(640, 480)">
      {/* Countdown Stars 1 · 2 · 3 */}
      <g transform="translate(0, -195)">
        {[
          { num: 1, t: tOne },
          { num: 2, t: tTwo },
          { num: 3, t: tThree },
        ].map((item, idx) => {
          const active = isReveal || sceneTime >= item.t;
          return (
            <g key={item.num} transform={`translate(${(idx - 1) * 140}, 0) scale(${active ? 1.08 : 0.88})`}>
              <circle
                r="46"
                fill={active ? "#fde047" : "#475569"}
                stroke={active ? "#f59e0b" : "#94a3b8"}
                strokeWidth="5"
              />
              <text y="14" textAnchor="middle" fill="#0f172a" fontSize="38" fontWeight="900">
                {item.num}
              </text>
            </g>
          );
        })}
      </g>

      {/* Side-by-side Quiz Choice Cards */}
      <g transform="translate(0, 15)">
        {choices.map((label, idx) => {
          const isWinner = isReveal && idx === correctIdx;
          return (
            <g key={idx} transform={`translate(0, ${(idx - 1) * 105})`}>
              <rect
                x="-270"
                y="-40"
                width="540"
                height="80"
                rx="40"
                fill={isWinner ? "#22c55e" : "#1e293b"}
                stroke={isWinner ? "#fef08a" : "#38bdf8"}
                strokeWidth={isWinner ? 6 : 4}
              />
              <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="29" fontWeight="900">
                {isWinner ? `✅ ${label}` : label}
              </text>
            </g>
          );
        })}
      </g>

      {isReveal ? <circle cx="300" cy="-160" r="18" fill="#fde047" opacity={sparklePulse} /> : null}
    </g>
  );
};

export const EpisodeE07: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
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
        const bob = Math.sin(globalTime * 2.7) * 9;
        const armWave = Math.sin(globalTime * 4.4) * 14;
        const cloudDrift = (globalTime * 20) % 2100;
        const sparklePulse = 0.55 + 0.45 * Math.sin(globalTime * 5.5);
        const blink = Math.sin(globalTime * 1.9) > 0.96;

        const isQuiz = lineIndex >= 36 && lineIndex <= 44;
        const isFinale = lineIndex >= 45;
        const isNextPreview = lineIndex === 49;

        const badge = getBeatBadge(lineIndex);

        const tVolcano = at(line, "volcano", 0.25);
        const eruptProgress = clamp01((sceneTime - tVolcano) / 0.9);

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <KitchenLabBackdrop
              cloudDrift={cloudDrift}
              sparklePulse={sparklePulse}
              isQuiz={isQuiz}
              isFinale={isFinale}
            />

            {/* Top-center playful info pill inside safe art zone (y=88..176) */}
            <g transform={`translate(960, 132) scale(${0.92 + 0.08 * enter})`}>
              <rect
                x="-430"
                y="-44"
                width="860"
                height="88"
                rx="44"
                fill="rgba(15, 23, 42, 0.86)"
                stroke="#fde047"
                strokeWidth="4"
              />
              <text x="0" y="-6" textAnchor="middle" fill="#fde047" fontSize="20" fontWeight="800">
                {badge.title}
              </text>
              <text x="0" y="26" textAnchor="middle" fill="#ffffff" fontSize="25" fontWeight="900">
                {badge.value}
              </text>
            </g>

            {/* Left/Center Stage: 5 Kitchen Science Experiments & Quiz */}
            {lineIndex <= 7 ? (
              <RainbowVolcanoHero
                x={620}
                y={540}
                eruptProgress={lineIndex === 0 || lineIndex >= 5 ? 1 : eruptProgress}
                bob={bob}
                sparklePulse={sparklePulse}
                showCO2Zoom={lineIndex === 6 || lineIndex === 7}
              />
            ) : null}

            {lineIndex >= 8 && lineIndex <= 11 ? (
              <DancingRaisinsHero x={620} y={535} lineIndex={lineIndex} globalTime={globalTime} />
            ) : null}

            {lineIndex >= 12 && lineIndex <= 19 ? (
              <MagicMilkHero
                x={620}
                y={525}
                lineIndex={lineIndex}
                sceneTime={sceneTime}
                globalTime={globalTime}
              />
            ) : null}

            {lineIndex >= 20 && lineIndex <= 26 ? (
              <WalkingWaterHero
                x={620}
                y={575}
                lineIndex={lineIndex}
                sparklePulse={sparklePulse}
              />
            ) : null}

            {lineIndex >= 27 && lineIndex <= 35 ? (
              <InflatingBalloonHero
                x={620}
                y={545}
                lineIndex={lineIndex}
                globalTime={globalTime}
                sparklePulse={sparklePulse}
              />
            ) : null}

            {isQuiz ? (
              <ExplorerQuizHero
                lineIndex={lineIndex}
                line={line}
                sceneTime={sceneTime}
                sparklePulse={sparklePulse}
              />
            ) : null}

            {/* Finale: 5-Trick Superhero Showcase (45..48) & Space Rocket Next Episode Preview (49) */}
            {isFinale && !isNextPreview ? (
              <g transform="translate(620, 490)">
                <rect x="-350" y="-175" width="700" height="350" rx="40" fill="#0f172a" fillOpacity={0.84} stroke="#fde047" strokeWidth="6" />
                <text x="0" y="-105" textAnchor="middle" fill="#fde047" fontSize="32" fontWeight="900">
                  🧪 KITCHEN SCIENCE SUPERHEROES!
                </text>
                {[
                  { icon: "🌋", label: "VOLCANO" },
                  { icon: "🍇", label: "RAISINS" },
                  { icon: "🥛", label: "MILK" },
                  { icon: "🌈", label: "WATER" },
                  { icon: "🎈", label: "BALLOON" },
                ].map((item, idx) => (
                  <g key={item.label} transform={`translate(${(idx - 2) * 130}, 20)`}>
                    <circle r="50" fill="#1e293b" stroke="#38bdf8" strokeWidth="4" />
                    <text y="12" textAnchor="middle" fontSize="42">
                      {item.icon}
                    </text>
                    <text y="82" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">
                      {item.label}
                    </text>
                  </g>
                ))}
              </g>
            ) : null}

            {isNextPreview ? (
              <g transform={`translate(620, ${495 + bob * 0.7})`}>
                <rect x="-250" y="-155" width="500" height="310" rx="38" fill="#0f172a" stroke="#fde047" strokeWidth="6" />
                {/* Cardboard Rocket */}
                <g transform="translate(0, -25) rotate(-18)">
                  <rect x="-42" y="-65" width="84" height="120" rx="18" fill="#f59e0b" stroke="#fef08a" strokeWidth="5" />
                  <polygon points="-42,-65 0,-125 42,-65" fill="#ef4444" stroke="#fef08a" strokeWidth="4" />
                  <circle cx="0" cy="-15" r="22" fill="#bae6fd" stroke="#0284c7" strokeWidth="5" />
                  <polygon points="-22,55 0,105 22,55" fill="#fde047" opacity={sparklePulse} />
                </g>
                <text x="0" y="122" textAnchor="middle" fill="#fde047" fontSize="28" fontWeight="900">
                  🚀 NEXT: SPACE ADVENTURE!
                </text>
              </g>
            ) : null}

            {/* Right Hero: Sprouty Scientist (inside y=320..760) */}
            <SproutyScientist
              x={1430}
              y={565 - bob}
              scale={0.95 + 0.05 * enter}
              waveAngle={armWave}
              blink={blink}
              sparklePulse={sparklePulse}
              rocketHelmet={isNextPreview}
            />
          </svg>
        );
      }}
    />
  );
};

const def: EpisodeDef = {
  id: "e07",
  component: EpisodeE07,
  flags: { progress: true, chapters: true },
};

export default def;

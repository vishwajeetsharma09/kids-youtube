import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { SceneShell } from "../lib/SceneShell.tsx";
import { at } from "../lib/timing.ts";
import type { EpisodeDef, EpisodeProps, LineTiming } from "../types.ts";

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
      title: "🪐 SATURN'S COSMIC MYSTERY",
      value: lineIndex === 5 ? "COUNTDOWN: 3 · 2 · 1 · LAUNCH!" : "CAN A GIANT PLANET FLOAT?",
    };
  }
  if (lineIndex <= 9) {
    return {
      title: "🚀 ACORN STAR-BUBBLE VOYAGE",
      value:
        lineIndex === 7
          ? "WAVING HELLO TO THE MOON!"
          : lineIndex === 8
            ? "ZOOMING PAST RUSTY MARS!"
            : "CRUISING TO GOLDEN SATURN!",
    };
  }
  if (lineIndex <= 15) {
    return {
      title: "✨ 6TH PLANET FROM THE SUN",
      value: "GOLDEN BUTTERSCOTCH HALO!",
    };
  }
  if (lineIndex <= 19) {
    return {
      title: "❄️ SECRET #1 · INSIDE THE RINGS",
      value: "BILLIONS OF SPACE SNOWBALLS!",
    };
  }
  if (lineIndex <= 24) {
    return {
      title: "🌙 SECRET #2 · SATURN'S MOONS",
      value: lineIndex === 24 ? "TITAN · BIGGER THAN MERCURY!" : "ENCELADUS ICE GEYSERS!",
    };
  }
  if (lineIndex <= 30) {
    return {
      title: "🎈 SECRET #3 · GIANT GAS PLANET",
      value: lineIndex <= 27 ? "700 EARTHS FIT INSIDE!" : "FLUFFY HELIUM & HYDROGEN!",
    };
  }
  if (lineIndex <= 35) {
    return {
      title: "🛁 COSMIC BATHTUB TEST!",
      value: "LIGHTER THAN WATER · IT FLOATS!",
    };
  }
  if (lineIndex <= 45) {
    return {
      title: "🌟 SPACE EXPLORER MINI-QUIZ!",
      value: "COUNT 1 · 2 · 3 WITH SPROUTY!",
    };
  }
  if (lineIndex <= 48) {
    return {
      title: "🌱 WONDER TAKEAWAY",
      value: "CURIOUS EYES UNLOCK MYSTERIES!",
    };
  }
  return {
    title: "🌠 NEXT ADVENTURE PREVIEW",
    value: "GEMINID METEOR SHOWER!",
  };
}

const SproutyAstronaut: React.FC<{
  x: number;
  y: number;
  scale?: number;
  waveAngle?: number;
  inBubble?: boolean;
  sparklePulse: number;
  blink?: boolean;
}> = ({ x, y, scale = 1, waveAngle = 0, inBubble = false, sparklePulse, blink = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {inBubble ? (
      <g>
        {/* Acorn star-bubble hull */}
        <circle cx="0" cy="-10" r="175" fill="url(#bubbleGlow)" stroke="#38bdf8" strokeWidth="5" />
        <ellipse cx="-62" cy="-98" rx="44" ry="18" transform="rotate(-28 -62 -98)" fill="#ffffff" opacity={0.48} />
        {/* Acorn cap */}
        <path d="M -145 -112 Q 0 -225 145 -112 Q 80 -88 0 -88 Q -80 -88 -145 -112 Z" fill="#b45309" stroke="#78350f" strokeWidth="5" />
        <rect x="-16" y="-205" width="32" height="36" rx="12" fill="#92400e" stroke="#78350f" strokeWidth="4" />
        {/* Thruster glow */}
        <polygon
          points="-48,158 0,218 48,158"
          fill="#fde047"
          opacity={0.45 + 0.4 * sparklePulse}
        />
      </g>
    ) : null}

    {/* Sprout leaves */}
    <path d="M 0 -128 Q -55 -202 -94 -162 Q -54 -102 0 -118 Z" fill="#84cc16" stroke="#3f6212" strokeWidth="4" />
    <path d="M 0 -128 Q 58 -206 96 -158 Q 52 -98 0 -118 Z" fill="#a3e635" stroke="#3f6212" strokeWidth="4" />

    {/* Little waving arms */}
    <g transform={`translate(-104, 8) rotate(${-18 + waveAngle})`}>
      <rect x="-56" y="-13" width="60" height="26" rx="13" fill="#84cc16" stroke="#365314" strokeWidth="4" />
      <circle cx="-58" cy="0" r="14" fill="#bef264" stroke="#365314" strokeWidth="4" />
    </g>
    <g transform={`translate(104, 8) rotate(${18 - waveAngle})`}>
      <rect x="-4" y="-13" width="60" height="26" rx="13" fill="#84cc16" stroke="#365314" strokeWidth="4" />
      <circle cx="58" cy="0" r="14" fill="#bef264" stroke="#365314" strokeWidth="4" />
    </g>

    {/* Round cheerful body */}
    <circle cx="0" cy="-10" r="112" fill="url(#sproutBody)" stroke="#365314" strokeWidth="5" />

    {/* Space explorer visor/goggles */}
    <rect x="-82" y="-76" width="164" height="32" rx="14" fill="#0284c7" />
    <circle cx="-38" cy="-60" r="24" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="5" />
    <circle cx="38" cy="-60" r="24" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="5" />

    {/* Sparkling eyes */}
    {blink ? (
      <g stroke="#0f172a" strokeWidth="6" strokeLinecap="round">
        <path d="M -54 -12 Q -36 -2 -18 -12" fill="none" />
        <path d="M 18 -12 Q 36 -2 54 -12" fill="none" />
      </g>
    ) : (
      <g>
        <circle cx="-36" cy="-12" r="22" fill="#ffffff" />
        <circle cx="36" cy="-12" r="22" fill="#ffffff" />
        <circle cx="-33" cy="-12" r="12" fill="#0f172a" />
        <circle cx="39" cy="-12" r="12" fill="#0f172a" />
        <circle cx="-29" cy="-17" r="4.5" fill="#ffffff" />
        <circle cx="43" cy="-17" r="4.5" fill="#ffffff" />
      </g>
    )}

    {/* Rosy cheeks & happy smile */}
    <ellipse cx="-64" cy="18" rx="16" ry="10" fill="#fb7185" opacity={0.55} />
    <ellipse cx="64" cy="18" rx="16" ry="10" fill="#fb7185" opacity={0.55} />
    <path d="M -34 26 Q 0 60 34 26" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />

    {/* Golden star explorer badge */}
    <polygon
      points="48,48 56,66 75,68 60,80 64,98 48,88 32,98 36,80 21,68 40,66"
      fill="#fde047"
      stroke="#b45309"
      strokeWidth="3"
    />

    {/* Little boots */}
    {!inBubble ? (
      <g>
        <rect x="-42" y="94" width="24" height="52" rx="12" fill="#65a30d" stroke="#365314" strokeWidth="4" />
        <rect x="18" y="94" width="24" height="52" rx="12" fill="#65a30d" stroke="#365314" strokeWidth="4" />
      </g>
    ) : null}
  </g>
);

const GoldenSaturn: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tiltDeg?: number;
  ringSparkle: number;
  showFace?: boolean;
  showEarthsCutaway?: boolean;
}> = ({ x, y, scale = 1, tiltDeg = -14, ringSparkle, showFace = true, showEarthsCutaway = false }) => (
  <g transform={`translate(${x}, ${y}) rotate(${tiltDeg}) scale(${scale})`}>
    {/* Soft outer halo */}
    <circle cx="0" cy="0" r="235" fill="url(#saturnGlow)" />

    {/* Back half of rings */}
    <ellipse cx="0" cy="0" rx="340" ry="86" fill="none" stroke="#fcd34d" strokeWidth="36" opacity={0.82} />
    <ellipse cx="0" cy="0" rx="285" ry="68" fill="none" stroke="#fef08a" strokeWidth="20" opacity={0.88} />
    <ellipse cx="0" cy="0" rx="235" ry="52" fill="none" stroke="#f59e0b" strokeWidth="14" opacity={0.75} />

    {/* Planet body */}
    <circle cx="0" cy="0" r="158" fill="url(#saturnBody)" stroke="#b45309" strokeWidth="5" />
    {/* Butterscotch cloud stripes */}
    <path d="M -146 -48 Q 0 -22 146 -48" fill="none" stroke="#fef3c7" strokeWidth="18" opacity={0.62} />
    <path d="M -155 8 Q 0 36 155 8" fill="none" stroke="#fbbf24" strokeWidth="22" opacity={0.58} />
    <path d="M -134 66 Q 0 92 134 66" fill="none" stroke="#fef08a" strokeWidth="16" opacity={0.55} />

    {/* 700 Earths cutaway window */}
    {showEarthsCutaway ? (
      <g>
        <circle cx="0" cy="0" r="118" fill="#0f172a" stroke="#fde047" strokeWidth="5" opacity={0.92} />
        {[
          [-56, -42],
          [0, -54],
          [56, -40],
          [-68, 12],
          [-18, 2],
          [32, 8],
          [72, 22],
          [-44, 62],
          [12, 64],
          [58, 56],
        ].map(([ex, ey], i) => (
          <g key={i} transform={`translate(${ex}, ${ey})`}>
            <circle r="21" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
            <path d="M -10 -6 Q 0 -14 10 -4 Q 6 10 -6 8 Z" fill="#4ade80" />
          </g>
        ))}
        <rect x="-86" y="-22" width="172" height="44" rx="22" fill="rgba(15, 23, 42, 0.88)" stroke="#38bdf8" strokeWidth="3" />
        <text x="0" y="9" textAnchor="middle" fill="#fde047" fontSize="25" fontWeight="900">
          700× EARTHS!
        </text>
      </g>
    ) : showFace ? (
      <g>
        <circle cx="-44" cy="-20" r="18" fill="#ffffff" />
        <circle cx="44" cy="-20" r="18" fill="#ffffff" />
        <circle cx="-41" cy="-20" r="10" fill="#0f172a" />
        <circle cx="47" cy="-20" r="10" fill="#0f172a" />
        <circle cx="-37" cy="-24" r="4" fill="#ffffff" />
        <circle cx="51" cy="-24" r="4" fill="#ffffff" />
        <ellipse cx="-72" cy="8" rx="14" ry="8" fill="#fb7185" opacity={0.5} />
        <ellipse cx="72" cy="8" rx="14" ry="8" fill="#fb7185" opacity={0.5} />
        <path d="M -28 16 Q 0 42 28 16" fill="none" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
      </g>
    ) : null}

    {/* Front half of rings (drawn over planet equator) */}
    <path
      d="M -340 0 A 340 86 0 0 0 340 0"
      fill="none"
      stroke="#fde047"
      strokeWidth="36"
      strokeLinecap="round"
      opacity={0.92}
    />
    <path
      d="M -285 0 A 285 68 0 0 0 285 0"
      fill="none"
      stroke="#fef9c3"
      strokeWidth="18"
      strokeLinecap="round"
      opacity={0.94}
    />
    <path
      d="M -235 0 A 235 52 0 0 0 235 0"
      fill="none"
      stroke="#f59e0b"
      strokeWidth="12"
      strokeLinecap="round"
      opacity={0.85}
    />

    {/* Twinkling ring ice sparkles */}
    {[
      [-295, 22],
      [-185, 58],
      [195, 54],
      [300, 18],
    ].map(([sx, sy], idx) => (
      <circle
        key={idx}
        cx={sx}
        cy={sy}
        r={7 + 4 * ringSparkle}
        fill="#ffffff"
        opacity={0.6 + 0.4 * ringSparkle}
      />
    ))}
  </g>
);

const QuizCountdownStars: React.FC<{
  line: LineTiming | undefined;
  sceneTime: number;
  sparklePulse: number;
}> = ({ line, sceneTime, sparklePulse }) => {
  const tOne = at(line, "one", 99);
  const tTwo = at(line, "two", 99);
  const tThree = at(line, "three", 99);
  const triggers = [tOne, tTwo, tThree];

  return (
    <g transform="translate(960, 265)">
      {[1, 2, 3].map((num, idx) => {
        const active = sceneTime >= triggers[idx] && triggers[idx] < 90;
        const pulse = active ? 1.18 + 0.08 * sparklePulse : 0.92 + 0.05 * sparklePulse;
        return (
          <g key={num} transform={`translate(${(idx - 1) * 145}, 0) scale(${pulse})`}>
            <circle
              r="46"
              fill={active ? "#fde047" : "#334155"}
              stroke={active ? "#f59e0b" : "#94a3b8"}
              strokeWidth="5"
            />
            <text y="14" textAnchor="middle" fill={active ? "#1e1b4b" : "#f8fafc"} fontSize="40" fontWeight="900">
              {num}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const EpisodeE04: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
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
        const bob = Math.sin(globalTime * 2.5) * 11;
        const wave = Math.sin(globalTime * 4.4) * 16;
        const sparklePulse = 0.5 + 0.5 * Math.sin(globalTime * 5.2);
        const blink = Math.sin(globalTime * 1.4) > 0.96;

        const badge = getBeatBadge(lineIndex);

        const isIntro = lineIndex <= 5;
        const isLaunchOrTravel = lineIndex >= 6 && lineIndex <= 9;
        const isApproachSaturn = lineIndex >= 10 && lineIndex <= 14;
        const isInsideRings = lineIndex >= 15 && lineIndex <= 19;
        const isMoons = lineIndex >= 20 && lineIndex <= 24;
        const is700Earths = lineIndex >= 25 && lineIndex <= 27;
        const isBallCompare = lineIndex >= 28 && lineIndex <= 30;
        const isBathtub = lineIndex >= 31 && lineIndex <= 35;
        const isQuiz = lineIndex >= 36 && lineIndex <= 45;
        const isFinale = lineIndex >= 46;

        // Beat-specific timing triggers
        const tBoing = at(line, "boing", 0.35);
        const boingBounce =
          lineIndex === 18
            ? interpolate(sceneTime, [tBoing, tBoing + 0.25, tBoing + 0.55], [0, -34, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 0;

        const geyserRise = (globalTime * 120) % 140;
        const meteorShift = (globalTime * 280) % 900;

        // Bright, kid-friendly cosmic gradient colors
        const skyTop = isLaunchOrTravel && lineIndex === 6 ? "#0284c7" : "#1e1b4b";
        const skyMid = isQuiz ? "#4c1d95" : isInsideRings ? "#0f172a" : "#312e81";
        const skyBot = isLaunchOrTravel && lineIndex === 6 ? "#7dd3fc" : "#0e7490";

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <defs>
              <linearGradient id="spaceSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} />
                <stop offset="58%" stopColor={skyMid} />
                <stop offset="100%" stopColor={skyBot} />
              </linearGradient>
              <linearGradient id="saturnBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="55%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
              <linearGradient id="sproutBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#4d7c0f" />
              </linearGradient>
              <radialGradient id="saturnGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fde047" stopOpacity={0.5} />
                <stop offset="60%" stopColor="#f59e0b" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </radialGradient>
              <radialGradient id="bubbleGlow" cx="0.35" cy="0.3" r="0.7">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.35} />
                <stop offset="70%" stopColor="#38bdf8" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#0284c7" stopOpacity={0.45} />
              </radialGradient>
              <radialGradient id="nebulaPink" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#f472b6" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#f472b6" stopOpacity={0} />
              </radialGradient>
              <radialGradient id="nebulaTeal" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0} />
              </radialGradient>
            </defs>

            {/* Full-bleed starry storybook backdrop */}
            <rect width="1920" height="1080" fill="url(#spaceSky)" />
            <circle cx="340" cy="300" r="360" fill="url(#nebulaPink)" />
            <circle cx="1580" cy="640" r="400" fill="url(#nebulaTeal)" />

            {/* Twinkling stars */}
            {[
              [140, 140, 6],
              [280, 420, 4],
              [460, 200, 5],
              [690, 120, 4],
              [840, 310, 6],
              [1080, 160, 5],
              [1260, 260, 4],
              [1480, 140, 6],
              [1720, 280, 5],
              [1810, 460, 4],
              [190, 680, 5],
              [520, 740, 4],
              [1360, 720, 5],
              [1660, 780, 6],
            ].map(([sx, sy, sr], idx) => (
              <circle
                key={idx}
                cx={sx}
                cy={sy}
                r={sr * (0.75 + 0.35 * ((idx + sparklePulse) % 1))}
                fill="#fef9c3"
                opacity={0.55 + 0.45 * Math.sin(globalTime * 3 + idx)}
              />
            ))}

            {/* Top-center friendly HUD pill inside safe art zone (y=86..176) */}
            <g transform={`translate(960, 130) scale(${0.93 + 0.07 * enter})`}>
              <rect x="-380" y="-44" width="760" height="88" rx="44" fill="rgba(15, 23, 42, 0.85)" stroke="#38bdf8" strokeWidth="4" />
              <text x="0" y="-6" textAnchor="middle" fill="#fde047" fontSize="21" fontWeight="800">
                {badge.title}
              </text>
              <text x="0" y="27" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="900">
                {badge.value}
              </text>
            </g>

            {/* CHAPTER 1: Welcome & Countdown (Lines 0..5) */}
            {isIntro ? (
              <g>
                {/* Hero Golden Saturn on the left */}
                <GoldenSaturn
                  x={590}
                  y={500 + bob * 0.7}
                  scale={1.06}
                  ringSparkle={sparklePulse}
                  showFace={true}
                />
                {/* Cute water-ripple & beach-ball float hint on Line 0 */}
                {lineIndex === 0 ? (
                  <g transform={`translate(590, ${715 + bob * 0.3})`}>
                    <ellipse cx="0" cy="0" rx="220" ry="30" fill="none" stroke="#38bdf8" strokeWidth="6" opacity={0.85} />
                    <ellipse cx="0" cy="0" rx="285" ry="42" fill="none" stroke="#7dd3fc" strokeWidth="4" opacity={0.5} />
                  </g>
                ) : null}

                {/* Sprouty Astronaut on the right (inside y=340..780) */}
                <SproutyAstronaut
                  x={1360}
                  y={555 - bob}
                  scale={1.02}
                  waveAngle={wave}
                  inBubble={lineIndex >= 2}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />

                {/* Line 5 Countdown 3-2-1 */}
                {lineIndex === 5 ? (
                  <g transform="translate(960, 270)">
                    {[3, 2, 1].map((num, idx) => {
                      const wordKey = num === 3 ? "three" : num === 2 ? "two" : "one";
                      const tHit = at(line, wordKey, 99);
                      const active = sceneTime >= tHit && tHit < 90;
                      return (
                        <g key={num} transform={`translate(${(idx - 1) * 140}, 0) scale(${active ? 1.18 : 0.92})`}>
                          <circle r="44" fill={active ? "#fde047" : "#1e293b"} stroke="#38bdf8" strokeWidth="5" />
                          <text y="14" textAnchor="middle" fill={active ? "#1e1b4b" : "#f8fafc"} fontSize="38" fontWeight="900">
                            {num}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* CHAPTER 2A: Adventure Travel (Lines 6..9) */}
            {isLaunchOrTravel ? (
              <g>
                {lineIndex === 6 ? (
                  <g>
                    <ellipse cx="960" cy="840" rx="980" ry="150" fill="#22c55e" />
                    <ellipse cx="960" cy="870" rx="1020" ry="130" fill="#16a34a" />
                  </g>
                ) : null}

                {/* Moon (Line 7) */}
                {lineIndex === 7 ? (
                  <g transform={`translate(1320, ${480 + bob * 0.6})`}>
                    <circle r="165" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="5" />
                    <circle cx="-55" cy="-45" r="32" fill="#cbd5e1" />
                    <circle cx="62" cy="40" r="42" fill="#cbd5e1" />
                    <circle cx="-30" cy="70" r="24" fill="#cbd5e1" />
                    <circle cx="-35" cy="-15" r="14" fill="#0f172a" />
                    <circle cx="35" cy="-15" r="14" fill="#0f172a" />
                    <path d="M -25 22 Q 0 46 25 22" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
                  </g>
                ) : null}

                {/* Rusty-red Mars (Line 8) */}
                {lineIndex === 8 ? (
                  <g transform={`translate(1320, ${485 + bob * 0.6})`}>
                    <circle r="170" fill="#ea580c" stroke="#9a3412" strokeWidth="5" />
                    <ellipse cx="-30" cy="-50" rx="75" ry="26" fill="#fb923c" opacity={0.65} />
                    <ellipse cx="45" cy="48" rx="68" ry="22" fill="#c2410c" opacity={0.75} />
                    <circle cx="-35" cy="-12" r="14" fill="#0f172a" />
                    <circle cx="35" cy="-12" r="14" fill="#0f172a" />
                    <path d="M -25 25 Q 0 48 25 25" fill="none" stroke="#431407" strokeWidth="6" strokeLinecap="round" />
                  </g>
                ) : null}

                {/* Asteroid rocks & distant Saturn (Line 9) */}
                {lineIndex === 9 ? (
                  <g>
                    <ellipse cx="1180" cy={380 + bob} rx="58" ry="38" fill="#94a3b8" stroke="#475569" strokeWidth="4" />
                    <ellipse cx="1360" cy={610 - bob} rx="48" ry="34" fill="#a8a29e" stroke="#57534e" strokeWidth="4" />
                    <GoldenSaturn x={1560} y={420} scale={0.5} ringSparkle={sparklePulse} showFace={false} />
                  </g>
                ) : null}

                {/* Sprouty flying in Acorn Star-Bubble */}
                <SproutyAstronaut
                  x={lineIndex === 6 ? 960 : 540}
                  y={(lineIndex === 6 ? 490 : 520) - bob}
                  scale={0.96}
                  waveAngle={wave}
                  inBubble={true}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 2B: Approaching Saturn (Lines 10..14) */}
            {isApproachSaturn ? (
              <g>
                <GoldenSaturn
                  x={1160}
                  y={510 + bob * 0.5}
                  scale={0.92 + (lineIndex - 10) * 0.08}
                  ringSparkle={sparklePulse}
                  showFace={true}
                />
                <SproutyAstronaut
                  x={430}
                  y={540 - bob}
                  scale={0.86}
                  waveAngle={wave}
                  inBubble={true}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 2C: Inside Saturn's Rings! (Lines 15..19) */}
            {isInsideRings ? (
              <g>
                {/* Glowing Saturn curved limb in background */}
                <circle cx="1680" cy="520" r="410" fill="url(#saturnBody)" opacity={0.35} />
                {/* Swirling ice crystals & space snowballs */}
                {[
                  [280, 320, 28, "cube"],
                  [490, 260, 18, "ball"],
                  [760, 340, 34, "cube"],
                  [1180, 290, 26, "ball"],
                  [1480, 360, 38, "cube"],
                  [1620, 560, 22, "ball"],
                  [1340, 680, 32, "cube"],
                  [620, 690, 24, "ball"],
                  [320, 640, 30, "cube"],
                ].map(([rx, ry, rsize, kind], idx) => {
                  const driftX = Number(rx) + Math.sin(globalTime * 1.8 + idx) * 28;
                  const driftY = Number(ry) + Math.cos(globalTime * 2.1 + idx) * 22;
                  return kind === "cube" ? (
                    <rect
                      key={idx}
                      x={driftX - Number(rsize)}
                      y={driftY - Number(rsize)}
                      width={Number(rsize) * 2}
                      height={Number(rsize) * 2}
                      rx="10"
                      transform={`rotate(${globalTime * 30 + idx * 25} ${driftX} ${driftY})`}
                      fill="#e0f2fe"
                      stroke="#38bdf8"
                      strokeWidth="4"
                    />
                  ) : (
                    <circle
                      key={idx}
                      cx={driftX}
                      cy={driftY}
                      r={Number(rsize)}
                      fill="#f8fafc"
                      stroke="#bae6fd"
                      strokeWidth="4"
                    />
                  );
                })}

                {/* Boing snowball on line 18 */}
                {lineIndex === 18 ? (
                  <circle
                    cx={1120}
                    cy={490 + boingBounce}
                    r="38"
                    fill="#ffffff"
                    stroke="#38bdf8"
                    strokeWidth="5"
                  />
                ) : null}

                <SproutyAstronaut
                  x={920}
                  y={520 - bob + boingBounce * 0.4}
                  scale={0.94}
                  waveAngle={wave}
                  inBubble={true}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 3A: Enceladus & Titan Moons (Lines 20..24) */}
            {isMoons ? (
              <g>
                {lineIndex === 24 ? (
                  /* Titan & Mercury comparison */
                  <g>
                    <g transform={`translate(1280, ${495 + bob * 0.5})`}>
                      <circle r="195" fill="#f59e0b" stroke="#b45309" strokeWidth="6" />
                      <ellipse cx="-20" cy="-40" rx="135" ry="42" fill="#fde68a" opacity={0.45} />
                      <ellipse cx="25" cy="48" rx="125" ry="38" fill="#fb923c" opacity={0.55} />
                      <text y="12" textAnchor="middle" fill="#451a03" fontSize="38" fontWeight="900">
                        TITAN
                      </text>
                    </g>
                    <g transform={`translate(880, ${605 - bob * 0.4})`}>
                      <circle r="95" fill="#94a3b8" stroke="#475569" strokeWidth="5" />
                      <text y="10" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">
                        MERCURY
                      </text>
                    </g>
                  </g>
                ) : (
                  /* Snowy Enceladus with sparkling ice geysers */
                  <g transform={`translate(1240, ${515 + bob * 0.5})`}>
                    {/* Ice geyser plumes shooting upward/outward */}
                    {lineIndex >= 22 ? (
                      <g>
                        {[-70, 0, 70].map((gx, idx) => (
                          <g key={idx}>
                            <path
                              d={`M ${gx} 145 Q ${gx * 1.4} ${225 + geyserRise * 0.3} ${gx * 1.8} 290`}
                              fill="none"
                              stroke="#7dd3fc"
                              strokeWidth="18"
                              strokeLinecap="round"
                              opacity={0.75}
                            />
                            <circle cx={gx * 1.5} cy={205 + geyserRise * 0.5} r="14" fill="#e0f2fe" />
                          </g>
                        ))}
                      </g>
                    ) : null}
                    <circle r="175" fill="#f8fafc" stroke="#38bdf8" strokeWidth="6" />
                    <path d="M -110 -40 Q -20 -75 80 -30" fill="none" stroke="#7dd3fc" strokeWidth="10" strokeLinecap="round" />
                    <path d="M -90 55 Q 10 20 115 65" fill="none" stroke="#bae6fd" strokeWidth="10" strokeLinecap="round" />
                    <text y="10" textAnchor="middle" fill="#0369a1" fontSize="30" fontWeight="900">
                      ENCELADUS
                    </text>
                  </g>
                )}

                <SproutyAstronaut
                  x={450}
                  y={540 - bob}
                  scale={0.88}
                  waveAngle={wave}
                  inBubble={true}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 3B: 700 Earths Cutaway (Lines 25..27) */}
            {is700Earths ? (
              <g>
                <GoldenSaturn
                  x={1160}
                  y={510 + bob * 0.5}
                  scale={1.08}
                  ringSparkle={sparklePulse}
                  showFace={false}
                  showEarthsCutaway={lineIndex >= 26}
                />
                <SproutyAstronaut
                  x={430}
                  y={545 - bob}
                  scale={0.88}
                  waveAngle={wave}
                  inBubble={false}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 3C: Bowling Ball vs Beach Ball (Lines 28..30) */}
            {isBallCompare ? (
              <g>
                {/* Heavy Bowling Ball */}
                <g transform={`translate(560, ${530 + Math.abs(bob) * 0.2})`}>
                  <circle r="112" fill="#334155" stroke="#0f172a" strokeWidth="6" />
                  <circle cx="-24" cy="-36" r="12" fill="#0f172a" />
                  <circle cx="14" cy="-42" r="12" fill="#0f172a" />
                  <circle cx="-4" cy="-12" r="12" fill="#0f172a" />
                  <rect x="-120" y="135" width="240" height="48" rx="24" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
                  <text y="167" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="900">
                    HEAVY ROCK
                  </text>
                </g>

                {/* Giant Fluffy Beach Ball */}
                <g transform={`translate(1360, ${475 + bob * 1.4})`}>
                  <circle r="165" fill="#fde047" stroke="#f59e0b" strokeWidth="6" />
                  <path d="M 0 -165 A 165 165 0 0 1 165 0 L 0 0 Z" fill="#ef4444" />
                  <path d="M 0 165 A 165 165 0 0 1 -165 0 L 0 0 Z" fill="#38bdf8" />
                  <circle cx="0" cy="0" r="32" fill="#ffffff" />
                  <rect x="-140" y="185" width="280" height="48" rx="24" fill="#0f172a" stroke="#fde047" strokeWidth="3" />
                  <text y="217" textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="900">
                    LIGHT GAS BALL!
                  </text>
                </g>

                <SproutyAstronaut
                  x={960}
                  y={555 - bob * 0.8}
                  scale={0.82}
                  waveAngle={wave}
                  inBubble={false}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 3D: Cosmic Bathtub! (Lines 31..35) */}
            {isBathtub ? (
              <g>
                {/* Giant Cosmic Bathtub */}
                <g transform="translate(1060, 620)">
                  {/* Tub body */}
                  <path d="M -460 -40 L 460 -40 Q 430 165 320 185 L -320 185 Q -430 165 -460 -40 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="8" />
                  {/* Water surface */}
                  <rect x="-440" y="-42" width="880" height="58" rx="28" fill="#38bdf8" opacity={0.88} />
                  {/* Bubbles */}
                  {[-340, -220, 260, 360].map((bx, i) => (
                    <circle key={i} cx={bx} cy={-55 + Math.sin(globalTime * 3 + i) * 8} r={24 + (i % 2) * 10} fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="3" />
                  ))}
                </g>

                {/* Floating Saturn bobbing right on top of the water! */}
                <GoldenSaturn
                  x={1060}
                  y={445 + bob * 1.4}
                  scale={0.92}
                  ringSparkle={sparklePulse}
                  showFace={true}
                />

                <SproutyAstronaut
                  x={380}
                  y={555 - bob}
                  scale={0.86}
                  waveAngle={wave}
                  inBubble={false}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 4: Interactive Space Explorer Quiz (Lines 36..45) */}
            {isQuiz ? (
              <g>
                <QuizCountdownStars line={line} sceneTime={sceneTime} sparklePulse={sparklePulse} />

                {/* Question 1 Cards (Lines 37..39) */}
                {lineIndex >= 37 && lineIndex <= 39 ? (
                  <g transform="translate(960, 560)">
                    <g transform="translate(-330, 0)">
                      <rect x="-175" y="-120" width="350" height="240" rx="34" fill="#1e293b" stroke="#64748b" strokeWidth="5" />
                      <text y="-10" textAnchor="middle" fontSize="64">🧀</text>
                      <text y="65" textAnchor="middle" fill="#cbd5e1" fontSize="30" fontWeight="900">MELTED CHEESE</text>
                    </g>
                    <g transform={`translate(330, 0) scale(${lineIndex === 39 ? 1.08 : 1})`}>
                      <rect
                        x="-175"
                        y="-120"
                        width="350"
                        height="240"
                        rx="34"
                        fill={lineIndex === 39 ? "#065f46" : "#1e293b"}
                        stroke={lineIndex === 39 ? "#4ade80" : "#38bdf8"}
                        strokeWidth="6"
                      />
                      <text y="-10" textAnchor="middle" fontSize="64">❄️</text>
                      <text y="65" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900">ICE CRYSTALS!</text>
                    </g>
                  </g>
                ) : null}

                {/* Question 2 Cards (Lines 40..42) */}
                {lineIndex >= 40 && lineIndex <= 42 ? (
                  <g transform="translate(960, 560)">
                    <g transform="translate(-330, 0)">
                      <rect x="-175" y="-120" width="350" height="240" rx="34" fill="#1e293b" stroke="#64748b" strokeWidth="5" />
                      <text y="-10" textAnchor="middle" fontSize="64">🌕</text>
                      <text y="65" textAnchor="middle" fill="#cbd5e1" fontSize="30" fontWeight="900">EARTH'S MOON</text>
                    </g>
                    <g transform={`translate(330, 0) scale(${lineIndex === 42 ? 1.08 : 1})`}>
                      <rect
                        x="-175"
                        y="-120"
                        width="350"
                        height="240"
                        rx="34"
                        fill={lineIndex === 42 ? "#065f46" : "#1e293b"}
                        stroke={lineIndex === 42 ? "#4ade80" : "#38bdf8"}
                        strokeWidth="6"
                      />
                      <text y="-10" textAnchor="middle" fontSize="64">❄️</text>
                      <text y="65" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900">ENCELADUS!</text>
                    </g>
                  </g>
                ) : null}

                {/* Question 3 Cards (Lines 43..45) */}
                {lineIndex >= 43 && lineIndex <= 45 ? (
                  <g transform="translate(960, 560)">
                    <g transform="translate(-330, 0)">
                      <rect x="-175" y="-120" width="350" height="240" rx="34" fill="#1e293b" stroke="#64748b" strokeWidth="5" />
                      <text y="-10" textAnchor="middle" fontSize="64">🪨</text>
                      <text y="65" textAnchor="middle" fill="#cbd5e1" fontSize="30" fontWeight="900">SINK LIKE ROCK</text>
                    </g>
                    <g transform={`translate(330, 0) scale(${lineIndex === 45 ? 1.08 : 1})`}>
                      <rect
                        x="-175"
                        y="-120"
                        width="350"
                        height="240"
                        rx="34"
                        fill={lineIndex === 45 ? "#065f46" : "#1e293b"}
                        stroke={lineIndex === 45 ? "#4ade80" : "#38bdf8"}
                        strokeWidth="6"
                      />
                      <text y="-10" textAnchor="middle" fontSize="64">🏖️</text>
                      <text y="65" textAnchor="middle" fill="#ffffff" fontSize="30" fontWeight="900">FLOAT ON WATER!</text>
                    </g>
                  </g>
                ) : null}

                <SproutyAstronaut
                  x={960}
                  y={585 - bob * 0.7}
                  scale={lineIndex === 36 ? 1.0 : 0.78}
                  waveAngle={wave}
                  inBubble={false}
                  sparklePulse={sparklePulse}
                  blink={blink}
                />
              </g>
            ) : null}

            {/* CHAPTER 5: Warm Takeaway & Geminid Meteor Shower Tease (Lines 46..49) */}
            {isFinale ? (
              <g>
                {lineIndex === 49 ? (
                  /* Shooting stars for Geminid Meteor Shower next episode */
                  <g>
                    {[
                      [420, 260],
                      [860, 210],
                      [1340, 310],
                      [1560, 480],
                    ].map(([mx, my], idx) => {
                      const sx = mx - meteorShift * 0.45;
                      const sy = my + meteorShift * 0.25;
                      return (
                        <g key={idx} transform={`translate(${sx}, ${sy}) rotate(-28)`}>
                          <polygon points="0,-10 175,0 0,10" fill="#fde047" opacity={0.85} />
                          <circle cx="0" cy="0" r="14" fill="#ffffff" />
                        </g>
                      );
                    })}
                    <SproutyAstronaut
                      x={960}
                      y={510 - bob}
                      scale={1.0}
                      waveAngle={wave}
                      inBubble={true}
                      sparklePulse={sparklePulse}
                      blink={blink}
                    />
                  </g>
                ) : (
                  <g>
                    <GoldenSaturn
                      x={600}
                      y={505 + bob * 0.7}
                      scale={0.98}
                      ringSparkle={sparklePulse}
                      showFace={true}
                    />
                    <SproutyAstronaut
                      x={1320}
                      y={535 - bob}
                      scale={1.0}
                      waveAngle={wave}
                      inBubble={false}
                      sparklePulse={sparklePulse}
                      blink={blink}
                    />
                  </g>
                )}
              </g>
            ) : null}
          </svg>
        );
      }}
    />
  );
};

const def: EpisodeDef = {
  id: "e04",
  component: EpisodeE04,
  flags: { neon: true },
};

export default def;

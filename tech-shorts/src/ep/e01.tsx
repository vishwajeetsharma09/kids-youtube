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

export const EpisodeE01: React.FC<EpisodeProps> = ({ episode, script, timing, flags }) => {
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
        const tTrigger = at(line, lineIndex === 0 ? "Sprouty" : "T-Rex", 0.2);
        const beat = interpolate(sceneTime, [tTrigger, tTrigger + 0.4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const bob = Math.sin(globalTime * 2.6) * 10;
        const armWave = Math.sin(globalTime * 4.2) * 12;
        const cloudDrift = (globalTime * 22) % 2100;
        const sparklePulse = 0.6 + 0.4 * Math.sin(globalTime * 5);

        const isQuiz = chapterIndex === 3;
        const isFinale = chapterIndex === 4;
        const showRocket = isFinale && lineIndex >= 61;

        // Friendly stat badge text based on story beat
        let badgeTitle = "🦖 PREHISTORIC VALLEY · 66 MILLION YEARS AGO";
        let badgeValue = "TINY ARMS · BIG SECRET!";
        if (lineIndex >= 6 && lineIndex <= 15) {
          badgeTitle = "📏 DINO SIZE CHECK";
          badgeValue = lineIndex >= 13 ? "60 BANANA TEETH!" : "40 FEET LONG · 8 TONS";
        } else if (chapterIndex === 1) {
          badgeTitle = "⚖️ SEESAW BALANCE TRICK";
          badgeValue = "GIANT TAIL = PERFECT BALANCE";
        } else if (chapterIndex === 2) {
          badgeTitle = "💪 FOSSIL MUSCLE CLUE";
          badgeValue = "3-FT ARM LIFTS 400 LBS!";
        } else if (isQuiz) {
          badgeTitle = "🌟 EXPLORER QUIZ TIME!";
          badgeValue = "COUNT 1 · 2 · 3 WITH SPROUTY!";
        } else if (isFinale) {
          badgeTitle = showRocket ? "🚀 NEXT ADVENTURE PREVIEW" : "🌱 WONDER LESSON";
          badgeValue = showRocket ? "FLYING TO SATURN'S RINGS!" : "SMALL TOOLS, BIG PURPOSE!";
        }

        const skyTop = isQuiz ? "#312e81" : isFinale ? "#1e1b4b" : "#0284c7";
        const skyBot = isQuiz ? "#7c3aed" : isFinale ? "#0ea5e9" : "#bae6fd";

        return (
          <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{ display: "block" }}>
            <defs>
              <linearGradient id="dinoSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={skyTop} />
                <stop offset="68%" stopColor={skyBot} />
                <stop offset="100%" stopColor="#fef9c3" />
              </linearGradient>
              <linearGradient id="meadowHill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#15803d" />
              </linearGradient>
              <linearGradient id="dinoBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="sproutBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#4d7c0f" />
              </linearGradient>
              <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fef08a" stopOpacity={0.95} />
                <stop offset="60%" stopColor="#fde047" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#fde047" stopOpacity={0} />
              </radialGradient>
            </defs>

            {/* Full-bleed cheerful sky */}
            <rect width="1920" height="1080" fill="url(#dinoSky)" />

            {/* Warm glowing sun */}
            <circle cx="1640" cy="210" r="190" fill="url(#sunGlow)" />
            <circle cx="1640" cy="210" r="82" fill="#fde047" />

            {/* Drifting puffy clouds */}
            {[0, 1, 2].map((c) => {
              const cx = ((cloudDrift + c * 680) % 2150) - 180;
              const cy = 145 + (c % 2) * 85;
              return (
                <g key={c} transform={`translate(${cx}, ${cy})`} opacity={0.92}>
                  <ellipse cx="0" cy="0" rx="115" ry="44" fill="#ffffff" />
                  <circle cx="-48" cy="-22" r="46" fill="#ffffff" />
                  <circle cx="28" cy="-28" r="54" fill="#ffffff" />
                </g>
              );
            })}

            {/* Distant volcano & storybook mountains */}
            <polygon points="120,760 440,360 760,760" fill="#64748b" opacity={0.45} />
            <polygon points="365,455 440,360 515,455 470,440 440,462 410,438" fill="#fef08a" opacity={0.65} />
            <ellipse cx="480" cy="840" rx="760" ry="260" fill="#22c55e" />
            <ellipse cx="1420" cy="860" rx="840" ry="280" fill="url(#meadowHill)" />
            <rect x="0" y="790" width="1920" height="290" fill="#15803d" />

            {/* Top-center playful info pill inside safe art zone (y=95..170) */}
            <g transform={`translate(960, 128) scale(${0.92 + 0.08 * enter})`}>
              <rect x="-360" y="-44" width="720" height="88" rx="44" fill="rgba(15, 23, 42, 0.82)" stroke="#fde047" strokeWidth="4" />
              <text x="0" y="-6" textAnchor="middle" fill="#fde047" fontSize="21" fontWeight="800">
                {badgeTitle}
              </text>
              <text x="0" y="26" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="900">
                {badgeValue}
              </text>
            </g>

            {/* Left Hero: Friendly Cute T-Rex Dinosaur (inside y=240..810) */}
            <g transform={`translate(620, ${530 + bob * 0.6}) scale(${0.94 + 0.06 * beat})`}>
              {/* Tail */}
              <path d="M -90 60 Q -290 85 -370 -15 Q -260 10 -100 10 Z" fill="url(#dinoBody)" stroke="#065f46" strokeWidth="5" />
              {/* Back legs */}
              <rect x="-75" y="130" width="54" height="125" rx="22" fill="#059669" stroke="#064e3b" strokeWidth="5" />
              <rect x="10" y="130" width="54" height="125" rx="22" fill="#10b981" stroke="#064e3b" strokeWidth="5" />
              {/* Main chubby body */}
              <ellipse cx="-10" cy="40" rx="135" ry="145" fill="url(#dinoBody)" stroke="#065f46" strokeWidth="5" />
              <ellipse cx="28" cy="55" rx="80" ry="105" fill="#a7f3d0" />
              {/* Big friendly head */}
              <g transform="translate(80, -135)">
                <ellipse cx="45" cy="0" rx="135" ry="88" fill="url(#dinoBody)" stroke="#065f46" strokeWidth="5" />
                <ellipse cx="78" cy="28" rx="95" ry="42" fill="#6ee7b7" />
                {/* Cute teeth */}
                <polygon points="35,28 50,48 65,28" fill="#ffffff" />
                <polygon points="75,28 90,48 105,28" fill="#ffffff" />
                <polygon points="115,28 128,45 140,28" fill="#ffffff" />
                {/* Big cheerful eye */}
                <circle cx="20" cy="-22" r="28" fill="#ffffff" stroke="#064e3b" strokeWidth="4" />
                <circle cx="27" cy="-22" r="15" fill="#0f172a" />
                <circle cx="32" cy="-28" r="6" fill="#ffffff" />
                <circle cx="138" cy="-12" r="7" fill="#064e3b" />
              </g>
              {/* Tiny wiggly arms! */}
              <g transform={`translate(105, 8) rotate(${armWave})`}>
                <rect x="0" y="-12" width="66" height="24" rx="12" fill="#6ee7b7" stroke="#065f46" strokeWidth="4" />
                <circle cx="68" cy="-4" r="9" fill="#a7f3d0" stroke="#065f46" strokeWidth="3" />
                <circle cx="66" cy="10" r="9" fill="#a7f3d0" stroke="#065f46" strokeWidth="3" />
              </g>
            </g>

            {/* Right Hero: Sprouty Explorer Mascot (inside y=380..790) */}
            <g transform={`translate(1320, ${595 - bob}) scale(${0.95 + 0.05 * enter})`}>
              {/* Sprout leaves */}
              <path d="M 0 -130 Q -55 -205 -95 -165 Q -55 -105 0 -120 Z" fill="#84cc16" stroke="#3f6212" strokeWidth="4" />
              <path d="M 0 -130 Q 60 -210 100 -160 Q 55 -100 0 -120 Z" fill="#a3e635" stroke="#3f6212" strokeWidth="4" />
              {/* Round cute body */}
              <circle cx="0" cy="-10" r="115" fill="url(#sproutBody)" stroke="#365314" strokeWidth="5" />
              {/* Explorer goggles */}
              <rect x="-82" y="-76" width="164" height="32" rx="14" fill="#92400e" />
              <circle cx="-38" cy="-60" r="24" fill="#e0f2fe" stroke="#b45309" strokeWidth="6" />
              <circle cx="38" cy="-60" r="24" fill="#e0f2fe" stroke="#b45309" strokeWidth="6" />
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
              <path d="M -34 26 Q 0 62 34 26" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
              {/* Golden explorer star badge */}
              <polygon points="48,48 56,66 75,68 60,80 64,98 48,88 32,98 36,80 21,68 40,66" fill="#fde047" stroke="#b45309" strokeWidth="3" />
              {/* Little legs */}
              <rect x="-42" y="96" width="22" height="54" rx="11" fill="#65a30d" stroke="#365314" strokeWidth="4" />
              <rect x="20" y="96" width="22" height="54" rx="11" fill="#65a30d" stroke="#365314" strokeWidth="4" />
            </g>

            {/* Chapter 4 Quiz Countdown Stars OR Finale Space Rocket */}
            {isQuiz ? (
              <g transform="translate(960, 320)">
                {[1, 2, 3].map((num, idx) => {
                  const s = clamp01(sparklePulse + idx * 0.15);
                  return (
                    <g key={num} transform={`translate(${(idx - 1) * 140}, 0) scale(${0.88 + 0.15 * s})`}>
                      <circle r="48" fill="#fde047" stroke="#f59e0b" strokeWidth="5" />
                      <text y="14" textAnchor="middle" fill="#1e1b4b" fontSize="42" fontWeight="900">
                        {num}
                      </text>
                    </g>
                  );
                })}
              </g>
            ) : null}

            {showRocket ? (
              <g transform={`translate(${1560 - (sceneTime * 90) % 240}, ${350 + bob}) rotate(-28)`}>
                <ellipse cx="0" cy="0" rx="74" ry="38" fill="#facc15" stroke="#b45309" strokeWidth="5" />
                <polygon points="56,-26 105,0 56,26" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
                <circle cx="10" cy="0" r="18" fill="#bae6fd" stroke="#0284c7" strokeWidth="5" />
                <polygon points="-68,-14 -120,0 -68,14" fill="#fb923c" opacity={sparklePulse} />
              </g>
            ) : null}
          </svg>
        );
      }}
    />
  );
};

const def: EpisodeDef = {
  id: "e01",
  component: EpisodeE01,
  flags: { progress: true, chapters: true },
};

export default def;

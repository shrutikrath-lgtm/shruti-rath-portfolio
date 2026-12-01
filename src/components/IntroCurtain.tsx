"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OWNER_PROFILE } from "@/data/portfolio";
import { MOTION_TOKENS } from "@/lib/motion/tokens";
import { useIntroState } from "./IntroContext";

interface IntroPixel {
  id: number;
  startX: number;
  startY: number;
  formX: number;
  formY: number;
  disperseX: number;
  disperseY: number;
  size: number;
  color: string;
}

const INTRO_PIXELS: IntroPixel[] = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const startR = 230 + (i % 3) * 45;
  const formR = 72 + (i % 3) * 18;
  const dispR = 380 + (i % 4) * 60;
  const palette = ["#C76B91", "#D99AAF", "#F1A9C5", "#C9B6D0", "#573B4B"];
  return {
    id: i,
    startX: Math.round(Math.cos(angle) * startR),
    startY: Math.round(Math.sin(angle) * startR * 0.68),
    formX: Math.round(Math.cos(angle) * formR),
    formY: Math.round(Math.sin(angle) * formR * 0.62),
    disperseX: Math.round(Math.cos(angle + 0.35) * dispR),
    disperseY: Math.round(Math.sin(angle + 0.35) * dispR * 0.72),
    size: i % 3 === 0 ? 9 : i % 2 === 0 ? 6 : 4,
    color: palette[i % palette.length],
  };
});

export function IntroCurtain() {
  const { introActive, finishIntro } = useIntroState();
  const [phase, setPhase] = useState<"form" | "reveal" | "disperse">("form");

  useEffect(() => {
    if (!introActive) return;

    const isMobile = window.innerWidth < 768;
    const revealAt = isMobile ? 480 : 680;
    const disperseAt = isMobile ? 1550 : 2050;
    const endAt = isMobile ? 2100 : 2680;

    setPhase("form");
    const t1 = window.setTimeout(() => setPhase("reveal"), revealAt);
    const t2 = window.setTimeout(() => setPhase("disperse"), disperseAt);
    const t3 = window.setTimeout(() => finishIntro(), endAt);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [introActive, finishIntro]);

  const letters = OWNER_PROFILE.name.split("");

  return (
    <AnimatePresence>
      {introActive && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.55, ease: MOTION_TOKENS.ease.framerEditorial },
          }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAD9E1] via-[#E5CCD8] to-[#DEC7D9]"
        >
          {/* Glowing abstract pixel formation -> dispersion */}
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0.2, scale: 0.65 }}
              animate={
                phase === "disperse"
                  ? { opacity: 0, scale: 1.45 }
                  : { opacity: 0.85, scale: 1 }
              }
              transition={{ duration: 0.85, ease: MOTION_TOKENS.ease.framerEditorial }}
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(241,169,197,0.55)_0%,rgba(201,182,208,0.35)_52%,transparent_75%)] blur-2xl"
            />

            {INTRO_PIXELS.map((px, idx) => {
              const target =
                phase === "disperse"
                  ? { x: px.disperseX, y: px.disperseY, opacity: 0, scale: 0.7 }
                  : { x: px.formX, y: px.formY, opacity: 0.92, scale: 1 };

              return (
                <motion.span
                  key={px.id}
                  initial={{ x: px.startX, y: px.startY, opacity: 0, scale: 0.4 }}
                  animate={target}
                  transition={{
                    duration: phase === "disperse" ? 0.65 : 0.75,
                    delay: phase === "disperse" ? idx * 0.012 : idx * 0.018,
                    ease: MOTION_TOKENS.ease.framerEditorial,
                  }}
                  style={{
                    width: px.size,
                    height: px.size,
                    backgroundColor: px.color,
                    boxShadow: `0 0 14px ${px.color}`,
                  }}
                  className="absolute rounded-[2px]"
                />
              );
            })}

            {/* Scene 2 & 3: Sequential Name + Tagline Reveal with subtle light sweep */}
            <motion.div
              animate={
                phase === "disperse"
                  ? { opacity: 0, scale: 1.05, y: -10 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: MOTION_TOKENS.ease.framerEditorial }}
              className="relative z-10 flex flex-col items-center px-6 text-center"
            >
              <div className="font-editorial flex flex-wrap justify-center gap-x-[0.06em] text-3xl font-semibold tracking-[0.18em] sm:text-5xl md:text-6xl">
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={
                      phase === "form"
                        ? { opacity: 0, y: 18 }
                        : { opacity: 1, y: 0 }
                    }
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.036,
                      ease: MOTION_TOKENS.ease.framerEditorial,
                    }}
                    className={phase === "reveal" ? "intro-light-sweep" : "text-[#573B4B]"}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={
                  phase === "form"
                    ? { opacity: 0, y: 10 }
                    : { opacity: 1, y: 0 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.45,
                  ease: MOTION_TOKENS.ease.framerEditorial,
                }}
                className="mt-4 text-xs font-medium tracking-[0.24em] text-[#573B4B]/80 uppercase sm:text-sm"
              >
                {OWNER_PROFILE.tagline}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

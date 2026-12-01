"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { OWNER_PROFILE } from "@/data/portfolio";
import { useGSAPAnimations, useMagneticInteraction } from "@/lib/motion/hooks";
import { MOTION_TOKENS } from "@/lib/motion/tokens";
import { useIntroState } from "./IntroContext";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const { heroReady } = useIntroState();
  const primaryBtnRef = useMagneticInteraction<HTMLButtonElement>(0.18);
  const secondaryBtnRef = useMagneticInteraction<HTMLButtonElement>(0.16);

  const heroScopeRef = useGSAPAnimations(
    ({ gsap }) => {
      if (!heroReady) return;

      const tl = gsap.timeline({ defaults: { ease: MOTION_TOKENS.ease.editorial } });

      // 1. HELLO, I'M badge
      tl.fromTo(
        "[data-hero-badge]",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" }
      )
        // 2. SHRUTI RATH letter-by-letter reveal
        .fromTo(
          "[data-hero-char]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.03,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        // 3. Freelance Graphic Designer
        .fromTo(
          "[data-hero-role]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" },
          "-=0.25"
        )
        // 4. Tagline fade-in
        .fromTo(
          "[data-hero-tagline]",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, clearProps: "transform,opacity" },
          "-=0.35"
        )
        // 5. Description & Proof line
        .fromTo(
          "[data-hero-desc]",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        // 6. Action buttons
        .fromTo(
          "[data-hero-ctas]",
          { scale: 0.95, y: 14, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        // Portrait Stage: organic shape first, then portrait scale/fade/blur-to-sharp
        .fromTo(
          "[data-hero-shape]",
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, clearProps: "transform,opacity" },
          0.1
        )
        .fromTo(
          "[data-hero-photo]",
          { y: 20, scale: 0.94, opacity: 0, filter: "blur(8px)" },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            clearProps: "transform,opacity,filter",
          },
          0.25
        )
        .fromTo(
          "[data-hero-sparkle]",
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          0.55
        );

      // Gentle continuous portrait & organic shape floating motion
      gsap.to("[data-hero-float]", {
        y: -7,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: MOTION_TOKENS.ease.gentle,
      });
    },
    [heroReady]
  );

  const nameLetters = OWNER_PROFILE.name.split("");

  return (
    <section
      id="home"
      ref={heroScopeRef}
      className="editorial-grain relative overflow-hidden border-b border-[#573B4B]/12 bg-[#EAD9E1]/32"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-20 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-16 lg:pb-24">
        {/* Left Editorial Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <div
            data-hero-badge
            className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D99AAF]/70 bg-[#FFF9F5]/88 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#573B4B] uppercase shadow-xs backdrop-blur-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C76B91]" aria-hidden="true" />
            <span>HELLO, I&apos;M</span>
            <span className="text-[#C76B91]" aria-hidden="true">
              ·
            </span>
            <span>
              {OWNER_PROFILE.role} — {OWNER_PROFILE.location}
            </span>
          </div>

          <h1
            aria-label={OWNER_PROFILE.name}
            className="font-editorial flex flex-wrap text-[clamp(2.85rem,7.2vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.02em] text-[#573B4B]"
          >
            {nameLetters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                data-hero-char
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          <p
            data-hero-role
            className="mt-3 text-base font-semibold tracking-[0.1em] text-[#29252A] uppercase sm:text-lg"
          >
            {OWNER_PROFILE.role}
          </p>

          <p
            data-hero-tagline
            className="font-editorial mt-5 max-w-2xl text-2xl leading-snug font-normal text-[#29252A] sm:text-3xl lg:text-[2.15rem]"
          >
            {OWNER_PROFILE.tagline}
          </p>

          <p
            data-hero-desc
            className="mt-4 max-w-xl text-base leading-relaxed text-[#573B4B]/82 sm:text-[17px]"
          >
            {OWNER_PROFILE.heroSummary}
          </p>

          <div data-hero-ctas className="mt-8 flex flex-wrap items-center gap-4">
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={() => scrollTo("#works")}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#573B4B] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F5] uppercase shadow-[0_12px_28px_rgba(87,59,75,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#462F3C] hover:shadow-[0_16px_36px_rgba(199,107,145,0.34)]"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              ref={secondaryBtnRef}
              type="button"
              onClick={() => scrollTo("#contact")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C76B91]/55 bg-[#FFF9F5]/92 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#573B4B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#573B4B] hover:bg-[#F1A9C5]/35 hover:shadow-[0_12px_28px_rgba(199,107,145,0.24)]"
            >
              <span>LET&apos;S COLLABORATE</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div
            data-hero-desc
            className="mt-10 w-full max-w-xl border-t border-[#573B4B]/18 pt-5 text-xs font-medium tracking-wide text-[#573B4B]/78 sm:text-sm"
          >
            {OWNER_PROFILE.proofLine}
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[450px]">
            {/* Soft Pink / Lavender ambient glow behind portrait */}
            <div
              data-hero-shape
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(241,169,197,0.58)_0%,rgba(201,182,208,0.42)_55%,transparent_75%)] blur-2xl"
            />

            {/* Organic blush-mauve backdrop shape behind cutout */}
            <div
              data-hero-shape
              data-hero-float
              aria-hidden="true"
              className="absolute inset-x-3 top-6 bottom-0 rounded-[44%_56%_48%_52%/42%_46%_54%_58%] bg-gradient-to-br from-[#F1A9C5] via-[#E5CCD8] to-[#C9B6D0] shadow-[0_24px_64px_rgba(199,107,145,0.34)]"
            />

            {/* Subtle editorial frame line */}
            <div
              data-hero-shape
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-7 top-10 bottom-3 rounded-[48%_52%_44%_56%/44%_52%_48%_56%] border border-[#FFF9F5]/80"
            />

            {/* Delicate sparkle accents */}
            <svg
              data-hero-sparkle
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute top-6 right-5 z-20 text-[#573B4B]/75 drop-shadow-[0_0_8px_rgba(241,169,197,0.75)]"
            >
              <path
                d="M12 2C12.6 7.4 16.6 11.4 22 12C16.6 12.6 12.6 16.6 12 22C11.4 16.6 7.4 12.6 2 12C7.4 11.4 11.4 7.4 12 2Z"
                fill="currentColor"
              />
            </svg>
            <svg
              data-hero-sparkle
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute bottom-16 left-2 z-20 text-[#C76B91]"
            >
              <path
                d="M12 2C12.6 7.4 16.6 11.4 22 12C16.6 12.6 12.6 16.6 12 22C11.4 16.6 7.4 12.6 2 12C7.4 11.4 11.4 7.4 12 2Z"
                fill="currentColor"
              />
            </svg>

            {/* Original Transparent PNG Cutout with subtle gentle float */}
            <div data-hero-photo data-hero-float className="relative z-10 overflow-hidden pt-2">
              <Image
                src={OWNER_PROFILE.portrait.src}
                width={OWNER_PROFILE.portrait.width}
                height={OWNER_PROFILE.portrait.height}
                alt={OWNER_PROFILE.portrait.alt}
                priority
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 400px, 450px"
                className="mx-auto h-auto w-full object-contain object-bottom drop-shadow-[0_16px_30px_rgba(87,59,75,0.18)]"
              />
            </div>

            {/* Minimal floating credential pill */}
            <div
              data-hero-desc
              className="relative z-20 -mt-4 mr-2 ml-auto w-fit rounded-2xl border border-[#D99AAF]/70 bg-[#FFF9F5]/95 px-4 py-2.5 shadow-[0_12px_30px_rgba(87,59,75,0.14)] backdrop-blur-sm"
            >
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#6E656A] uppercase">
                Freelance · Agency
              </p>
              <p className="font-editorial text-sm font-medium text-[#573B4B]">
                20+ Brand &amp; Campaign Collaborations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { OWNER_PROFILE } from "@/data/portfolio";
import { useGSAPAnimations, useTextReveal } from "@/lib/motion/hooks";
import { MOTION_TOKENS } from "@/lib/motion/tokens";

function ToolBrandIcon({ toolId }: { toolId: string }) {
  switch (toolId) {
    case "photoshop":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#001E36" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="20"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-0.5"
          >
            Ps
          </text>
        </svg>
      );
    case "illustrator":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#330000" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#FF9A00"
            fontSize="20"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-0.5"
          >
            Ai
          </text>
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#3D8BFF" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="24" fill="url(#canvaGrad)" />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12.5"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="Georgia, serif"
          >
            Canva
          </text>
        </svg>
      );
    case "coreldraw":
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-[11px] border border-[#573B4B]/10 bg-white p-1 shadow-2xs">
          {/* Authentic official CorelDRAW Graphics Suite application logo */}
          <img
            src="/icons/coreldraw-cdgs.png"
            alt="CorelDRAW"
            width={49}
            height={64}
            className="h-full w-auto object-contain"
            loading="lazy"
          />
        </div>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#573B4B" />
          <path
            d="M24 11C24.9 18 30 23.1 37 24C30 24.9 24.9 30 24 37C23.1 30 18 24.9 11 24C18 23.1 23.1 18 24 11Z"
            fill="#F4C9D6"
          />
          <circle cx="33.5" cy="14.5" r="2" fill="#EAE2F4" />
        </svg>
      );
  }
}

export function CapabilitiesAndToolsSection() {
  const headerRef = useTextReveal({ scrollTriggered: true });

  const gridScopeRef = useGSAPAnimations(({ gsap }) => {
    gsap.from("[data-cap-card]", {
      y: 22,
      opacity: 0,
      duration: 0.6,
      stagger: 0.06,
      ease: MOTION_TOKENS.ease.editorial,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "[data-cap-grid]",
        start: MOTION_TOKENS.scrollTrigger.defaultStart,
        once: true,
      },
    });

    gsap.from("[data-tool-card]", {
      y: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: MOTION_TOKENS.ease.editorial,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "[data-tools-grid]",
        start: MOTION_TOKENS.scrollTrigger.defaultStart,
        once: true,
      },
    });
  }, []);

  return (
    <section
      id="skills"
      ref={gridScopeRef}
      className="relative border-b border-[#573B4B]/12 bg-[#FFF9F5]/46 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Experience & Design Approach */}
        <div ref={headerRef} className="max-w-2xl">
          <p
            data-reveal-line
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C76B91] uppercase"
          >
            <span aria-hidden="true" className="text-[10px]">✦</span>
            <span>Experience &amp; Design Approach</span>
          </p>
          <h2
            data-reveal-line
            className="font-editorial mt-3 text-3xl leading-tight font-medium text-[#573B4B] sm:text-4xl"
          >
            Crafted visual systems built on clarity, rhythm, and purpose.
          </h2>
        </div>

        <div
          data-cap-grid
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {OWNER_PROFILE.capabilities.map((cap, index) => (
            <div
              key={cap.title}
              data-cap-card
              className="group rounded-2xl border border-[#D99AAF]/45 bg-white/92 p-6 shadow-[0_8px_22px_rgba(87,59,75,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C76B91] hover:shadow-[0_16px_34px_rgba(199,107,145,0.22)]"
            >
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C76B91]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-editorial mt-2 text-xl font-medium text-[#573B4B]">
                {cap.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6E656A]">{cap.detail}</p>
            </div>
          ))}
        </div>

        {/* Creative Tools & Software Showcase */}
        <div className="mt-20 border-t border-[#573B4B]/12 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C76B91] uppercase">
                <span aria-hidden="true" className="text-[10px]">✦</span>
                <span>Creative Tools &amp; Software</span>
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-medium text-[#573B4B] sm:text-3xl">
                Design suite &amp; production stack
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#573B4B]/78">
              Industry-standard graphic design, vector branding, print layout, and creative workflow tools.
            </p>
          </div>

          <div
            data-tools-grid
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {OWNER_PROFILE.tools.map((tool) => (
              <div
                key={tool.id}
                data-tool-card
                className="group flex flex-col items-start rounded-2xl border border-[#D99AAF]/60 bg-white/92 p-5 shadow-[0_8px_22px_rgba(87,59,75,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C76B91] hover:bg-[#FFF9F5] hover:shadow-[0_16px_34px_rgba(199,107,145,0.24)]"
              >
                <div className="transition-transform duration-300 group-hover:scale-105">
                  <ToolBrandIcon toolId={tool.id} />
                </div>
                <h4 className="mt-4 text-base font-semibold text-[#29252A]">{tool.name}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[#6E656A]">{tool.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

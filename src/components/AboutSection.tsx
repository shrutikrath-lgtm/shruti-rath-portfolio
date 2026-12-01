"use client";

import { OWNER_PROFILE } from "@/data/portfolio";
import { useScrollAnimation, useTextReveal } from "@/lib/motion/hooks";

export function AboutSection() {
  const headingRef = useTextReveal({ scrollTriggered: true });
  const cardsRef = useScrollAnimation({ y: 24 });

  return (
    <section
      id="about"
      className="relative border-b border-[#573B4B]/12 bg-[#FFF9F5]/48 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Heading & Credentials */}
          <div ref={headingRef} className="lg:col-span-5">
            <p
              data-reveal-line
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C76B91] uppercase"
            >
              <span aria-hidden="true" className="text-[10px]">✦</span>
              <span>About Me</span>
            </p>
            <h2
              data-reveal-line
              className="font-editorial mt-3 text-3xl leading-[1.15] font-medium text-[#573B4B] sm:text-4xl lg:text-[2.75rem]"
            >
              {OWNER_PROFILE.aboutHeading}
            </h2>

            <div data-reveal-line className="mt-8 grid grid-cols-2 gap-3.5">
              {OWNER_PROFILE.credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="rounded-2xl border border-[#D99AAF]/65 bg-white/92 p-4 shadow-[0_8px_20px_rgba(87,59,75,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C76B91] hover:shadow-[0_14px_30px_rgba(199,107,145,0.22)]"
                >
                  <p className="font-editorial text-lg font-medium text-[#573B4B] sm:text-xl">
                    {cred.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#6E656A]">{cred.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bio & Expertise Tags */}
          <div ref={cardsRef} className="flex flex-col justify-between lg:col-span-7">
            <div className="rounded-3xl border border-[#D99AAF]/55 bg-white/92 p-7 shadow-[0_14px_36px_rgba(87,59,75,0.07)] sm:p-9">
              <p className="text-base leading-[1.85] text-[#29252A] sm:text-lg">
                {OWNER_PROFILE.aboutCopy}
              </p>

              <div className="mt-8 border-t border-[#573B4B]/12 pt-6">
                <p className="mb-3.5 text-xs font-semibold tracking-[0.2em] text-[#573B4B] uppercase">
                  Core Expertise
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {OWNER_PROFILE.expertiseTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D99AAF]/75 bg-[#FFF9F5] px-4 py-1.5 text-xs font-medium text-[#573B4B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C76B91] hover:bg-[#F1A9C5]/35 hover:shadow-[0_6px_16px_rgba(199,107,145,0.18)] sm:text-[13px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

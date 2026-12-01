"use client";

import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { OWNER_PROFILE } from "@/data/portfolio";
import { useScrollAnimation, useTextReveal } from "@/lib/motion/hooks";
import { useSmoothScroll } from "./SmoothScrollProvider";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactSection() {
  const headingRef = useTextReveal({ scrollTriggered: true });
  const cardsRef = useScrollAnimation({ y: 20 });

  return (
    <section
      id="contact"
      className="editorial-grain relative overflow-hidden bg-[#EAD9E1]/32 py-20 sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-[36px] border border-[#D99AAF]/75 bg-white/94 p-8 shadow-[0_24px_60px_rgba(87,59,75,0.14)] sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div ref={headingRef} className="lg:col-span-7">
              <p
                data-reveal-line
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C76B91] uppercase"
              >
                <span aria-hidden="true" className="text-[10px]">✦</span>
                <span>Freelance Collaborations &amp; Agency Inquiries</span>
              </p>
              <h2
                data-reveal-line
                className="font-editorial mt-3 text-3xl leading-[1.12] font-medium text-[#573B4B] sm:text-4xl lg:text-5xl"
              >
                LET&apos;S CREATE SOMETHING BEAUTIFUL TOGETHER.
              </h2>
              <p
                data-reveal-line
                className="mt-4 max-w-xl text-base leading-relaxed text-[#8B8588] sm:text-lg"
              >
                Have a project in mind? Let&apos;s collaborate and turn your ideas into meaningful
                visual experiences.
              </p>

              <div data-reveal-line className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href={OWNER_PROFILE.contact.emailHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#573B4B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F5] uppercase shadow-[0_12px_24px_rgba(87,59,75,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#462F3C]"
                >
                  <span>Start a Freelance Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={OWNER_PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D99AAF] bg-[#FFF9F5] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#573B4B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4C9D6]/40"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div ref={cardsRef} className="flex flex-col gap-3.5 lg:col-span-5">
              <a
                href={OWNER_PROFILE.contact.emailHref}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F4C9D6] bg-[#FFF9F5] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D99AAF] hover:bg-[#F4C9D6]/25 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#573B4B] shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B8588] uppercase">
                      Email
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#573B4B] sm:text-base">
                      {OWNER_PROFILE.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8B8588] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#573B4B]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={OWNER_PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F4C9D6] bg-[#FFF9F5] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D99AAF] hover:bg-[#F4C9D6]/25 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#573B4B] shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B8588] uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#573B4B] sm:text-base">
                      {OWNER_PROFILE.contact.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8B8588] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#573B4B]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={OWNER_PROFILE.contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#F4C9D6] bg-[#FFF9F5] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D99AAF] hover:bg-[#F4C9D6]/25 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#573B4B] shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B8588] uppercase">
                      Instagram
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#573B4B] sm:text-base">
                      {OWNER_PROFILE.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#8B8588] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#573B4B]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-[#573B4B]/14 bg-[#E5CCD8]/78 py-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
        <div>
          <p className="font-editorial text-xl font-medium tracking-[0.14em] text-[#573B4B]">
            {OWNER_PROFILE.name}
          </p>
          <p className="mt-1 text-xs font-medium tracking-wider text-[#8B8588] uppercase">
            {OWNER_PROFILE.role} · {OWNER_PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
          {[
            { label: "Home", href: "#home" },
            { label: "About", href: "#about" },
            { label: "Works", href: "#works" },
            { label: "Skills", href: "#skills" },
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="font-medium text-[#573B4B]/80 transition-colors hover:text-[#573B4B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={OWNER_PROFILE.contact.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#573B4B] underline-offset-4 hover:underline"
          >
            {OWNER_PROFILE.contact.instagramHandle}
          </a>
          <span className="text-[#D99AAF]" aria-hidden="true">
            ·
          </span>
          <a
            href={OWNER_PROFILE.contact.emailHref}
            className="text-xs font-medium text-[#573B4B] underline-offset-4 hover:underline"
          >
            {OWNER_PROFILE.contact.email}
          </a>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#573B4B]/20 bg-white text-[#573B4B] transition-transform hover:-translate-y-0.5 hover:bg-[#F4C9D6]/40"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#573B4B]/10 px-5 pt-6 text-xs text-[#8B8588] sm:px-8 lg:px-12">
        © {new Date().getFullYear()} Shruti Rath. All original portfolio designs preserved faithfully.
      </div>
    </footer>
  );
}

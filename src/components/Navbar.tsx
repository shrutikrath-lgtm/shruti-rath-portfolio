"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { OWNER_PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "works", label: "Works", href: "#works" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#573B4B]/14 bg-[#FFF9F5]/85 shadow-[0_10px_32px_rgba(87,59,75,0.1)] backdrop-blur-md"
          : "border-b border-[#573B4B]/8 bg-[#EAD9E1]/68 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Editorial wordmark only — no logo or monogram mark */}
        <div className="flex items-center gap-3.5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home", "home");
            }}
            className="font-editorial text-lg font-medium tracking-[0.14em] text-[#573B4B] transition-opacity hover:opacity-80 sm:text-xl"
          >
            {OWNER_PROFILE.name}
          </a>

          <span className="hidden items-center gap-1.5 rounded-full border border-[#C76B91]/40 bg-[#FFF9F5]/85 px-3 py-1 text-[11px] font-medium tracking-wide text-[#573B4B] md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C76B91]" aria-hidden="true" />
            {OWNER_PROFILE.availability}
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  className={`group relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? "text-[#573B4B]" : "text-[#573B4B]/72 hover:text-[#573B4B]"
                  }`}
                >
                  {item.label}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#C76B91]/65 transition-transform duration-300 group-hover:scale-x-100"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#C76B91]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#573B4B]/15 bg-white text-[#573B4B] transition-colors hover:bg-[#F4C9D6]/30 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#573B4B]/10 bg-[#FFF9F5] md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E8A9BE]/60 bg-[#F4C9D6]/35 px-3 py-1 text-xs font-medium text-[#573B4B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D99AAF]" aria-hidden="true" />
                {OWNER_PROFILE.availability}
              </div>
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href, item.id);
                    }}
                    className={`rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#F4C9D6]/35 text-[#573B4B]"
                        : "text-[#29252A] hover:bg-[#F4C9D6]/20"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

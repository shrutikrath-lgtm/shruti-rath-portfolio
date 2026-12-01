"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Layers } from "lucide-react";
import { PortfolioProject } from "@/data/portfolio";
import { useReducedMotionPreference } from "@/lib/motion/hooks";
import { MultiImageFanStage } from "./MultiImageFanStage";

interface InteriorCarouselCardProps {
  project: PortfolioProject;
  carouselLabel: string;
  onOpenLightbox: (project: PortfolioProject, initialIndex: number) => void;
}

export function InteriorCarouselCard({
  project,
  carouselLabel,
  onOpenLightbox,
}: InteriorCarouselCardProps) {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTapFanned, setIsTapFanned] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reduced = useReducedMotionPreference();
  const total = project.images.length;
  const current = project.images[index];

  useEffect(() => {
    const checkTouchOrNarrow = () => {
      setIsCoarse(
        window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768
      );
    };
    checkTouchOrNarrow();
    window.addEventListener("resize", checkTouchOrNarrow, { passive: true });
    return () => window.removeEventListener("resize", checkTouchOrNarrow);
  }, []);

  const isExpanded = !reduced && (isCoarse ? isTapFanned : isHovered);

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + total) % total);
  };

  const handleNext = () => goTo(index + 1);
  const handlePrev = () => goTo(index - 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || isExpanded) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#573B4B]/12 bg-white/95 shadow-[0_12px_32px_rgba(87,59,75,0.06)] backdrop-blur-[2px] transition-all duration-500 hover:-translate-y-1 hover:border-[#E8A9BE] hover:shadow-[0_22px_50px_rgba(217,154,175,0.24)]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }}
    >
      {/* Top Carousel Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#573B4B]/10 bg-[#FFF9F5]/90 px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-[#F4C9D6]/60 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#573B4B] uppercase">
            {carouselLabel}
          </span>
          <span className="text-xs font-medium text-[#8B8588]">{total} Connected Slides</span>
        </div>

        <div className="flex items-center gap-2.5">
          {isCoarse && !reduced && (
            <button
              type="button"
              onClick={() => setIsTapFanned((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                isTapFanned
                  ? "border-[#573B4B] bg-[#573B4B] text-white"
                  : "border-[#E8A9BE] bg-white text-[#573B4B]"
              }`}
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              {isTapFanned ? "Collapse" : `Fan ${total}`}
            </button>
          )}
          <span className="font-mono text-xs font-semibold tracking-wider text-[#573B4B]">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Interactive Stage: Hover fans all N slides dynamically; Click opens Lightbox */}
      <div
        className="relative bg-[#F7F1EB]"
        onMouseEnter={() => {
          if (!isCoarse) setIsHovered(true);
        }}
        onMouseLeave={() => {
          if (!isCoarse) setIsHovered(false);
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <MultiImageFanStage
          images={project.images}
          projectTitle={project.title}
          activeIndex={index}
          isExpanded={isExpanded}
          onSelectSlide={(slideIdx) => onOpenLightbox(project, slideIdx)}
          aspectRatio={`${current.width} / ${current.height}`}
          backgroundColor="#F7F1EB"
        />

        {/* Prev / Next Controls (always high priority z-30 and never blocked) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label={`Previous slide in ${project.title}`}
          className="absolute top-1/2 left-3 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#573B4B]/15 bg-white/92 text-[#573B4B] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#F4C9D6]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label={`Next slide in ${project.title}`}
          className="absolute top-1/2 right-3 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#573B4B]/15 bg-white/92 text-[#573B4B] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#F4C9D6]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Subtle status pill */}
        <span className="pointer-events-none absolute right-3.5 bottom-3.5 z-30 inline-flex items-center gap-1.5 rounded-full bg-[#29252A]/82 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-opacity duration-300">
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          {isExpanded ? `Click any of ${total} slides` : "Hover to fan · Click to open"}
        </span>
      </div>

      {/* Pagination Dots & Caption */}
      <div className="flex flex-col gap-3 border-t border-[#573B4B]/10 bg-white px-5 py-5 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={`${project.title} slides`}
          >
            {project.images.map((slide, idx) => {
              const active = idx === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to slide ${idx + 1} of ${total}`}
                  onClick={() => goTo(idx)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    active ? "w-7 bg-[#573B4B]" : "w-2 bg-[#E8A9BE]/65 hover:bg-[#D99AAF]"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-[11px] font-medium text-[#8B8588]">
            {isCoarse ? "Swipe or tap Fan" : `Hover fans all ${total} slides`}
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D99AAF] uppercase">
            {project.client ?? project.categoryLabel}
          </p>
          <h4 className="font-editorial mt-1 text-xl font-medium text-[#573B4B] transition-transform duration-300 group-hover:translate-x-0.5">
            {project.title}
          </h4>
          {current.caption && (
            <p className="mt-1 text-xs font-medium text-[#573B4B]/80">{current.caption}</p>
          )}
          <p className="mt-2 text-sm leading-relaxed text-[#8B8588]">{project.description}</p>
        </div>
      </div>
    </article>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Expand, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { CategoryId, PORTFOLIO_CATEGORIES, PortfolioProject } from "@/data/portfolio";
import { useGSAPAnimations, useReducedMotionPreference } from "@/lib/motion/hooks";
import { MOTION_TOKENS } from "@/lib/motion/tokens";
import { InteriorCarouselCard } from "./InteriorCarouselCard";
import { MultiImageFanStage } from "./MultiImageFanStage";
import { ProjectLightbox } from "./ProjectLightbox";

function SingleArtworkCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject, initialIndex: number) => void;
}) {
  const lead = project.images[0];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const reduced = useReducedMotionPreference();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      data-work-card
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#573B4B]/12 bg-white/95 shadow-[0_10px_28px_rgba(87,59,75,0.05)] backdrop-blur-[2px] transition-all duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#E8A9BE] hover:shadow-[0_22px_48px_rgba(217,154,175,0.22)]"
    >
      {/* Single-image depth & zoom preview */}
      <button
        type="button"
        onClick={() => onOpen(project, 0)}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        className="relative block w-full cursor-zoom-in overflow-hidden bg-[#FFF9F5] text-left focus-visible:outline-offset-[-4px]"
        style={{ perspective: "1000px" }}
        aria-label={`Open ${project.title} full view`}
      >
        <div
          className="relative w-full overflow-hidden transition-transform duration-300 ease-out"
          style={{
            aspectRatio: `${lead.width} / ${lead.height}`,
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          }}
        >
          <Image
            src={lead.src}
            width={lead.width}
            height={lead.height}
            alt={lead.alt}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-contain transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#29252A]/85 via-[#29252A]/25 to-transparent p-5 opacity-0 transition-opacity duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <div className="translate-y-3 transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#F4C9D6] uppercase">
                {project.categoryLabel}
              </span>
              <p className="font-editorial mt-1 text-xl font-medium text-white">
                {project.title}
              </p>
              <div className="mt-3 h-[2px] w-0 bg-[#E8A9BE] transition-all duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-16 group-focus-visible:w-16" />
            </div>
          </div>

          <span className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#573B4B] shadow-sm backdrop-blur-sm">
            <Expand className="h-3.5 w-3.5 text-[#D99AAF]" aria-hidden="true" />
            Inspect
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#D99AAF] uppercase">
              {project.categoryLabel}
            </span>
            <span className="text-[11px] font-medium text-[#8B8588]">{project.projectType}</span>
          </div>
          <h4 className="font-editorial mt-1.5 text-xl font-medium text-[#573B4B]">
            {project.title}
          </h4>
          {project.client && (
            <p className="mt-1 text-xs font-medium text-[#573B4B]/75">{project.client}</p>
          )}
          <p className="mt-2.5 text-sm leading-relaxed text-[#8B8588]">{project.description}</p>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project, 0)}
          className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#573B4B] uppercase transition-colors hover:text-[#D99AAF]"
        >
          <span>View Full Artwork</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

function MultiImageArtworkCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject, initialIndex: number) => void;
}) {
  const lead = project.images[0];
  const [isHovered, setIsHovered] = useState(false);
  const [isTapFanned, setIsTapFanned] = useState(false);
  const [isCoarse, setIsCoarse] = useState(false);
  const reduced = useReducedMotionPreference();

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
  const total = project.images.length;

  return (
    <article
      data-work-card
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#573B4B]/12 bg-white/95 shadow-[0_10px_28px_rgba(87,59,75,0.05)] backdrop-blur-[2px] transition-all duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#E8A9BE] hover:shadow-[0_22px_48px_rgba(217,154,175,0.22)]"
    >
      {/* Dynamic N-image hover expansion stage */}
      <div
        className="relative"
        onMouseEnter={() => {
          if (!isCoarse) setIsHovered(true);
        }}
        onMouseLeave={() => {
          if (!isCoarse) setIsHovered(false);
        }}
      >
        <MultiImageFanStage
          images={project.images}
          projectTitle={project.title}
          activeIndex={0}
          isExpanded={isExpanded}
          onSelectSlide={(idx) => onOpen(project, idx)}
          aspectRatio={`${lead.width} / ${lead.height}`}
          backgroundColor="#FFF9F5"
        />

        {/* Multi-creative Count / Tap-to-Fan Control */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 z-30 flex items-center gap-2">
          {isCoarse && !reduced && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsTapFanned((prev) => !prev);
              }}
              className={`pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-sm transition-colors ${
                isTapFanned
                  ? "border-[#573B4B] bg-[#573B4B] text-white"
                  : "border-[#E8A9BE] bg-white/95 text-[#573B4B]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {isTapFanned ? "Collapse" : `Fan ${total}`}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#573B4B] shadow-sm backdrop-blur-sm">
            <Layers className="h-3.5 w-3.5 text-[#D99AAF]" aria-hidden="true" />
            {total} Creatives
          </span>
        </div>

        {/* Bottom hover label hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 z-30 rounded-full bg-[#29252A]/78 px-3 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
        >
          Click any visual to inspect
        </div>
      </div>

      {/* Coordinated Thumbnails Strip */}
      <div className="flex items-center justify-between gap-3 border-t border-[#573B4B]/10 bg-[#FFF9F5]/90 px-4 py-2.5">
        <span className="text-[11px] font-medium text-[#8B8588]">
          {isCoarse
            ? `${total} coordinated brand visuals`
            : `Hover expands all ${total} brand visuals`}
        </span>
        <div className="flex items-center gap-1.5">
          {project.images.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => onOpen(project, idx)}
              aria-label={`Open ${project.title} creative ${idx + 1}`}
              className="relative h-9 w-9 cursor-pointer overflow-hidden rounded-lg border border-[#573B4B]/15 bg-white transition-transform hover:scale-105"
            >
              <Image
                src={img.src}
                width={img.width}
                height={img.height}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Card Footer */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#D99AAF] uppercase">
              {project.categoryLabel}
            </span>
            <span className="text-[11px] font-medium text-[#8B8588]">{project.projectType}</span>
          </div>
          <h4 className="font-editorial mt-1.5 text-xl font-medium text-[#573B4B] transition-transform duration-300 group-hover:translate-x-0.5">
            {project.title}
          </h4>
          {project.client && (
            <p className="mt-1 text-xs font-medium text-[#573B4B]/75">{project.client}</p>
          )}
          <p className="mt-2.5 text-sm leading-relaxed text-[#8B8588]">{project.description}</p>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project, 0)}
          className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#573B4B] uppercase transition-colors hover:text-[#D99AAF]"
        >
          <span>View All {total} Creatives</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

function ArtworkProjectCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject, initialIndex: number) => void;
}) {
  if (project.images.length > 1) {
    return <MultiImageArtworkCard project={project} onOpen={onOpen} />;
  }
  return <SingleArtworkCard project={project} onOpen={onOpen} />;
}

export function WorksSection() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategoryId>("all");
  const [lightboxState, setLightboxState] = useState<{
    project: PortfolioProject | null;
    index: number;
  }>({ project: null, index: 0 });

  const scopeRef = useGSAPAnimations(({ gsap }) => {
    const headers = document.querySelectorAll("[data-category-header]");
    headers.forEach((header) => {
      gsap.from(header, {
        x: -18,
        opacity: 0,
        duration: MOTION_TOKENS.duration.sectionHeading,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: header,
          start: MOTION_TOKENS.scrollTrigger.headingStart,
          once: true,
        },
      });
    });

    const cards = document.querySelectorAll("[data-work-card]");
    cards.forEach((card) => {
      gsap.from(card, {
        clipPath: "inset(6% 0% 6% 0% round 24px)",
        y: 20,
        opacity: 0,
        duration: MOTION_TOKENS.duration.imageReveal,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: "clipPath,transform,opacity",
        scrollTrigger: {
          trigger: card,
          start: MOTION_TOKENS.scrollTrigger.defaultStart,
          once: true,
        },
      });
    });
  }, [selectedCategory]);

  const visibleCategories =
    selectedCategory === "all"
      ? PORTFOLIO_CATEGORIES
      : PORTFOLIO_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="works"
      ref={scopeRef}
      className="relative border-b border-[#573B4B]/12 bg-[#EAD9E1]/22 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Intro & Category Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#573B4B]/14 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#C76B91] uppercase">
              <span aria-hidden="true" className="text-[10px]">✦</span>
              <span>Selected Works</span>
            </p>
            <h2 className="font-editorial mt-3 text-3xl leading-tight font-medium text-[#573B4B] sm:text-4xl lg:text-[2.75rem]">
              Original client &amp; campaign projects across four design disciplines.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                selectedCategory === "all"
                  ? "text-[#FFF9F5]"
                  : "border border-[#573B4B]/15 bg-[#FFF9F5] text-[#573B4B] hover:bg-[#F4C9D6]/35"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="works-filter-pill"
                  className="absolute inset-0 rounded-full bg-[#573B4B]"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
              <span className="relative z-10">All (4)</span>
            </button>

            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    active
                      ? "text-[#FFF9F5]"
                      : "border border-[#573B4B]/15 bg-[#FFF9F5] text-[#573B4B] hover:bg-[#F4C9D6]/35"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="works-filter-pill"
                      className="absolute inset-0 rounded-full bg-[#573B4B]"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {cat.number}. {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Four Categories */}
        <div className="mt-14 space-y-24">
          {visibleCategories.map((category) => (
            <div key={category.id} id={`category-${category.id}`}>
              <div
                data-category-header
                className="mb-9 flex flex-col justify-between gap-4 border-b border-[#573B4B]/10 pb-6 md:flex-row md:items-end"
              >
                <div>
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#D99AAF] uppercase">
                    {category.number} · {category.subtitle}
                  </span>
                  <h3 className="font-editorial mt-2 text-2xl font-medium text-[#573B4B] sm:text-3xl">
                    {category.number}. {category.title}
                  </h3>
                </div>
                <p className="max-w-lg text-sm leading-relaxed text-[#8B8588]">
                  {category.description}
                </p>
              </div>

              {category.id === "interior-design" ? (
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
                  {category.projects.map((project, idx) => (
                    <InteriorCarouselCard
                      key={project.id}
                      project={project}
                      carouselLabel={`Carousel 0${idx + 1}`}
                      onOpenLightbox={(proj, slideIdx) =>
                        setLightboxState({ project: proj, index: slideIdx })
                      }
                    />
                  ))}
                </div>
              ) : category.id === "brand-identity" ? (
                <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
                  {category.projects.map((project) => (
                    <ArtworkProjectCard
                      key={project.id}
                      project={project}
                      onOpen={(proj, slideIdx) =>
                        setLightboxState({ project: proj, index: slideIdx })
                      }
                    />
                  ))}
                </div>
              ) : category.id === "real-estate" ? (
                <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-3">
                  {category.projects.map((project) => (
                    <ArtworkProjectCard
                      key={project.id}
                      project={project}
                      onOpen={(proj, slideIdx) =>
                        setLightboxState({ project: proj, index: slideIdx })
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-2 lg:grid-cols-4">
                  {category.projects.map((project) => (
                    <ArtworkProjectCard
                      key={project.id}
                      project={project}
                      onOpen={(proj, slideIdx) =>
                        setLightboxState({ project: proj, index: slideIdx })
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <ProjectLightbox
        project={lightboxState.project}
        initialIndex={lightboxState.index}
        onClose={() => setLightboxState({ project: null, index: 0 })}
      />
    </section>
  );
}

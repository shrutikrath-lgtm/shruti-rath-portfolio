"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PortfolioProject } from "@/data/portfolio";
import { MOTION_TOKENS } from "@/lib/motion/tokens";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  initialIndex?: number;
  onClose: () => void;
}

export function ProjectLightbox({
  project,
  initialIndex = 0,
  onClose,
}: ProjectLightboxProps) {
  const [slideIndex, setSlideIndex] = useState(initialIndex);
  const [mounted, setMounted] = useState(false);
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setSlideIndex(initialIndex);
  }, [project, initialIndex]);

  useEffect(() => {
    if (!project) return;
    lockScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && project.images.length > 1) {
        setSlideIndex((prev) => (prev + 1) % project.images.length);
      } else if (e.key === "ArrowLeft" && project.images.length > 1) {
        setSlideIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll();
    };
  }, [project, lockScroll, unlockScroll, onClose]);

  const current = project ? project.images[slideIndex] ?? project.images[0] : null;
  const total = project?.images.length ?? 0;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29252A]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.35, ease: MOTION_TOKENS.ease.framerEditorial }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#FFF9F5] shadow-2xl lg:flex-row"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#573B4B]/15 bg-white/95 text-[#573B4B] shadow-md transition-colors hover:bg-[#F4C9D6]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Original Artwork Stage — never cropped */}
            <div className="relative flex flex-1 items-center justify-center bg-[#29252A] p-4 sm:p-6">
              <Image
                src={current.src}
                width={current.width}
                height={current.height}
                alt={current.alt}
                sizes="(max-width: 1024px) 95vw, 65vw"
                className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain lg:max-h-[82vh]"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#573B4B] shadow-md transition-transform hover:scale-105 hover:bg-[#F4C9D6]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % total)}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#573B4B] shadow-md transition-transform hover:scale-105 hover:bg-[#F4C9D6]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Project Details Sidebar */}
            <div className="flex w-full shrink-0 flex-col justify-between overflow-y-auto bg-[#FFF9F5] p-6 sm:p-8 lg:w-88">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className="rounded-full bg-[#F4C9D6]/60 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#573B4B] uppercase">
                    {project.categoryLabel}
                  </span>
                  {total > 1 && (
                    <span className="font-mono text-xs font-semibold text-[#8B8588]">
                      {String(slideIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                  )}
                </div>

                <h3 className="font-editorial mt-4 text-2xl font-medium text-[#573B4B]">
                  {project.title}
                </h3>

                {current.caption && (
                  <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#D99AAF] uppercase">
                    {current.caption}
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#29252A]/85">
                  {project.description}
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-[#573B4B]/12 pt-5 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="font-medium text-[#8B8588]">Format</dt>
                    <dd className="text-right font-semibold text-[#573B4B]">
                      {project.projectType}
                    </dd>
                  </div>
                  {project.client && (
                    <div className="flex justify-between gap-3">
                      <dt className="font-medium text-[#8B8588]">Brand / Client</dt>
                      <dd className="text-right font-semibold text-[#573B4B]">{project.client}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <dt className="font-medium text-[#8B8588]">Original Resolution</dt>
                    <dd className="font-mono text-[#573B4B]">
                      {current.width} × {current.height}
                    </dd>
                  </div>
                </dl>

                {total > 1 && (
                  <div className="mt-6 border-t border-[#573B4B]/12 pt-5">
                    <p className="mb-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#8B8588] uppercase">
                      All {total} Creatives in This Project
                    </p>
                    <div className="grid grid-cols-5 gap-2">
                      {project.images.map((img, idx) => (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          aria-label={`View creative ${idx + 1}`}
                          className={`relative overflow-hidden rounded-lg border-2 transition-all ${
                            idx === slideIndex
                              ? "border-[#573B4B] ring-2 ring-[#F4C9D6]"
                              : "border-transparent opacity-65 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={img.src}
                            width={img.width}
                            height={img.height}
                            alt=""
                            className="aspect-square h-auto w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full cursor-pointer rounded-full border border-[#573B4B]/20 bg-white py-2.5 text-xs font-semibold tracking-[0.16em] text-[#573B4B] uppercase transition-colors hover:bg-[#F4C9D6]/40"
              >
                Back to Portfolio
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

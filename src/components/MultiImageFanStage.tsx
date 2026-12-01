"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArtworkImage } from "@/data/portfolio";

interface MultiImageFanStageProps {
  images: ArtworkImage[];
  projectTitle: string;
  activeIndex: number;
  isExpanded: boolean;
  onSelectSlide: (slideIndex: number) => void;
  /** Render style for the resting primary image */
  aspectRatio: string;
  backgroundColor?: string;
}

/**
 * Dynamically fans out N project images (2, 3, 5, or any count) into an
 * artistic layered composition on hover/tap-preview without clipping or hiding artwork.
 */
export function MultiImageFanStage({
  images,
  projectTitle,
  activeIndex,
  isExpanded,
  onSelectSlide,
  aspectRatio,
  backgroundColor = "#FFF9F5",
}: MultiImageFanStageProps) {
  const total = images.length;
  const activeImage = images[activeIndex] ?? images[0];

  // Dynamic card sizing & horizontal spread computed from actual image count
  const fanWidthPct =
    total <= 2 ? 54 : total === 3 ? 42 : total === 4 ? 38 : Math.max(31, Math.round(168 / total));
  const maxTranslatePct = total <= 2 ? 41 : total === 3 ? 64 : total === 4 ? 76 : 88;
  const maxRotationDeg = total <= 2 ? 6.5 : 8;

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{ aspectRatio, backgroundColor, perspective: "1200px" }}
    >
      {/* Subtle generative blush aura behind fanned composition */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(244,201,214,0.34),rgba(234,226,244,0.22)_52%,transparent_80%)]"
      />

      {/* Resting Main Preview — softly recedes while staying grounded when fanned */}
      <motion.div
        animate={{
          opacity: isExpanded ? 0.12 : 1,
          scale: isExpanded ? 0.94 : 1,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <button
          type="button"
          onClick={() => onSelectSlide(activeIndex)}
          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-offset-[-4px]"
          aria-label={`Open ${projectTitle} full view`}
        >
          <Image
            src={activeImage.src}
            width={activeImage.width}
            height={activeImage.height}
            alt={activeImage.alt}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-contain"
          />
        </button>
      </motion.div>

      {/* Dynamic Staggered Multi-Image Fan Overlay (all N images emerge simultaneously) */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${
          isExpanded ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {images.map((img, i) => {
          const t = total === 1 ? 0 : (i / (total - 1)) * 2 - 1; // -1 .. +1
          const xOffsetPct = t * maxTranslatePct;
          const arcY = total <= 2 ? t * -10 : (t * t - 0.45) * 26;
          const rotateDeg = t * maxRotationDeg;
          const centerDepth = 1 - Math.abs(t) * 0.08;
          const zIndex = isExpanded ? 10 + (total - Math.round(Math.abs(t) * total)) : 1;

          return (
            <motion.button
              key={img.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectSlide(i);
              }}
              aria-label={`Open ${projectTitle} — ${img.caption ?? `Image ${i + 1} of ${total}`}`}
              initial={false}
              animate={
                isExpanded
                  ? {
                      opacity: 1,
                      x: `${xOffsetPct}%`,
                      y: arcY,
                      rotate: rotateDeg,
                      scale: centerDepth,
                    }
                  : {
                      opacity: 0,
                      x: "0%",
                      y: 18,
                      rotate: t * 2,
                      scale: 0.78,
                    }
              }
              whileHover={
                isExpanded
                  ? {
                      scale: 1.08,
                      y: arcY - 12,
                      rotate: rotateDeg * 0.45,
                      zIndex: 40,
                    }
                  : undefined
              }
              transition={{
                type: "spring",
                stiffness: 270,
                damping: 23,
                mass: 0.85,
                delay: isExpanded ? i * 0.065 : (total - 1 - i) * 0.03,
              }}
              style={{
                width: `${fanWidthPct}%`,
                zIndex,
                aspectRatio: `${img.width} / ${img.height}`,
              }}
              className="group/fan absolute cursor-zoom-in overflow-hidden rounded-2xl border-2 border-white bg-white shadow-[0_18px_40px_rgba(41,37,42,0.22)] ring-1 ring-[#573B4B]/12 transition-shadow duration-300 hover:ring-[#D99AAF] hover:shadow-[0_24px_52px_rgba(87,59,75,0.32)]"
            >
              <Image
                src={img.src}
                width={img.width}
                height={img.height}
                alt={img.alt}
                sizes="(max-width: 768px) 45vw, 280px"
                className="h-full w-full object-contain"
              />
              <span className="pointer-events-none absolute top-2 left-2 rounded-full bg-[#29252A]/78 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { getGSAP } from "./gsapSetup";
import { MOTION_TOKENS } from "./tokens";

export function useReducedMotionPreference(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function useGSAPAnimations(
  setup: (ctx: { gsap: ReturnType<typeof getGSAP>["gsap"]; ScrollTrigger: ReturnType<typeof getGSAP>["ScrollTrigger"] }) => void,
  deps: React.DependencyList = []
) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced || !scopeRef.current) return;
    const { gsap, ScrollTrigger } = getGSAP();
    const ctx = gsap.context(() => {
      setup({ gsap, ScrollTrigger });
    }, scopeRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);

  return scopeRef;
}

export function useScrollAnimation(options?: { y?: number; x?: number; duration?: number; start?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const { gsap } = getGSAP();
    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: options?.y ?? 24,
        x: options?.x ?? 0,
        opacity: 0,
        duration: options?.duration ?? MOTION_TOKENS.duration.sectionHeading,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: options?.start ?? MOTION_TOKENS.scrollTrigger.defaultStart,
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced, options?.y, options?.x, options?.duration, options?.start]);

  return ref;
}

export function useTextReveal(options?: { delay?: number; stagger?: number; scrollTriggered?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const { gsap } = getGSAP();
    const container = ref.current;
    const targets = container.querySelectorAll("[data-reveal-line]");
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 26,
        opacity: 0,
        duration: MOTION_TOKENS.duration.heroStagger,
        stagger: options?.stagger ?? MOTION_TOKENS.stagger.normal,
        delay: options?.delay ?? 0,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: "transform,opacity",
        ...(options?.scrollTriggered
          ? {
              scrollTrigger: {
                trigger: container,
                start: MOTION_TOKENS.scrollTrigger.headingStart,
                once: true,
              },
            }
          : {}),
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced, options?.delay, options?.stagger, options?.scrollTriggered]);

  return ref;
}

export function useImageReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const { gsap } = getGSAP();
    const el = ref.current;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        clipPath: "inset(8% 0% 8% 0% round 18px)",
        opacity: 0,
        y: 20,
        duration: MOTION_TOKENS.duration.imageReveal,
        ease: MOTION_TOKENS.ease.editorial,
        clearProps: "clipPath,transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: MOTION_TOKENS.scrollTrigger.defaultStart,
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return ref;
}

export function useMagneticInteraction<T extends HTMLElement = HTMLElement>(strength = 0.22) {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    };

    const handleLeave = () => {
      el.style.transform = "translate3d(0px, 0px, 0)";
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [reduced, strength]);

  return ref;
}

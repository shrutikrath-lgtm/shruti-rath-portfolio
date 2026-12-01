export const MOTION_TOKENS = {
  duration: {
    fast: 0.25,
    medium: 0.55,
    hoverCard: 0.55,
    imageReveal: 0.7,
    heroStagger: 0.8,
    introTotal: 1.65,
    sectionHeading: 0.65,
  },
  ease: {
    editorial: "power3.out",
    smooth: "power2.out",
    gentle: "sine.inOut",
    framerEditorial: [0.22, 1, 0.36, 1] as const,
  },
  stagger: {
    tight: 0.06,
    normal: 0.09,
    relaxed: 0.14,
  },
  scrollTrigger: {
    defaultStart: "top 86%",
    headingStart: "top 88%",
  },
} as const;

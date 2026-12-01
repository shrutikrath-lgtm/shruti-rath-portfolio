"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/lib/motion/hooks";

interface PixelParticle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number; // 0.35 (far), 0.68 (mid), 1.0 (near)
  alpha: number;
  color: string;
  glow: boolean;
  isCluster: boolean;
  phase: number;
  driftSpeed: number;
  driftAmp: number;
}

interface LiquidRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const PIXEL_PALETTE = [
  "199, 107, 145", // Pixel Pink #C76B91
  "217, 154, 175", // Dusty Rose #D99AAF
  "241, 169, 197", // Highlight Pink #F1A9C5
  "201, 182, 208", // Lavender #C9B6D0
  "148, 86, 118",  // Soft Mauve Plum accent
];

export function LiquidPixelCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (reduced || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.25 : 1.75);

    const particles: PixelParticle[] = [];
    const ripples: LiquidRipple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastRippleAt: 0,
    };

    const seedParticles = () => {
      particles.length = 0;
      const isTablet = width >= 640 && width < 1024;
      const isMobile = width < 640;

      // Natural jittered distribution (avoids rigid dotted-grid appearance)
      const count = isMobile ? 48 : isTablet ? 90 : 155;
      const depths = [0.38, 0.68, 1.0];
      const sizes = [3.2, 4.6, 6.2, 8.2];

      for (let i = 0; i < count; i++) {
        // Golden-ratio quasi-random placement + jitter for organic coverage
        const u = ((i * 0.61803398875) % 1);
        const v = (((i * 0.38196601125) + 0.17 * Math.sin(i)) % 1 + 1) % 1;
        const ox = u * width;
        const oy = v * height;

        const depth = depths[i % depths.length];
        const sizeTier = i % 9 === 0 ? 3 : i % 4 === 0 ? 2 : i % 2 === 0 ? 1 : 0;
        const size = sizes[sizeTier] * (0.85 + depth * 0.25);
        const color = PIXEL_PALETTE[(i * 7 + sizeTier) % PIXEL_PALETTE.length];
        const glow = i % 5 === 0 || sizeTier >= 2;
        const isCluster = !isMobile && i % 11 === 0;

        particles.push({
          ox,
          oy,
          x: ox,
          y: oy,
          vx: 0,
          vy: 0,
          size,
          depth,
          alpha: (0.34 + (i % 5) * 0.085) * (0.65 + depth * 0.35),
          color,
          glow,
          isCluster,
          phase: (i * 0.91) % (Math.PI * 2),
          driftSpeed: (0.32 + (i % 4) * 0.11) * depth,
          driftAmp: (7 + (i % 5) * 3.5) * depth,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.25 : 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      const nx = e.clientX;
      const ny = e.clientY;
      if (!pointer.active) {
        pointer.x = nx;
        pointer.y = ny;
      }
      pointer.tx = nx;
      pointer.ty = ny;
      pointer.active = true;

      const now = performance.now();
      const speed = Math.hypot(nx - pointer.x, ny - pointer.y);
      if (speed > 7 && now - pointer.lastRippleAt > 95) {
        pointer.lastRippleAt = now;
        if (ripples.length >= 7) ripples.shift();
        ripples.push({
          x: nx,
          y: ny,
          radius: 10,
          maxRadius: Math.min(270, 145 + speed * 1.8),
          alpha: 0.34,
        });
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize, { passive: true });
    if (!isCoarsePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });
      window.addEventListener("blur", onPointerLeave, { passive: true });
    }

    let frameId = 0;
    const startTime = performance.now();
    let lastAmbientRipple = 0;

    const render = (now: number) => {
      frameId = requestAnimationFrame(render);
      if (document.hidden) return;

      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Occasional soft ambient liquid ripple across canvas
      if (now - lastAmbientRipple > 3600 && ripples.length < 5) {
        lastAmbientRipple = now;
        ripples.push({
          x: width * (0.25 + ((Math.sin(t) + 1) * 0.25)),
          y: height * (0.25 + ((Math.cos(t * 0.7) + 1) * 0.25)),
          radius: 12,
          maxRadius: 230,
          alpha: 0.22,
        });
      }

      if (pointer.active) {
        const px = pointer.x;
        const py = pointer.y;
        pointer.x += (pointer.tx - pointer.x) * 0.26;
        pointer.y += (pointer.ty - pointer.y) * 0.26;
        pointer.vx = pointer.x - px;
        pointer.vy = pointer.y - py;
      } else {
        pointer.vx *= 0.86;
        pointer.vy *= 0.86;
      }

      // Soft liquid glow around cursor
      if (!isCoarsePointer && pointer.active) {
        const speed = Math.hypot(pointer.vx, pointer.vy);
        const haloRadius = Math.min(250, 175 + speed * 2.1);
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          haloRadius
        );
        grad.addColorStop(0, "rgba(241, 169, 197, 0.28)");
        grad.addColorStop(0.45, "rgba(201, 182, 208, 0.16)");
        grad.addColorStop(1, "rgba(234, 217, 225, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding soft ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 3.1;
        rp.alpha *= 0.955;
        if (rp.radius >= rp.maxRadius || rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(199, 107, 145, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      const influenceRadius = 195;
      const influenceSq = influenceRadius * influenceRadius;
      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Multi-depth organic float
        const floatX = Math.sin(t * p.driftSpeed + p.phase) * p.driftAmp;
        const floatY = Math.cos(t * (p.driftSpeed * 0.85) + p.phase * 1.3) * p.driftAmp;
        const targetX = p.ox + floatX;
        const targetY = p.oy + floatY;

        let energy = 0;

        if (!isCoarsePointer && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < influenceSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / influenceRadius;
            const force = falloff * falloff * p.depth;
            energy = falloff;

            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += nx * force * (3.2 + pointerSpeed * 0.16) + pointer.vx * force * 0.3;
            p.vy += ny * force * (3.2 + pointerSpeed * 0.16) + pointer.vy * force * 0.3;
          }
        }

        // Ripple wave displacement
        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const rdx = p.x - rp.x;
          const rdy = p.y - rp.y;
          const rdist = Math.hypot(rdx, rdy);
          const band = Math.abs(rdist - rp.radius);
          if (band < 28 && rdist > 0.01) {
            const wave = (1 - band / 28) * rp.alpha * 4.4 * p.depth;
            p.vx += (rdx / rdist) * wave;
            p.vy += (rdy / rdist) * wave;
            energy = Math.max(energy, wave * 0.55);
          }
        }

        // Spring return & liquid damping
        p.vx += (targetX - p.x) * 0.068;
        p.vy += (targetY - p.y) * 0.068;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const velMag = Math.hypot(p.vx, p.vy);
        const stretch = Math.min(3.6, 1 + velMag * 0.42);
        const pxSize = p.size + energy * 2.8;
        const alpha = Math.min(0.88, p.alpha + energy * 0.34 + Math.min(0.24, velMag * 0.04));

        // Fast soft outer glow on highlight particles without heavy ctx.shadowBlur
        if (p.glow) {
          const glowSize = pxSize * 2.5;
          ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.fillRect(p.x - glowSize * 0.5, p.y - glowSize * 0.5, glowSize, glowSize);
        }

        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;

        if (velMag > 0.4) {
          const angle = Math.atan2(p.vy, p.vx);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(angle);
          ctx.fillRect((-pxSize * stretch) * 0.5, -pxSize * 0.5, pxSize * stretch, pxSize);
          ctx.restore();
        } else {
          ctx.fillRect(p.x - pxSize * 0.5, p.y - pxSize * 0.5, pxSize, pxSize);
        }

        // Occasional subtle micro-cluster satellite pixels
        if (p.isCluster) {
          const sub = Math.max(2, pxSize * 0.52);
          ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.62).toFixed(3)})`;
          ctx.fillRect(p.x + pxSize * 0.85, p.y - pxSize * 0.75, sub, sub);
          ctx.fillRect(p.x - pxSize * 0.95, p.y + pxSize * 0.7, sub * 0.85, sub * 0.85);
        }
      }
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      if (!isCoarsePointer) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("blur", onPointerLeave);
      }
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotionPreference } from "@/lib/motion/hooks";

export default function AmbientParticlesCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    const container = containerRef.current;
    if (reduced || !container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isVisible = true;

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
      camera.position.z = 12;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 28 : 54;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      const palette = [
        new THREE.Color("#E8A9BE"),
        new THREE.Color("#D99AAF"),
        new THREE.Color("#EAE2F4"),
        new THREE.Color("#573B4B"),
      ];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: isMobile ? 0.08 : 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(container);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize, { passive: true });

      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        if (!isVisible || document.hidden || !renderer) return;
        const elapsed = clock.getElapsedTime();
        points.rotation.y = elapsed * 0.016;
        points.rotation.x = Math.sin(elapsed * 0.09) * 0.03;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        observer.disconnect();
        window.removeEventListener("resize", onResize);
        geometry.dispose();
        material.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      // Static ivory + soft blush radial fallback renders seamlessly when WebGL is unavailable
      return undefined;
    }
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-80"
    />
  );
}

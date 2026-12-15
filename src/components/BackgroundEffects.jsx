"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient Background Effects containing:
 * - A high-performance requestAnimationFrame spotlight following the cursor
 * - Slowly pulsing ambient gradient meshes
 * - A canvas particle system floating subtle dots (respects prefers-reduced-motion)
 */
export default function BackgroundEffects() {
  const spotlightRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    let mouseX = -1000;
    let mouseY = -1000;
    let currentX = -1000;
    let currentY = -1000;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Spotlight follower loop
    let spotlightFrameId;
    const updateSpotlight = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      el.style.backgroundImage = `radial-gradient(circle 500px at ${currentX}px ${currentY}px, rgba(99, 102, 241, 0.06), transparent 75%)`;
      spotlightFrameId = requestAnimationFrame(updateSpotlight);
    };

    spotlightFrameId = requestAnimationFrame(updateSpotlight);

    // Canvas floating particles loop
    const canvas = canvasRef.current;
    let canvasFrameId;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      
      // Handle screen size changes
      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      // Check user preferences for accessibility
      const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let speedFactor = reducedMotionQuery.matches ? 0 : 1;

      reducedMotionQuery.addEventListener("change", (e) => {
        speedFactor = e.matches ? 0 : 1;
      });

      const particles = [];
      const particleCount = 25;

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          alpha: Math.random() * 0.35 + 0.15,
        });
      }

      const drawParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
          ctx.fill();

          // Move
          p.x += p.vx * speedFactor;
          p.y += p.vy * speedFactor;

          // Wrap borders
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
        });

        canvasFrameId = requestAnimationFrame(drawParticles);
      };

      canvasFrameId = requestAnimationFrame(drawParticles);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(spotlightFrameId);
      cancelAnimationFrame(canvasFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-30] overflow-hidden bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* SVG noise texture */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Radial spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 pointer-events-none" />

      {/* Floating Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40 pointer-events-none" />

      {/* Ambient glowing gradient mesh circles */}
      <div
        className="absolute top-[-15%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-primary/4 dark:bg-primary/5 blur-[120px] pointer-events-none animate-pulse"
        style={{ animationDuration: "14s" }}
      />
      <div
        className="absolute bottom-[-10%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-secondary/3 dark:bg-secondary/4 blur-[130px] pointer-events-none animate-pulse"
        style={{ animationDuration: "18s" }}
      />
    </div>
  );
}

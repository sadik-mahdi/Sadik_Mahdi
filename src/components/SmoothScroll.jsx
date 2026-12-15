"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Global smooth scroll wrapper component integrating Lenis with GSAP ScrollTrigger.
 * Additionally renders a viewport top Scroll Progress Bar.
 */
export default function SmoothScroll({ children }) {
  const progressBarRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    // Synchronize ScrollTrigger updating with Lenis scrolls
    lenis.on("scroll", ScrollTrigger.update);

    // Sync GSAP ticker
    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Bind Scroll Progress Bar scaling to scroll progress using ScrollTrigger
    const progressTween = gsap.fromTo(
      progressBarRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "html",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      }
    );

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
      progressTween.scrollTrigger?.kill();
      progressTween.kill();
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar at top of viewport */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary z-[99999] origin-left pointer-events-none"
      />
      {children}
    </>
  );
}

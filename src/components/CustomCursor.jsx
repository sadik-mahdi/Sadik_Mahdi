"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const mouse = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const tick = () => {
      dotPos.x += (mouse.x - dotPos.x) * 0.3;
      dotPos.y += (mouse.y - dotPos.y) * 0.3;

      ringPos.x += (mouse.x - ringPos.x) * 0.15;
      ringPos.y += (mouse.y - ringPos.y) * 0.15;

      gsap.set(dot, { x: dotPos.x, y: dotPos.y });
      gsap.set(ring, { x: ringPos.x, y: ringPos.y });
    };

    gsap.ticker.add(tick);

    const hoverActive = (e) => {
      const isLink = e.currentTarget.tagName.toLowerCase() === "a";
      gsap.to(ring, {
        scale: 1.8,
        backgroundColor: isLink ? "rgba(168, 85, 247, 0.1)" : "rgba(99, 102, 241, 0.1)",
        borderColor: isLink ? "#a855f7" : "#6366f1",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(dot, {
        scale: 0.5,
        backgroundColor: isLink ? "#a855f7" : "#6366f1",
        duration: 0.3,
      });
    };

    const hoverInactive = () => {
      gsap.to(ring, {
        scale: 1,
        backgroundColor: "transparent",
        borderColor: "rgba(99, 102, 241, 0.4)",
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(dot, {
        scale: 1,
        backgroundColor: "#6366f1",
        duration: 0.3,
      });
    };

    const addHoverListeners = () => {
      const interactives = document.querySelectorAll(
        'a, button, input, textarea, select, [data-cursor="pointer"]'
      );
      interactives.forEach((item) => {
        item.removeEventListener("mouseenter", hoverActive);
        item.removeEventListener("mouseleave", hoverInactive);
        item.addEventListener("mouseenter", hoverActive);
        item.addEventListener("mouseleave", hoverInactive);
      });
    };

    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      gsap.ticker.remove(tick);
      observer.disconnect();

      const interactives = document.querySelectorAll(
        'a, button, input, textarea, select, [data-cursor="pointer"]'
      );
      interactives.forEach((item) => {
        item.removeEventListener("mouseenter", hoverActive);
        item.removeEventListener("mouseleave", hoverInactive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-99999 hidden md:block"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-primary/40 rounded-full pointer-events-none z-99998 hidden md:block"
      />
    </>
  );
}

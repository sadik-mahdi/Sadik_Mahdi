"use client";

import { useMagnetic } from "../hooks/useMagnetic";

/**
 * Footer component containing:
 * - Giant seamless infinite scrolling marquee text (Indigo stroke)
 * - Brand label logomark
 * - Staggered socials with hover scaling and magnetic sweeps
 */
export default function Footer() {
  const marqueeText = "NADHIR.DEV • SOFTWARE DEVELOPER • BUILDING THE FUTURE • ";

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 py-12 relative z-10 overflow-hidden transition-colors duration-300">
      {/* Infinite scrolling marquee banner */}
      <div className="w-full py-4 border-b border-slate-200/40 dark:border-slate-800/40 overflow-hidden mb-12 select-none pointer-events-none">
        <div className="animate-marquee whitespace-nowrap flex text-[44px] md:text-[68px] font-extrabold tracking-widest text-transparent opacity-10">
          <span style={{ WebkitTextStroke: "1px rgba(99, 102, 241, 0.55)" }}>
            {marqueeText}
          </span>
          <span style={{ WebkitTextStroke: "1px rgba(99, 102, 241, 0.55)" }}>
            {marqueeText}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="text-xl font-extrabold tracking-tight select-none">
          <span className="text-primary">Nadhir</span>
          <span className="text-slate-900 dark:text-white transition-colors">.dev</span>
        </div>

        {/* Copyright */}
        <p className="text-slate-500 text-sm">
          © 2024 Nadhir.dev. All rights reserved.
        </p>

        {/* Social Redirect Links */}
        <div className="flex space-x-6">
          {[
            { icon: "language", label: "Website" },
            { icon: "terminal", label: "Github" },
            { icon: "hub", label: "LinkedIn" },
          ].map((item, i) => {
            const magRef = useMagnetic(0.3);
            return (
              <a
                ref={magRef}
                key={i}
                className="text-slate-400 hover:text-primary transition-colors hover:scale-110 p-1"
                href="#"
                aria-label={item.label}
              >
                <span className="material-icons-round text-[20px]">{item.icon}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

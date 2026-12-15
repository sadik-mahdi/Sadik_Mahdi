"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagnetic } from "../hooks/useMagnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

/**
 * Premium glassmorphic Navigation Header featuring:
 * - Load-in timeline animations (Logo scales up, links stagger in)
 * - sliding hover active underlined indicator (Framer Motion layoutId)
 * - GSAP ScrollTrigger shrinking navbar height & blurring background on scroll
 * - Magnetic effects on desktop links and call-to-actions
 */
export default function Navbar() {
  const [theme, setTheme] = useState("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const navbarRef = useRef(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    const navbar = navbarRef.current;
    if (navbar) {
      const shrinkTween = gsap.to(navbar, {
        height: "70px",
        backgroundColor: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.4)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        scrollTrigger: {
          trigger: "body",
          start: "top -100px",
          end: "top -101px",
          scrub: 0.5,
        },
      });

      return () => {
        shrinkTween.scrollTrigger?.kill();
        shrinkTween.kill();
      };
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setTheme(nextTheme);
  };

  return (
    <motion.header
      ref={navbarRef}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-20 fixed top-0 left-0 z-50 bg-transparent flex items-center justify-between px-6 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center h-full">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-2xl font-extrabold tracking-tight select-none cursor-pointer"
        >
          <span className="text-primary">sadik</span>
          <span className="text-slate-900 dark:text-white transition-colors">.dev</span>
        </motion.div>

        <div className="hidden md:flex items-center space-x-8 font-medium">
          <nav className="flex items-center space-x-6 h-full">
            {navLinks.map((link, idx) => {
              const magneticRef = useMagnetic(0.2);
              return (
                <motion.a
                  ref={magneticRef}
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  initial={{ y: -15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.35 + idx * 0.1 }}
                  className="relative px-3 py-2 text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors text-[15px]"
                >
                  {link.name}
                  {hoveredLink === link.name && (
                    <motion.span
                      layoutId="navbar-underline"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          <motion.button
            onClick={toggleTheme}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-90"
            aria-label="Toggle theme"
          >
            <span className="material-icons-round text-[20px]">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </motion.button>

          <motion.a
            href="#contact"
            ref={useMagnetic(0.2)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
          >
            <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
              Hire Me
            </button>
          </motion.a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
            aria-label="Toggle theme"
          >
            <span className="material-icons-round text-[20px]">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-700 dark:text-slate-300 p-1"
            aria-label="Toggle menu"
          >
            <span className="material-icons-round text-[24px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 w-full bg-white dark:bg-background-dark px-6 py-6 border-b border-slate-200 dark:border-slate-800 space-y-4 shadow-xl md:hidden transition-colors"
          >
            <a
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
              href="#home"
            >
              Home
            </a>
            <a
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
              href="#projects"
            >
              Projects
            </a>
            <a
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-semibold text-slate-700 dark:text-slate-300 hover:text-primary transition-colors"
              href="#contact"
            >
              Contact
            </a>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3 rounded-full text-md font-semibold hover:opacity-90 transition-opacity">
                  Hire Me
                </button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

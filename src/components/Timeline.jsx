"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const education = [
  {
    years: "2014 - 2019",
    title: "High School Degree",
    desc: "Started Exploring about Computer Science and Information Systems from College Level.",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    glowColor: "group-hover:border-primary/40 group-hover:shadow-primary/5",
    dotBg: "bg-primary",
  },
  {
    years: "2019 - 2021",
    title: "College Degree",
    desc: "Started to gain knowledge in Information and Computer Science.",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    glowColor: "group-hover:border-primary/40 group-hover:shadow-primary/5",
    dotBg: "bg-primary",
  },
  {
    years: "2024 - Present",
    title: "Bachelor's Degree",
    desc: "Currently pursuing a Bachelor in Computer Science And Engineering.",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    glowColor: "group-hover:border-primary/40 group-hover:shadow-primary/5",
    dotBg: "bg-primary",
  },
];

const experience = [
  {
    years: "2026 - Present",
    title: "Web Designer",
    desc: "Creating design initiatives as junior developers.",
    badgeColor: "bg-secondary/10 text-secondary border-secondary/20",
    glowColor: "group-hover:border-secondary/40 group-hover:shadow-secondary/5",
    dotBg: "bg-secondary",
  },
  {
    years: "2024 - 2025",
    title: "Problem Solver",
    desc: "Started solving DSA problems to improve application and projects.",
    badgeColor: "bg-secondary/10 text-secondary border-secondary/20",
    glowColor: "group-hover:border-secondary/40 group-hover:shadow-secondary/5",
    dotBg: "bg-secondary",
  },
  {
    years: "2024 - 2025",
    title: "Exploring Different Fields",
    desc: "Started exploring different field and modern technologies",
    badgeColor: "bg-secondary/10 text-secondary border-secondary/20",
    glowColor: "group-hover:border-secondary/40 group-hover:shadow-secondary/5",
    dotBg: "bg-secondary",
  },
];

function TimelineTrack({ items, title, icon, isLeft = true }) {
  const lineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const line = lineRef.current;
    if (line) {
      const drawTween = gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        }
      );
      return () => {
        drawTween.scrollTrigger?.kill();
        drawTween.kill();
      };
    }
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <h3 className="text-3xl font-extrabold mb-12 flex items-center gap-3 text-slate-900 dark:text-white transition-colors">
        <span className={`material-icons-round ${isLeft ? "text-primary" : "text-secondary"}`}>
          {icon}
        </span>
        {title}
      </h3>

      <div className="relative pl-8">
        <div className="absolute left-[3px] top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 transition-colors" />
        
        <div
          ref={lineRef}
          className={`absolute left-[3px] top-0 bottom-0 w-[2px] origin-top ${
            isLeft ? "bg-gradient-to-b from-primary to-secondary" : "bg-gradient-to-b from-secondary to-primary"
          }`}
        />

        <div className="space-y-12">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isLeft ? -35 : 35, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
              className="relative group cursor-pointer"
            >
              <div
                className={`absolute -left-[39px] top-1.5 w-4 h-4 rounded-full ring-4 ring-slate-100 dark:ring-slate-950 transition-all ${
                  isLeft ? "ring-primary/25" : "ring-secondary/25"
                } ${item.dotBg}`}
              />

              <div
                className={`bg-white dark:bg-card-dark p-6 rounded-2xl border border-slate-150 dark:border-slate-800/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${item.glowColor}`}
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 border ${item.badgeColor}`}
                >
                  {item.years}
                </span>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Timeline() {
  return (
    <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-20">
        <TimelineTrack items={education} title="Education" icon="school" isLeft={true} />
        <TimelineTrack items={experience} title="Experience" icon="work" isLeft={false} />
      </div>
    </section>
  );
}

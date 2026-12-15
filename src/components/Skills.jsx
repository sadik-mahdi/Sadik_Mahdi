"use client";

import { motion as motionFramer } from "framer-motion";

const skills = [
  {
    name: "HTML",
    desc: "Building semantic, accessible, and SEO-friendly web page structures.",
    icon: "html",
    bg: "bg-orange-500/10 text-orange-500",
  },
  {
    name: "CSS",
    desc: "Designing responsive and visually appealing user interfaces with modern styling techniques.",
    icon: "css",
    bg: "bg-blue-500/10 text-blue-500",
  },
  {
    name: "JavaScript",
    desc: "Creating dynamic, interactive, and feature-rich web experiences with modern JavaScript.",
    icon: "javascript",
    bg: "bg-yellow-500/10 text-yellow-500",
  },
  {
    name: "Tailwind CSS",
    desc: "Developing clean, scalable, and responsive layouts using utility-first CSS.",
    icon: "palette",
    bg: "bg-cyan-500/10 text-cyan-500",
  },
  {
    name: "React",
    desc: "Building fast, reusable, and interactive component-based user interfaces.",
    icon: "animation",
    bg: "bg-sky-500/10 text-sky-500",
  },
  {
    name: "Next.js",
    desc: "Creating high-performance full-stack applications with server-side rendering and routing.",
    icon: "rocket_launch",
    bg: "bg-slate-500/10 text-slate-500",
  },
  {
    name: "Node.js",
    desc: "Developing scalable back-end services and RESTful APIs with JavaScript.",
    icon: "settings_input_component",
    bg: "bg-green-500/10 text-green-500",
  },
  {
    name: "Express.js",
    desc: "Building lightweight and efficient server-side applications and API architectures.",
    icon: "hub",
    bg: "bg-purple-500/10 text-purple-500",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 25 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Skills() {
  return (
    <section className="py-24 px-6 relative z-10" id="skills">
      <div className="max-w-7xl mx-auto text-center mb-16 select-none">
        <h2 className="text-4xl font-extrabold mb-4 text-slate-900 dark:text-white transition-colors">
          Skills &amp; Technologies
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto transition-colors">
          I keep with the latest trends in the digital world of fast, scalable and efficient web applications.
        </p>
      </div>

      <motionFramer.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skills.map((skill, index) => (
          <motionFramer.div
            key={index}
            variants={cardVariants}
            whileHover={{ y: -6, rotate: 2, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="skill-card bg-white dark:bg-card-dark p-8 rounded-3xl group relative overflow-hidden cursor-pointer transition-colors duration-300"
          >
            <div className="absolute -inset-px bg-linear-to-r from-primary/10 via-transparent to-secondary/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

            <div
              className={`w-16 h-16 mb-6 flex items-center justify-center rounded-2xl ${skill.bg} transition-colors duration-300`}
            >
              <span className="material-icons-round text-3xl group-hover:animate-bounce transition-all duration-300">
                {skill.icon}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white transition-colors">
              {skill.name}
            </h3>

            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed transition-colors">
              {skill.desc}
            </p>
          </motionFramer.div>
        ))}
      </motionFramer.div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "../hooks/useMagnetic";

function ProjectCard({ project, isPrimary = true }) {
  const cardRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);

    // Apply translations relative to hover cursor coordinates
    setOffset({ x: x * 15, y: y * 15 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className={`grid lg:grid-cols-2 gap-12 items-center mb-32 group cursor-pointer p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:shadow-2xl transition-all duration-500 ${
        isPrimary
          ? "hover:border-primary/40 hover:shadow-primary/5"
          : "hover:border-secondary/40 hover:shadow-secondary/5"
      }`}
    >
      {/* Narrative detail column */}
      <div className={isPrimary ? "order-2 lg:order-1" : "px-4"}>
        <h3 className="text-3xl font-extrabold mb-6 text-white">
          {project.title}
        </h3>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-slate-850 text-slate-300 rounded-lg text-sm font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-slate-400 text-lg leading-relaxed mb-8">
          {project.desc}
        </p>
        <div className="flex gap-4">
          <a href="#" ref={useMagnetic(0.25)}>
            <button
              className={`text-white px-6 py-3 rounded-xl font-bold transition-all active:scale-95 duration-200 btn-shine-sweep cursor-pointer ${
                isPrimary
                  ? "bg-primary shadow-lg shadow-primary/25"
                  : "bg-secondary shadow-lg shadow-secondary/25"
              }`}
            >
              {project.btn1}
            </button>
          </a>
          <a href="#" ref={useMagnetic(0.25)}>
            <button className="border border-slate-800 text-slate-350 px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors active:scale-95 duration-200 cursor-pointer">
              {project.btn2}
            </button>
          </a>
        </div>
      </div>

      {/* Screen frame column with mouse-following depth window */}
      <div className={`overflow-hidden rounded-2xl relative ${isPrimary ? "order-1 lg:order-2" : ""}`}>
        <div className="aspect-video bg-slate-850 rounded-xl overflow-hidden relative group">
          <motion.img
            alt={project.title}
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-300"
            src={project.image}
            animate={{
              x: offset.x,
              y: offset.y,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm">
            <span className="material-icons-round text-white text-5xl">play_circle</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Projects Showcase Section
 */
export default function Projects() {
  const battleship = {
    title: "Battleship",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    desc: "A full-stack, real-time multiplayer implementation of the classic Battleship game. Built with emphasis on low latency and responsive user interactions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzZmWOM4fP4mZG5l7lTJXvmpVZ6zoZ3MmiVA5V7yYaC2cbKA7frFFSEDVM4V_N9lhPdKjLOv3dkTTFju3CHl35BOSNZeRvgI5Umm3GqidX3lllF06bYPtbGGkWG9pumPShXyV6s8lf8wg2VpJ2MuK-vxyvTMH6YCA00VaVfyrqTORDYywARkOak_A6OEer7NYDmxRpsNLWURcjKmHssDav2m5llyinmYj52DF3AjELj61AgCrlxKvUrkVOQ2W2w7pESqky1b3tik8",
    btn1: "View Project",
    btn2: "Source Code",
  };

  return (
    <section className="py-24 px-6" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 select-none">
          <h2 className="text-4xl font-extrabold mb-4 text-slate-900 dark:text-white transition-colors">
            Projects
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Battleship Project Card */}
        <ProjectCard project={battleship} isPrimary={true} />

        {/* Movie Ticket API Double-Grid Project Card */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ y: -8 }}
          className="grid lg:grid-cols-2 gap-12 items-center group cursor-pointer p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:shadow-2xl hover:border-secondary/40 hover:shadow-secondary/5 transition-all duration-500"
        >
          {/* Double Grid screenshots */}
          <div className="aspect-video rounded-xl overflow-hidden grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-lg">
              <img
                alt="Movie API Details"
                className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC72OKZeey41Qxv6pF3e1WuPcjf7twBwbKXsWahCWLpVhfXFAaWPVPW1sL1JFVwBQtOzTS_4KRKg3w4CL_tzRlRQXByd3oh8fDiLrNoxZCQmZvXn-WKn1ztxGCZeyJJfbH7TP0HsZ_d7mATPa1Ff5vsD3vmcyiNDVFEZwOEmTKNvAJt89Jpyo42Omab8ZLMNUNiXCRWxlYMD3BOQki9Dmq-uyTlKyytZBZn21UfNtpZtKDTuN3JKjaoym2MivWHy9UqO2J0kIsjjeY"
              />
            </div>
            <div className="overflow-hidden rounded-lg">
              <img
                alt="Movie API Seat grid"
                className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2gh2czUV61svQRo5Tez3BM_RSDreGUzBHZgQuvi-RjBNL2U1RGaOVCaPtGdGbSgbxxgMYBhD_ucAS548LOk3gvxtCUo2LNz7YLHCnVGEDpsn2NQwZNsnZEWwHxXBSdKFS5yW7eY_Jldf8OxWqMX3-eVJwwkrqVs_ULXNPoEUkfQ2PNYTOMfhSnAeo70evdQGm_J4iRsjer7-w16PIRRiaCixySpj6OgFA157pI6RzywqZ19-y7HT9YZ98Bs2hn56IfwGsIoh7SuY"
              />
            </div>
          </div>

          {/* Details */}
          <div className="px-4">
            <h3 className="text-3xl font-extrabold mb-6 text-white">
              Movie Ticket API
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Node.js", "Express", "PostgreSQL", "Redis"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-slate-850 text-slate-350 rounded-lg text-sm font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              A robust RESTful API for handling movie theater bookings, featuring seat reservation locking, payment gateway integration, and real-time availability updates.
            </p>
            <div className="flex gap-4">
              <a href="#" ref={useMagnetic(0.25)}>
                <button className="bg-secondary text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all active:scale-95 duration-200 btn-shine-sweep cursor-pointer shadow-lg shadow-secondary/25">
                  View Demo
                </button>
              </a>
              <a href="#" ref={useMagnetic(0.25)}>
                <button className="border border-slate-800 text-slate-355 px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors active:scale-95 duration-200 cursor-pointer">
                  Documentation
                </button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

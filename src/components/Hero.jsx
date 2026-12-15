"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMagnetic } from "../hooks/useMagnetic";

export default function Hero() {
  const containerRef = useRef(null);
  const wordsRef = useRef(null);
  const typingRef = useRef(null);
  const descRef = useRef(null);
  const socialsRef = useRef(null);
  const ctasRef = useRef(null);

  const avatarContainerRef = useRef(null);
  const avatarCardRef = useRef(null);

  const codeContainerRef = useRef(null);
  const codeCardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (wordsRef.current) {
        const words = wordsRef.current.children;
        tl.fromTo(
          words,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power4.out" }
        );
      }

      if (avatarCardRef.current) {
        tl.fromTo(
          avatarCardRef.current,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.2)" },
          "-=0.6"
        );
      }
      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          "-=0.55"
        );
      }

      if (ctasRef.current) {
        tl.fromTo(
          ctasRef.current.children,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" },
          "-=0.45"
        );
      }
      if (socialsRef.current) {
        tl.fromTo(
          socialsRef.current.children,
          { opacity: 0, scale: 0.75, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "back.out(1.5)" },
          "-=0.45"
        );
      }
      const roles = ["Web Developer", "FrontEnd Developer", "UI/UX Expert"];
      let roleIdx = 0;
      let charIdx = 0;
      let isDeleting = false;
      const cursorTarget = typingRef.current;

      const typeCycle = () => {
        const currentRole = roles[roleIdx];
        if (isDeleting) {
          charIdx--;
        } else {
          charIdx++;
        }

        if (cursorTarget) {
          cursorTarget.textContent = currentRole.substring(0, charIdx);
        }

        let speed = isDeleting ? 30 : 65;

        if (!isDeleting && charIdx === currentRole.length) {
          speed = 2200;
          isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          speed = 300;
        }

        setTimeout(typeCycle, speed);
      };
      setTimeout(typeCycle, 1100);

      gsap.to(avatarCardRef.current, {
        y: -12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      if (codeCardRef.current) {
        gsap.to(codeCardRef.current, {
          y: 12,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      }

      const setup3DTilt = (container, card) => {
        if (!container || !card) return;
        const xTo = gsap.quickTo(card, "rotateY", { duration: 0.6, ease: "power2.out" });
        const yTo = gsap.quickTo(card, "rotateX", { duration: 0.6, ease: "power2.out" });

        const handleMouseMove = (e) => {
          const rect = container.getBoundingClientRect();
          const w = rect.width;
          const h = rect.height;
          const x = (e.clientX - rect.left - w / 2) / (w / 2);
          const y = (e.clientY - rect.top - h / 2) / (h / 2);

          xTo(x * 14);
          yTo(-y * 14);
        };

        const handleMouseLeave = () => {
          xTo(0);
          yTo(0);
        };

        container.addEventListener("mousemove", handleMouseMove);
        container.addEventListener("mouseleave", handleMouseLeave);
        return () => {
          container.removeEventListener("mousemove", handleMouseMove);
          container.removeEventListener("mouseleave", handleMouseLeave);
        };
      };

      setup3DTilt(avatarContainerRef.current, avatarCardRef.current);
      setup3DTilt(codeContainerRef.current, codeCardRef.current);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="pt-36 pb-20 px-6 overflow-hidden relative z-10 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="flex items-center space-x-4 mb-6">
            <div ref={avatarContainerRef} className="relative select-none" style={{ perspective: "1000px" }}>
              <div
                ref={avatarCardRef}
                className="w-20 h-20 rounded-full border-4 border-primary/20 overflow-hidden shadow-2xl relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                <img
                  alt="Sadik Portrait"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGjA0IPcUf0IivfaoXQOL1HS1YUknxFtMJ8TLPJCAX2GK04K21k35qVBhlBdSZf_SBaQPn2z2KFoCE56zpIbNBFOQA0Ye5YG-I3DRIbnooifLSuBokxf8NVr8HOPg6HYMp7L8rXYX5yGqxFSJOvbgl34dV5pY0nIiPpJYNIfbFmTEfcjyBG6oRc4oEJE1cXZy7J4F6dj2AW1ns87KrLdmuShEo4Kr8xs5r6oPADoVZOcfp7sBc4wtdiQmsASAGIgUTUxNoxDGcE1o"
                />
              </div>
            </div>
            <div className="bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary font-semibold text-sm animate-pulse">
              Available for work
            </div>
          </div>

          <h1
            ref={wordsRef}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight text-slate-900 dark:text-white transition-colors"
          >
            <span className="inline-block mr-3">Hey,</span>
            <span className="inline-block mr-3">I'm</span>
            <span className="inline-block mr-3 gradient-text">Sadik</span>
            <span className="inline-block">✨</span>
          </h1>

          <h2 className="text-[22px] md:text-[28px] text-slate-500 dark:text-slate-400 font-bold mb-6 h-10 flex items-center select-none transition-colors">
            A&nbsp;
            <span ref={typingRef} className="text-secondary font-bold typewriter-cursor pr-1">
              Web Developer
            </span>
          </h2>

          <p ref={descRef} className="text-slate-600 dark:text-slate-400 text-lg mb-10 max-w-xl leading-relaxed transition-colors">
            Building seamless digital experiences with modern technologies. I specialize in turning complex problems into elegant, user-centric solutions.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <div ref={ctasRef} className="flex gap-4">
              <a href="#" ref={useMagnetic(0.25)}>
                <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-600 shadow-lg shadow-primary/25 active:scale-95 duration-200 btn-shine-sweep">
                  <span className="material-icons-round">download</span> Download CV
                </button>
              </a>
            </div>

            <div ref={socialsRef} className="flex items-center space-x-3 sm:ml-4">
              {[
                  {
                    icon: "code",
                    label: "Github",
                    href: "https://github.com/sadik-mahdi",
                  },
                  {
                    icon: "groups",
                    label: "LinkedIn",
                    href: "www.linkedin.com/in/sadik-mahdi-dev",
                  },
                  {
                    icon: "alternate_email",
                    label: "Email",
                    href: "sadikmahadi06mail.com",
                  },
                ].map((s, i) => {
                const magRef = useMagnetic(0.35);
                return (
                  <a
                    ref={magRef}
                    key={i}
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:bg-slate-200 dark:hover:bg-slate-700 hover:shadow-lg hover:shadow-primary/5 transition-all active:scale-90"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <span className="material-icons-round text-[20px]">{s.icon}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div ref={codeContainerRef} className="hidden md:block relative group select-none" style={{ perspective: "1000px" }}>
          <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-secondary/10 rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
          <div
            ref={codeCardRef}
            className="bg-white dark:bg-card-dark p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl relative z-10 rotate-1 group-hover:rotate-0 transition-all duration-500 transform-style-3d hover:shadow-primary/10"
          >
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <pre className="text-sm font-mono text-slate-800 dark:text-slate-300 leading-relaxed overflow-x-auto">
              <code>
                <span className="text-primary font-bold">const</span>{" "}
                <span className="text-secondary font-bold">developer</span> = &#123;<br />
                {"  "}name: <span className="text-emerald-500">'Sadik'</span>,<br />
                {"  "}skills: [<span className="text-emerald-500">'React'</span>,{" "}
                <span className="text-emerald-500">'Nextjs'</span>,{" "}
                <span className="text-emerald-500">'Nodejs'</span>,{" "}],<br />
                {"  "}passion: <span className="text-emerald-500">'Building scalable Websites'</span>,<br />
                {"  "}status: <span className="text-emerald-500">'Building the future'</span><br />
                &#125;;<br /><br />
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

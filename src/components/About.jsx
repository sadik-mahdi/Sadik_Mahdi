"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const statsData = [
  { target: 120, suffix: "+", label: "Completed projects", color: "text-primary" },
  { target: 98, suffix: "%", label: "Client satisfaction", color: "text-secondary" },
  { target: 10, suffix: "+", label: "Years of experience", color: "text-indigo-500" },
];

const services = [
  {
    title: "Website Development",
    desc: "Modern, responsive websites built with performance in mind.",
    icon: "laptop_mac",
    color: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white",
  },
  {
    title: "InterActive Website Development",
    desc: "Native-feeling mobile experiences using cross-platform tech.",
    icon: "phone_iphone",
    color: "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white",
  },
  {
    title: "Website Hosting",
    desc: "Secure, fast, and reliable cloud infrastructure solutions.",
    icon: "cloud_done",
    color: "bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white",
  },
];

function StatItem({ stat }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const countObj = { val: 0 };
    const counterTween = gsap.to(countObj, {
      val: stat.target,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 95%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        setCount(Math.floor(countObj.val));
      },
    });

    return () => {
      counterTween.scrollTrigger?.kill();
      counterTween.kill();
    };
  }, [stat.target]);

  return (
    <div ref={ref} className="text-center select-none">
      <div className={`text-4xl md:text-5xl font-extrabold ${stat.color} mb-2`}>
        {count}
        {stat.suffix}
      </div>
      <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        {stat.label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300"
      id="about"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-extrabold mb-8 text-center md:text-left text-slate-900 dark:text-white transition-colors">
            About me
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-12 text-lg transition-colors">
            I am a passionate software developer with a strong foundation in modern web technologies. With several years of experience, I've had the pleasure of working on diverse projects that range from small business websites to complex enterprise-grade applications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 border-y border-slate-200 dark:border-slate-800 py-10 transition-colors">
            {statsData.map((stat, i) => (
              <StatItem key={i} stat={stat} />
            ))}
          </div>

          <div className="space-y-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="flex items-center gap-6 group p-6 rounded-2xl bg-white dark:bg-card-dark shadow-sm border border-slate-100 dark:border-slate-800 hover:border-primary/20 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 flex items-center justify-center rounded-2xl transition-colors duration-300 shrink-0 ${service.color}`}
                >
                  <span className="material-icons-round text-[26px]">
                    {service.icon}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 transition-colors">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

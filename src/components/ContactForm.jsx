"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useMagnetic } from "../hooks/useMagnetic";

const details = [
  { label: "Email us at", value: "sadikmahadi06@gmail.com", icon: "email", color: "bg-primary/10 text-primary" },
  { label: "Call us at", value: "+88 01885 467838", icon: "call", color: "bg-secondary/10 text-secondary" },
  { label: "Visit us", value: "Daffodil International University, Savar", icon: "location_on", color: "bg-indigo-500/10 text-indigo-500" },
];

export default function ContactForm() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });
  const [focusedField, setFocusedField] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.firstName && form.email && form.message) {
      setSubmitted(true);
    }
  };

  const magneticSubmit = useMagnetic(0.25);

  const handleRipple = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement("span");
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.width = "120px";
    ripple.style.height = "120px";
    ripple.style.left = `${x - 60}px`;
    ripple.style.top = `${y - 60}px`;
    ripple.style.transform = "scale(0)";
    ripple.style.backgroundColor = "rgba(255, 255, 255, 0.35)";
    ripple.style.pointerEvents = "none";

    btn.appendChild(ripple);

    gsap.to(ripple, {
      scale: 2.5,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => ripple.remove(),
    });
  };

  return (
    <section
      className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300 relative z-10"
      id="contact"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 select-none">
          <h2 className="text-4xl font-extrabold mb-4 text-slate-900 dark:text-white transition-colors">
            Contact Us
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto transition-colors">
            Have a project in mind or just want to say hi? Feel free to reach out using the form below.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-extrabold text-slate-900 dark:text-white transition-colors"
            >
              Get in touch today
            </motion.h3>

            <div className="space-y-6">
              {details.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-xl shrink-0 ${item.color}`}
                  >
                    <span className="material-icons-round">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-200 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Form container (right) */}
          <div className="lg:col-span-3 bg-white dark:bg-card-dark p-8 rounded-3xl shadow-xl border border-slate-200/50 dark:border-slate-800 transition-colors duration-300">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="flex flex-col items-center justify-center py-12 gap-4 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <span className="material-icons-round text-3xl">check_circle</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors font-headline-lg">
                    Message Sent!
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm">
                    Thanks for reaching out, {form.firstName}. Your inquiry has been received, Nadhir will contact you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="relative border-b border-slate-200 dark:border-slate-700 pb-2 focus-within:border-primary transition-colors duration-300">
                      <label
                        className={`absolute left-0 top-1 text-slate-500 dark:text-slate-400 transition-all duration-300 pointer-events-none select-none ${
                          focusedField === "first" || form.firstName
                            ? "-translate-y-5 text-[11px] text-primary font-bold"
                            : "text-[15px] translate-y-0"
                        }`}
                      >
                        First Name
                      </label>
                      <input
                        required
                        type="text"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        onFocus={() => setFocusedField("first")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white pt-2 text-[15px]"
                      />
                    </div>

                    {/* Last Name */}
                    <div className="relative border-b border-slate-200 dark:border-slate-700 pb-2 focus-within:border-primary transition-colors duration-300">
                      <label
                        className={`absolute left-0 top-1 text-slate-500 dark:text-slate-400 transition-all duration-300 pointer-events-none select-none ${
                          focusedField === "last" || form.lastName
                            ? "-translate-y-5 text-[11px] text-primary font-bold"
                            : "text-[15px] translate-y-0"
                        }`}
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        onFocus={() => setFocusedField("last")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white pt-2 text-[15px]"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="relative border-b border-slate-200 dark:border-slate-700 pb-2 focus-within:border-primary transition-colors duration-300">
                      <label
                        className={`absolute left-0 top-1 text-slate-500 dark:text-slate-400 transition-all duration-300 pointer-events-none select-none ${
                          focusedField === "email" || form.email
                            ? "-translate-y-5 text-[11px] text-primary font-bold"
                            : "text-[15px] translate-y-0"
                        }`}
                      >
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white pt-2 text-[15px]"
                      />
                    </div>

                    {/* Phone */}
                    <div className="relative border-b border-slate-200 dark:border-slate-700 pb-2 focus-within:border-primary transition-colors duration-300">
                      <label
                        className={`absolute left-0 top-1 text-slate-500 dark:text-slate-400 transition-all duration-300 pointer-events-none select-none ${
                          focusedField === "phone" || form.phone
                            ? "-translate-y-5 text-[11px] text-primary font-bold"
                            : "text-[15px] translate-y-0"
                        }`}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        onFocus={() => setFocusedField("phone")}
                        onBlur={() => setFocusedField(null)}
                        className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white pt-2 text-[15px]"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="relative border-b border-slate-200 dark:border-slate-700 pb-2 focus-within:border-primary transition-colors duration-300">
                    <label
                      className={`absolute left-0 top-1 text-slate-500 dark:text-slate-400 transition-all duration-300 pointer-events-none select-none ${
                        focusedField === "message" || form.message
                          ? "-translate-y-5 text-[11px] text-primary font-bold"
                          : "text-[15px] translate-y-0"
                      }`}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white pt-2 text-[15px] resize-none"
                    />
                  </div>

                  <div className="flex justify-center pt-4">
                    <button
                      ref={magneticSubmit}
                      onClick={handleRipple}
                      type="submit"
                      className="w-full bg-linear-to-r from-primary to-secondary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.99] transition-all duration-200 cursor-pointer overflow-hidden relative"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

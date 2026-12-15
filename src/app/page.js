"use client";

import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Timeline from "../components/Timeline";
import Projects from "../components/Projects";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

// Viewport reveal transitions (Fade up, slide up, scale up, trigger once)
const sectionVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Reusable section reveal container
 */
function RevealSection({ children }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={sectionVariants}
    >
      {children}
    </motion.div>
  );
}

/**
 * Main Portfolio Home page integrating the premium animated components.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Hero section coordinates its load-in sequence internally */}
        <Hero />

        <RevealSection>
          <About />
        </RevealSection>

        <RevealSection>
          <Skills />
        </RevealSection>

        <RevealSection>
          <Timeline />
        </RevealSection>

        <RevealSection>
          <Projects />
        </RevealSection>

        <RevealSection>
          <ContactForm />
        </RevealSection>
      </main>
      <Footer />
    </>
  );
}

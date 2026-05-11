import React from "react";
import { LanguageProvider } from "./components/LanguageProvider";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MenuSection } from "./components/MenuSection";
import { About } from "./components/About";
import { Contacts } from "./components/Contacts";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <LanguageProvider>
      <div className="relative min-h-screen">
        {/* Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gold z-[100] origin-left"
          style={{ scaleX }}
        />

        <Navbar />
        
        <main>
          <Hero />
          <About />
          <MenuSection />
          <Contacts />
        </main>

        <footer className="bg-charcoal text-white/30 py-8 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs uppercase tracking-[0.2em]">
              &copy; {new Date().getFullYear()} ANDALUS Restaurant Jalal-Abad. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs uppercase tracking-[0.1em]">
              <a href="#" className="hover:text-gold transition-colors">Privacy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}

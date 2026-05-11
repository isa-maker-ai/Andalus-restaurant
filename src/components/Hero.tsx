import React from "react";
import { useLanguage } from "./LanguageProvider";
import { motion } from "motion/react";

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="input_file_0.png"
          alt="ANDALUS Interior"
          className="w-full h-full object-cover opacity-60"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070";
          }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col justify-center h-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold tracking-[4px] uppercase text-sm mb-4 font-medium"
        >
          {t.hero.subtitle}
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-7xl md:text-[110px] font-serif font-normal mb-8 tracking-[-2px] leading-[0.9]"
        >
          {t.hero.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-5 mt-4"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto bg-gold text-charcoal px-12 py-5 rounded-[2px] text-[13px] font-bold uppercase tracking-[2px] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-gold/20"
          >
            {t.hero.viewMenu}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-gold" />
      </motion.div>
    </section>
  );
};

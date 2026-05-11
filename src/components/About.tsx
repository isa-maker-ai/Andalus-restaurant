import React from "react";
import { useLanguage } from "./LanguageProvider";
import { motion } from "motion/react";

export const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-charcoal overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative z-10 rounded-[2px] overflow-hidden shadow-2xl border border-white/10"
             >
                <img 
                  src="input_file_1.png" 
                  alt="Restaurant Atmosphere" 
                  className="w-full aspect-video lg:aspect-[4/5] object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550966842-8703a5574577?auto=format&fit=crop&q=80&w=2069";
                  }}
                  referrerPolicy="no-referrer"
                />
             </motion.div>
          </div>

          <div className="lg:w-1/2 space-y-10">
            <div>
              <span className="text-gold tracking-[4px] uppercase text-[10px] font-bold block mb-4">
                Exclusive Gastronomy
              </span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-serif font-normal text-white mb-6 leading-[1.1] tracking-tight"
              >
                {t.about.title}
              </motion.h2>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-secondary text-lg leading-relaxed font-light"
            >
              {t.about.description}
            </motion.p>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               className="grid grid-cols-2 gap-8 pt-6"
            >
              <div>
                <span className="block text-4xl font-serif font-normal text-white">10+</span>
                <span className="text-[10px] uppercase text-gold tracking-[2px] font-bold">Years of Passion</span>
              </div>
              <div>
                <span className="block text-4xl font-serif font-normal text-white">50+</span>
                <span className="text-[10px] uppercase text-gold tracking-[2px] font-bold">Unique Recipes</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

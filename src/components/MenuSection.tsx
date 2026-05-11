import React, { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { menuItems } from "../translations";
import { motion, AnimatePresence } from "motion/react";

export const MenuSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("breakfast");

  const categories = [
    { id: "breakfast", name: t.menu.breakfasts },
    { id: "main", name: t.menu.mainCourses },
    { id: "dessert", name: t.menu.desserts },
    { id: "drinks", name: t.menu.drinks },
  ];

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-card">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold tracking-[3px] text-[10px] uppercase font-bold mb-3 block">
            Featured Selection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-normal text-white">{t.menu.title}</h2>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-[11px] uppercase tracking-[2px] font-bold transition-all border-b-2 pb-1 ${
                activeCategory === cat.id ? "border-gold text-gold" : "border-transparent text-secondary hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-x-20 gap-y-12">
          <AnimatePresence mode="wait">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-lg font-serif font-normal text-white group-hover:text-gold transition-colors">
                    {item.name[language]}
                  </h3>
                  <div className="flex-1 mx-4 border-b border-dotted border-white/20 h-3" />
                  <span className="text-gold font-bold text-sm tracking-tighter">
                    {item.price.replace(" KGS", "с")}
                  </span>
                </div>
                <p className="text-secondary text-xs mt-2 leading-relaxed max-w-sm">
                  {item.description[language]}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {/* Speciality Image Highlight */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 relative rounded-[2px] overflow-hidden h-[400px] shadow-2xl border border-white/5"
        >
          <img 
            src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=1964" 
            alt="Dessert Highlight" 
            className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-charcoal/40 flex items-center justify-center text-center p-8">
            <div className="max-w-md bg-charcoal/20 backdrop-blur-sm p-8 rounded-[2px] border border-white/10">
              <span className="text-gold uppercase tracking-[0.2em] text-xs font-bold block mb-2">Signature Dish</span>
              <p className="text-white text-xl font-serif italic font-light">"Experience the perfect balance of taste and aesthetics in every bite."</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from "react";
import { useLanguage } from "./LanguageProvider";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Language } from "../types";

export const Navbar: React.FC = () => {
  const { t, setLanguage, language } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.menu, href: "#menu" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.contacts, href: "#contacts" },
  ];

  const languages: Language[] = ["RU", "KG", "EN"];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5 ${
        isScrolled ? "bg-charcoal/95 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-serif font-normal tracking-[4px] text-gold uppercase">
          ANDALUS
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] uppercase tracking-[1px] text-secondary hover:text-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="flex items-center space-x-3 text-xs opacity-60">
            {languages.map((lang, idx) => (
              <React.Fragment key={lang}>
                <button
                  onClick={() => setLanguage(lang)}
                  className={`hover:text-gold transition-colors font-medium border-b border-transparent ${
                    language === lang ? "text-gold border-gold" : ""
                  }`}
                >
                  {lang}
                </button>
                {idx < languages.length - 1 && <span className="text-white/20">/</span>}
              </React.Fragment>
            ))}
          </div>

          <a
            href="https://wa.me/996555123456"
            className="border border-gold text-gold px-6 py-2.5 rounded-[2px] text-[13px] font-semibold uppercase tracking-[1.5px] hover:bg-gold hover:text-charcoal transition-all"
          >
            {t.nav.book}
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <div className="flex items-center space-x-1 mr-2 px-3 py-1 bg-white/10 rounded-full">
            <Globe className="w-3 h-3" />
            <span className="text-xs">{language}</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-charcoal text-white overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl uppercase tracking-widest font-serif"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="flex space-x-4 pt-4 border-t border-white/10">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-sm px-4 py-2 border rounded-full ${
                      language === lang ? "bg-gold border-gold text-charcoal" : "border-white/20"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <a
                href="https://wa.me/996555123456"
                className="bg-gold text-charcoal text-center py-4 rounded-xl text-lg font-bold uppercase tracking-widest"
              >
                {t.nav.book}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

import React from "react";
import { useLanguage } from "./LanguageProvider";
import { MapPin, Clock, Phone, Navigation, Instagram } from "lucide-react";
import { motion } from "motion/react";

export const Contacts: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="contacts" className="py-24 bg-charcoal text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Info Side */}
          <div className="space-y-16">
            <div>
              <span className="text-gold tracking-[4px] uppercase text-[10px] font-bold block mb-4">
                Inquiries & Reservations
              </span>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-serif font-normal mb-8 leading-tight tracking-tight"
              >
                {t.contacts.title}
              </motion.h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-12">
              <div className="space-y-1">
                <span className="text-gold uppercase text-[10px] tracking-[2px] font-bold block mb-2 opacity-80">
                  Address
                </span>
                <p className="text-lg text-white font-serif">{t.contacts.address}</p>
                <p className="text-sm text-secondary italic">{t.contacts.landmark}</p>
              </div>

              <div className="space-y-1">
                <span className="text-gold uppercase text-[10px] tracking-[2px] font-bold block mb-2 opacity-80">
                  Opening Hours
                </span>
                <p className="text-lg text-white font-serif">{t.contacts.hours}</p>
                <p className="text-sm text-secondary italic">Everyday</p>
              </div>
            </div>

            <div className="pt-10 flex flex-col sm:flex-row gap-6">
              <a
                href="https://wa.me/996555123456"
                className="flex items-center justify-center gap-3 bg-gold text-charcoal px-10 py-5 rounded-[2px] font-bold uppercase tracking-[1.5px] hover:brightness-110 transition-all text-sm"
              >
                <Phone className="w-4 h-4" />
                {t.contacts.whatsapp}
              </a>
              
              <a
                href="https://www.google.com/maps/search/?api=1&query=Jalal-Abad+Lenin+142"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 border border-white/20 px-10 py-5 rounded-[2px] font-bold uppercase tracking-[1.5px] hover:bg-white/5 transition-all text-sm"
              >
                <Navigation className="w-4 h-4" />
                Open Maps
              </a>
            </div>

            <div className="pt-8 border-t border-white/5">
              <span className="text-gold uppercase text-[10px] tracking-[4px] font-bold block mb-6 opacity-80">
                {t.contacts.socials}
              </span>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/andalus.kg?igsh=NjVqaWtxbmg3ZGox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 px-6 py-4 rounded-[2px] border border-white/10 transition-all"
                >
                  <div className="p-2 bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] rounded-[4px] shadow-lg shadow-pink-500/20 group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-serif text-lg tracking-wide">{t.contacts.instagram}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Large Visual Card */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.98 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative rounded-[2px] overflow-hidden aspect-video lg:aspect-[4/5] bg-card border border-white/5 shadow-2xl flex items-center justify-center"
          >
            <div className="absolute inset-0 opacity-20">
               <img 
                 src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2070" 
                 alt="Contact Background" 
                 className="w-full h-full object-cover grayscale"
               />
            </div>
            <div className="relative z-10 text-center p-12">
               <div className="mb-8 inline-block p-5 bg-charcoal border border-gold/20 rounded-full shadow-lg shadow-gold/5">
                  <MapPin className="w-10 h-10 text-gold" />
               </div>
               <h3 className="text-3xl font-serif mb-6 text-gold italic">Visit Us</h3>
               <p className="text-secondary text-sm max-w-xs mx-auto mb-10 leading-relaxed font-light">
                 Located in the heart of Jalal-Abad, we invite you to experience the ultimate fusion of luxury and taste.
               </p>
               <div className="w-16 h-[1px] bg-gold/30 mx-auto" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

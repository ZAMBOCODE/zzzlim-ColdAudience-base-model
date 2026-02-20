import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LINKS, SECTION_IDS } from '../constants';
import { Check } from 'lucide-react';

export const ProductSpotlight: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  const features = ["Melatonin & L-Tryptophan", "Komplex aus B-Vitaminen", "Safran-Extrakt", "Nopal-Kaktus Pulver"];

  return (
    <section id={SECTION_IDS.PRODUCT} ref={ref} className="py-32 px-6 bg-cream overflow-hidden">
      <div className="container mx-auto max-w-6xl relative">
        
        {/* Decorative Background Text */}
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[15vw] md:text-[18vw] font-serif text-burgundy/5 font-bold leading-none whitespace-nowrap">
            RECHARGE
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Image Side with Parallax */}
          <motion.div style={{ y, scale }} className="order-2 md:order-1 flex justify-center">
            {/* Placeholder for Product Image - Styled to look like a premium bottle */}
            <div className="relative w-64 h-[450px] md:w-80 md:h-[550px] bg-gradient-to-br from-white to-gray-100 rounded-[3rem] shadow-2xl border border-white/50 flex flex-col items-center justify-between p-8 overflow-hidden group">
               {/* Bottle Label Simulation */}
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/600/900?grayscale&blur=2')] opacity-10 bg-cover"></div>
               <div className="w-full h-full border border-burgundy/10 rounded-[2.5rem] p-6 flex flex-col items-center justify-center z-10 bg-white/30 backdrop-blur-sm">
                  <div className="text-burgundy font-serif text-3xl font-bold tracking-tighter mb-2">zZzlim®</div>
                  <div className="text-dark/60 text-xs tracking-[0.2em] uppercase mb-12">Monatskur</div>
                  <div className="w-12 h-12 border border-burgundy/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-xs font-mono">30</span>
                  </div>
                  <div className="text-[10px] text-center text-muted uppercase tracking-widest">Nahrungsergänzung</div>
               </div>
               
               {/* Reflection/Shine */}
               <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/40 to-transparent pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="order-1 md:order-2 space-y-8 md:pl-12">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-6xl text-dark leading-[1.1] mb-6">
                Unterstützung für <br/> <span className="text-burgundy italic">deine Abendroutine.</span>
              </h2>
              <p className="text-lg text-muted mb-8 leading-relaxed">
                Hochwertige Inhaltsstoffe, intelligent kombiniert. 
                Entwickelt von Experten für eine neue Kultur des Schlafens.
                100% Vegan. Made in Germany.
              </p>

              <ul className="space-y-4 mb-10">
                {features.map((feature, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-dark font-medium font-serif"
                  >
                    <div className="w-6 h-6 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy">
                      <Check size={14} />
                    </div>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <a 
                href={LINKS.SHOP} 
                className="inline-block w-full md:w-auto text-center bg-burgundy text-white font-sans font-medium px-8 py-4 rounded-lg tracking-wide hover:bg-burgundy/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                JETZT KOSTENLOS TESTEN
              </a>
              <p className="mt-4 text-xs text-muted text-center md:text-left">
                *Nur solange der Vorrat reicht. Versandkostenfrei ab 50€.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
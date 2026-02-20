import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SECTION_IDS } from '../constants';
import { MoonStar, Zap, Activity } from 'lucide-react';

const pillars = [
  {
    id: 1,
    title: "1. Sanfter Schlafbeginn",
    icon: MoonStar,
    desc: "Melatonin trägt dazu bei, die Einschlafzeit zu verkürzen. L-Tryptophan dient als Vorstufe für die körpereigene Serotonin- und Melatoninbildung. Ein sanfter Übergang in die Nacht.",
    color: "bg-[#2A2A2A]"
  },
  {
    id: 2,
    title: "2. Nächtlicher Stoffwechsel",
    icon: Activity,
    desc: "Zink trägt zu einem normalen Säure-Basen-Stoffwechsel bei. Chrom unterstützt den Makronährstoff-Stoffwechsel. Deine Regeneration läuft im Hintergrund optimal ab.",
    color: "bg-[#851330]"
  },
  {
    id: 3,
    title: "3. Tägliche Vitalität",
    icon: Zap,
    desc: "Ausgeruht aufwachen. Vitamin B6 trägt zur Verringerung von Müdigkeit und Ermüdung bei und unterstützt die normale Funktion des Nervensystems. Für Energie am nächsten Morgen.",
    color: "bg-[#D4A373]"
  }
];

export const ThreePillars: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id={SECTION_IDS.PILLARS} ref={containerRef} className="relative bg-white py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Sticky Visual Side */}
          <div className="hidden lg:block relative h-full min-h-[500px]">
            <div className="sticky top-32 w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-cream flex items-center justify-center">
              {/* Abstract Dynamic Visual based on scroll */}
              <motion.div 
                style={{ opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0]) }}
                className="absolute inset-0 flex items-center justify-center bg-indigo-950/5"
              >
                <MoonStar size={120} className="text-burgundy opacity-20" strokeWidth={0.5} />
              </motion.div>

              <motion.div 
                style={{ opacity: useTransform(scrollYProgress, [0.3, 0.6], [0, 1]) }}
                className="absolute inset-0 flex items-center justify-center bg-burgundy/5"
              >
                <Activity size={120} className="text-burgundy opacity-20" strokeWidth={0.5} />
              </motion.div>

              <motion.div 
                style={{ opacity: useTransform(scrollYProgress, [0.6, 1], [0, 1]) }}
                className="absolute inset-0 flex items-center justify-center bg-orange-100/30"
              >
                <Zap size={120} className="text-burgundy opacity-20" strokeWidth={0.5} />
              </motion.div>

              {/* Central Graphic */}
              <div className="relative z-10 w-64 h-64 rounded-full border border-burgundy/10 backdrop-blur-sm bg-white/30 flex items-center justify-center">
                 <div className="w-48 h-48 rounded-full bg-gradient-to-br from-cream to-white shadow-inner flex items-center justify-center">
                    <span className="font-serif text-burgundy text-2xl italic">zZzlim®</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Scrolling Text Side */}
          <div className="space-y-32 lg:py-12">
            <div className="lg:hidden mb-12">
               <span className="text-burgundy uppercase text-xs font-semibold tracking-widest">Wirkungsweise</span>
               <h2 className="font-serif text-4xl mt-4">Die 3 Säulen</h2>
            </div>

            {pillars.map((pillar) => (
              <motion.div 
                key={pillar.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 0.8 }}
                className="flex flex-col justify-center min-h-[40vh]"
              >
                <div className="w-16 h-16 rounded-2xl bg-cream border border-divider flex items-center justify-center mb-6 text-burgundy">
                  <pillar.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-dark mb-6 leading-tight">
                  {pillar.title}
                </h3>
                <p className="font-sans text-lg text-muted leading-relaxed max-w-md">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
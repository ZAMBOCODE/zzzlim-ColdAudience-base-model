import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SECTION_IDS } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { MoonStar, Zap, Activity } from 'lucide-react';

const pillars = [
  {
    id: 1,
    number: "01",
    title: "Unterstützung des Schlafbeginns",
    icon: MoonStar,
    points: [
      "Melatonin trägt dazu bei, die Einschlafzeit zu verkürzen.",
      "L-Tryptophan ist eine Vorstufe körpereigener Botenstoffe, die an der Schlaf-Wach-Regulation beteiligt sind.",
      "Guter Schlaf bildet die Grundlage für die nächtliche Regeneration."
    ],
    accent: "from-indigo-50 to-cream"
  },
  {
    id: 2,
    number: "02",
    title: "Unterstützung des nächtlichen Stoffwechsels",
    icon: Activity,
    points: [
      "Zink trägt zu einem normalen Kohlenhydratstoffwechsel bei.",
      "Chrom trägt zur Aufrechterhaltung eines normalen Blutzuckerspiegels bei.",
      "B-Vitamine tragen zu einem normalen Energiestoffwechsel bei.",
      "Die Nacht ist eine Phase der Neuordnung und Regeneration."
    ],
    accent: "from-rose-50 to-cream"
  },
  {
    id: 3,
    number: "03",
    title: "Unterstützung der täglichen Vitalität",
    icon: Zap,
    points: [
      "Niacin trägt zu einer normalen psychischen Funktion bei.",
      "Vitamin B6 trägt zu einer normalen Funktion des Nervensystems bei.",
      "Biotin trägt zu einem normalen Energiestoffwechsel bei.",
      "Erholsamer Schlaf wirkt sich auf den nächsten Tag aus."
    ],
    accent: "from-amber-50/50 to-cream"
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

        <FadeIn className="text-center mb-6">
          <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold">
            Wirkungsweise
          </span>
        </FadeIn>

        <FadeIn delay={0.1} className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-dark leading-tight">
            Die 3 Säulen von <span className="text-burgundy italic">zZzlim®</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Sticky Visual Side */}
          <div className="hidden lg:block relative">
            <div className="sticky top-32">
              <div className="w-full aspect-square max-w-[480px] mx-auto rounded-3xl overflow-hidden bg-cream border border-divider/30 shadow-xl relative">
                {/* Phase visuals */}
                <motion.div
                  style={{ opacity: useTransform(scrollYProgress, [0, 0.2, 0.35], [1, 1, 0]) }}
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-50/80 to-cream"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 border border-burgundy/10 rounded-full flex items-center justify-center"
                  >
                    <MoonStar size={64} className="text-burgundy/20" strokeWidth={0.8} />
                  </motion.div>
                </motion.div>

                <motion.div
                  style={{ opacity: useTransform(scrollYProgress, [0.25, 0.4, 0.55, 0.7], [0, 1, 1, 0]) }}
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-rose-50/80 to-cream"
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-48 h-48 border border-burgundy/10 rounded-full flex items-center justify-center"
                  >
                    <Activity size={64} className="text-burgundy/20" strokeWidth={0.8} />
                  </motion.div>
                </motion.div>

                <motion.div
                  style={{ opacity: useTransform(scrollYProgress, [0.6, 0.75], [0, 1]) }}
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-50/60 to-cream"
                >
                  <motion.div
                    animate={{ rotate: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-48 h-48 border border-burgundy/10 rounded-full flex items-center justify-center"
                  >
                    <Zap size={64} className="text-burgundy/20" strokeWidth={0.8} />
                  </motion.div>
                </motion.div>

                {/* Center label */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="bg-white/70 backdrop-blur-md rounded-2xl px-6 py-4 shadow-sm border border-white/80">
                    <span className="font-serif text-burgundy text-xl italic">zZzlim®</span>
                    <p className="text-[10px] text-muted tracking-wider uppercase mt-1">Night Complex</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling pillars */}
          <div className="space-y-8">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`bg-gradient-to-br ${pillar.accent} border border-divider/30 rounded-2xl p-8 md:p-10 relative overflow-hidden`}
              >
                {/* Number watermark */}
                <span className="absolute top-4 right-6 font-serif text-6xl text-burgundy/[0.06] font-bold">
                  {pillar.number}
                </span>

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white border border-divider/40 flex items-center justify-center mb-5 text-burgundy shadow-sm">
                    <pillar.icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl text-dark mb-6 leading-tight">
                    {pillar.title}
                  </h3>

                  <ul className="space-y-3">
                    {pillar.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-burgundy/40 rounded-full mt-2.5 flex-shrink-0" />
                        <span className="font-sans text-muted text-[15px] leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}

            <FadeIn delay={0.2} className="text-center pt-4">
              <p className="font-serif text-xl text-dark italic">
                zZzlim® ist ein System – kein einzelner Wirkstoff.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
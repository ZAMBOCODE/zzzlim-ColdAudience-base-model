import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LINKS, SECTION_IDS } from '../constants';
import { FadeIn } from './ui/FadeIn';
import { Check } from 'lucide-react';

export const ProductSpotlight: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.96, 1]);

  const features = [
    "Melatonin & L-Tryptophan",
    "B-Vitamine & Zink & Chrom",
    "Safran-Extrakt",
    "Nopal-Kaktus-Pulver"
  ];

  return (
    <section id={SECTION_IDS.PRODUCT} ref={ref} className="py-32 px-6 bg-warm-gray overflow-hidden relative">
      <div className="container mx-auto max-w-6xl relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Product visual with parallax */}
          <motion.div style={{ y, scale }} className="order-2 md:order-1 flex justify-center">
            <div className="relative">
              {/* Product card */}
              <div className="relative w-64 h-[420px] md:w-72 md:h-[480px] bg-gradient-to-br from-white to-gray-50 rounded-[2.5rem] shadow-2xl border border-white/80 flex flex-col items-center justify-center p-8 overflow-hidden group">
                {/* Inner label */}
                <div className="w-full h-full border border-burgundy/10 rounded-[2rem] p-6 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm">
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="text-burgundy font-serif text-3xl font-bold tracking-tight mb-1">zZzlim®</div>
                    <div className="text-dark/50 text-[10px] tracking-[0.2em] uppercase text-center mb-10">Night Complex</div>
                  </motion.div>

                  <div className="w-16 h-16 border border-burgundy/15 rounded-full flex items-center justify-center mb-6">
                    <span className="text-sm font-serif text-dark/60">30</span>
                  </div>
                  <div className="text-[9px] text-center text-muted uppercase tracking-[0.15em]">
                    Monatskur · 30 Kapseln
                  </div>
                </div>

                {/* Shine effect */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                  className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none skew-x-12"
                />
              </div>

              {/* Decorative dot pattern */}
              <div className="absolute -bottom-6 -left-6 w-28 h-28 opacity-15" style={{
                backgroundImage: 'radial-gradient(circle, #851330 1px, transparent 1px)',
                backgroundSize: '8px 8px'
              }} />

              {/* Glow behind product */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-burgundy/[0.04] blur-[60px] rounded-full -z-10" />
            </div>
          </motion.div>

          {/* Text content */}
          <div className="order-1 md:order-2 space-y-8">
            <FadeIn>
              <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold mb-4 block">
                Das Produkt
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl text-dark leading-[1.1] mb-2">
                zZzlim® Night Complex
              </h2>
              <p className="font-serif text-xl text-burgundy italic mb-8">
                Unterstützung für deine Abendroutine.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <ul className="space-y-4 mb-10">
                {features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                    className="flex items-center gap-3 text-dark font-medium font-sans text-[15px]"
                  >
                    <div className="w-6 h-6 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy flex-shrink-0">
                      <Check size={13} strokeWidth={2.5} />
                    </div>
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.4}>
              <a
                href={LINKS.SHOP}
                className="inline-block bg-burgundy text-white font-sans font-medium px-8 py-4 rounded-full tracking-wide hover:bg-burgundy/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-burgundy/15 hover:-translate-y-0.5"
              >
                In Ruhe ausprobieren
              </a>
              <p className="mt-4 text-sm text-muted">
                30 Tage – eine Entscheidung ohne Stress.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
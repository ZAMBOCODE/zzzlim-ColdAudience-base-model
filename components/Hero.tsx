import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './ui/FadeIn';
import { ArrowDown, Shield, MapPin, Leaf } from 'lucide-react';
import { LINKS } from '../constants';

export const Hero: React.FC = () => {
  const scrollToProblem = () => {
    document.getElementById('problem-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-28 pb-16 overflow-hidden grain">

      <div className="max-w-4xl mx-auto space-y-8 z-10">
        <FadeIn delay={0.1}>
          <p className="text-burgundy font-medium tracking-[0.25em] text-[11px] uppercase mb-4">
            Wissenschaftliche Abendroutine
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.08] text-dark font-light">
            Schlaf ist keine Pause.
            <br />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="italic text-burgundy"
            >
              Schlaf ist Reparatur.
            </motion.span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.5}>
          <p className="font-sans text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed mt-6">
            Wenn du nachts hellwach bist oder morgens gerädert aufwachst,
            liegt das oft nicht an dir – sondern an deinem Nervensystem
            und deiner Abendroutine.
          </p>
        </FadeIn>

        <FadeIn delay={0.7} className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={scrollToProblem}
            className="group flex items-center gap-2.5 text-dark font-medium text-sm border border-dark/15 px-7 py-3.5 rounded-full hover:border-burgundy hover:text-burgundy transition-all duration-300"
          >
            Warum das passiert
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
          </button>

          <a
            href={LINKS.SHOP}
            className="inline-flex items-center gap-2 bg-burgundy text-white font-medium text-sm px-7 py-3.5 rounded-full hover:bg-burgundy/90 transition-all duration-300 hover:shadow-lg hover:shadow-burgundy/20 hover:-translate-y-0.5"
          >
            In Ruhe ausprobieren
          </a>
        </FadeIn>

        {/* Trust Line */}
        <FadeIn delay={0.9}>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 text-xs text-muted/70">
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-burgundy/50" />
              In Deutschland entwickelt
            </span>
            <span className="hidden sm:inline text-divider">·</span>
            <span className="flex items-center gap-1.5">
              <Shield size={12} className="text-burgundy/50" />
              Produziert in der EU
            </span>
            <span className="hidden sm:inline text-divider">·</span>
            <span className="flex items-center gap-1.5">
              <Leaf size={12} className="text-burgundy/50" />
              Nahrungsergänzungsmittel
            </span>
          </div>
        </FadeIn>
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[5%] left-[0%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-rose-100/40 rounded-full blur-[100px] float-slow"></div>
        <div className="absolute bottom-[5%] right-[0%] w-[45vw] h-[45vw] max-w-[550px] max-h-[550px] bg-indigo-50/50 rounded-full blur-[100px] float-slower"></div>
        <div className="absolute top-[40%] left-[40%] w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-burgundy/[0.03] rounded-full blur-[80px] float-slow" style={{ animationDelay: '-4s' }}></div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent pointer-events-none z-10"></div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-dark/15 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1 h-2 bg-burgundy/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
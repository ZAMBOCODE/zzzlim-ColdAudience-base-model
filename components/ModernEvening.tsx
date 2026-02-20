import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, AnimatedDivider } from './ui/FadeIn';
import { Smartphone, UtensilsCrossed, Zap } from 'lucide-react';

const signals = [
  {
    icon: UtensilsCrossed,
    label: "Späte Mahlzeiten",
    desc: "Der Körper wechselt in den Verdauungsmodus statt in den Ruhemodus."
  },
  {
    icon: Smartphone,
    label: "Bildschirmlicht",
    desc: "Blaues Licht signalisiert dem Gehirn: Es ist noch Tag."
  },
  {
    icon: Zap,
    label: "Stress bis spät",
    desc: "Cortisol bleibt hoch – das Nervensystem bleibt im Leistungsmodus."
  }
];

export const ModernEvening: React.FC = () => {
  return (
    <section className="py-24 md:py-32 px-6 bg-dark text-cream relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark to-[#1e1016] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <FadeIn>
          <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold mb-6 block text-center">
            Das Problem
          </span>
        </FadeIn>

        <FadeIn delay={0.1} className="text-center mb-8">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-tight">
            Unser moderner Abend
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} className="text-center mb-16">
          <p className="font-sans text-lg text-cream/60 max-w-2xl mx-auto leading-relaxed">
            Späte Mahlzeiten, Bildschirmlicht und Stress bis kurz vor dem
            Einschlafen senden Aktivitätssignale an den Körper. Für ihn beginnt
            die Nacht dadurch oft zu spät.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.15}>
          {signals.map((item, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0 }
              }}
              className="group bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] p-8 rounded-2xl text-center hover:bg-white/[0.07] transition-all duration-500"
            >
              <div className="w-14 h-14 mx-auto bg-burgundy/20 rounded-2xl flex items-center justify-center mb-5 text-burgundy group-hover:scale-110 transition-transform duration-300">
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg text-cream mb-3">{item.label}</h3>
              <p className="font-sans text-sm text-cream/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>

      {/* Decorative glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-burgundy/[0.06] blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};
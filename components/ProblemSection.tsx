import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, AnimatedDivider } from './ui/FadeIn';
import { Brain, Clock, Repeat, BatteryWarning } from 'lucide-react';
import { SECTION_IDS } from '../constants';

const problems = [
  {
    icon: BatteryWarning,
    title: "Todmüde – aber Kopf hellwach",
    desc: "Dein Körper will schlafen, aber dein Nervensystem kommt nicht zur Ruhe."
  },
  {
    icon: Clock,
    title: "Nachts zwischen 2–4 Uhr wach",
    desc: "Du schläfst ein – und wachst mitten in der Nacht wieder auf, ohne Grund."
  },
  {
    icon: Repeat,
    title: "Gedankenkarussell im Bett",
    desc: "Anstatt einzuschlafen, kreisen die Gedanken. Der Kopf schaltet nicht ab."
  },
  {
    icon: Brain,
    title: "Morgens gerädert aufwachen",
    desc: "Der Wecker klingelt, aber die Erholung hat gefehlt. Der Tag beginnt schwer."
  }
];

export const ProblemSection: React.FC = () => {
  return (
    <section id={SECTION_IDS.PROBLEM} className="py-24 md:py-32 px-6 bg-white/60 relative">
      <div className="container mx-auto max-w-6xl">
        <FadeIn className="mb-6 text-center">
          <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold">Kommt dir bekannt vor?</span>
        </FadeIn>

        <FadeIn delay={0.1} className="mb-16 text-center">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-dark leading-tight">
            Viele kennen <span className="text-burgundy italic">diese Nächte.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.15} className="mb-16 text-center">
          <p className="font-sans text-lg text-muted max-w-xl mx-auto leading-relaxed">
            Du bist müde, freust dich aufs Bett – und liegst trotzdem wach.
            Oder du schläfst ein und wachst mitten in der Nacht wieder auf.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6" staggerDelay={0.12}>
          {problems.map((item, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{
                y: -6,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group bg-cream border border-divider/60 p-8 md:p-10 rounded-2xl transition-shadow duration-500 hover:shadow-xl hover:shadow-burgundy/[0.06] relative overflow-hidden"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-burgundy/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 text-burgundy shadow-sm border border-divider/40 group-hover:scale-110 transition-transform duration-300">
                  <item.icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-dark mb-3">{item.title}</h3>
                <p className="font-sans text-muted leading-relaxed text-[15px]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.3} className="mt-16 text-center">
          <p className="font-serif text-xl md:text-2xl text-dark/80 italic">
            Du bist damit nicht allein.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};
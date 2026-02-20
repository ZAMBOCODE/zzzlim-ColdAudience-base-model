import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, AnimatedDivider } from './ui/FadeIn';
import { SunDim, UtensilsCrossed, CalendarClock } from 'lucide-react';

const habits = [
  {
    icon: SunDim,
    text: "Licht und Bildschirmzeit reduzieren"
  },
  {
    icon: UtensilsCrossed,
    text: "Späte Mahlzeiten vermeiden"
  },
  {
    icon: CalendarClock,
    text: "Eine konstante Abendroutine entwickeln"
  }
];

export const EveningRoutine: React.FC = () => {
  return (
    <section className="py-24 md:py-32 px-6 bg-cream relative overflow-hidden">
      <div className="container mx-auto max-w-5xl">

        {/* Abendroutine */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <div>
            <FadeIn>
              <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold mb-6 block">
                Die Lösung
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-dark leading-tight mb-8">
                Deine <span className="italic text-burgundy">Abendroutine</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-sans text-lg text-muted leading-relaxed mb-10">
                Schon kleine Veränderungen können helfen. Der wichtigste Faktor
                ist nicht Perfektion, sondern Konstanz.
              </p>
            </FadeIn>

            <StaggerContainer className="space-y-5" staggerDelay={0.12}>
              {habits.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 }
                  }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 flex-shrink-0 bg-white border border-divider/60 rounded-xl flex items-center justify-center text-burgundy group-hover:bg-burgundy group-hover:text-white transition-all duration-300 shadow-sm">
                    <item.icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-dark text-[15px] md:text-base">{item.text}</span>
                </motion.div>
              ))}
            </StaggerContainer>

            <FadeIn delay={0.5} className="mt-10">
              <p className="font-serif text-lg italic text-burgundy/80">
                Konstanz ist wichtiger als Perfektion.
              </p>
            </FadeIn>
          </div>

          {/* Visual side */}
          <FadeIn delay={0.2} direction="left">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-warm-gray to-white border border-divider/30 overflow-hidden shadow-lg flex items-center justify-center relative">
                {/* Abstract evening visual */}
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 via-transparent to-burgundy/5" />
                <div className="absolute top-8 right-8 w-24 h-24 bg-burgundy/[0.06] rounded-full blur-xl" />
                <div className="absolute bottom-12 left-8 w-32 h-32 bg-indigo-100/50 rounded-full blur-xl" />

                <div className="relative z-10 text-center p-8">
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-28 h-28 mx-auto bg-white/60 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 shadow-inner border border-white/80"
                  >
                    <span className="font-serif text-burgundy text-3xl">☽</span>
                  </motion.div>
                  <p className="font-serif text-dark/60 text-sm italic">Jeden Abend das gleiche Ritual</p>
                </div>
              </div>

              {/* Decorative dot pattern */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 opacity-20" style={{
                backgroundImage: 'radial-gradient(circle, #851330 1px, transparent 1px)',
                backgroundSize: '8px 8px'
              }} />
            </div>
          </FadeIn>
        </div>

        <AnimatedDivider />

        {/* Warum zZzlim entwickelt wurde */}
        <div className="pt-24 md:pt-32 max-w-3xl mx-auto text-center">
          <FadeIn>
            <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold mb-6 block">
              Die Idee
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-dark leading-tight mb-10">
              Warum zZzlim® <span className="italic text-burgundy">entwickelt</span> wurde
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="font-sans text-lg text-muted leading-relaxed mb-8">
              Viele Menschen wissen heute, dass guter Schlaf nicht erst im Bett
              beginnt. Trotzdem ist es im Alltag schwer, jeden Abend dieselben
              Signale an den Körper zu senden.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="font-sans text-lg text-muted leading-relaxed mb-10">
              zZzlim® wurde als Begleiter einer konsequenten Abendroutine
              entwickelt. Eine kleine Handlung am Abend, die jeden Tag gleich
              ist und den Körper daran erinnert, dass die Nacht beginnt.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="inline-flex items-center gap-3 bg-white border border-divider/50 rounded-full px-6 py-3 shadow-sm">
              <div className="w-2 h-2 bg-burgundy rounded-full animate-pulse" />
              <span className="font-sans text-sm text-dark/70">Ein Ritual. Jeden Abend. Einfach & konstant.</span>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
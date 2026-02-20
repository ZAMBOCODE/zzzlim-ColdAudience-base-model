import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn, AnimatedDivider, ParallaxWrapper } from './ui/FadeIn';

export const Education: React.FC = () => {
  return (
    <section className="py-24 md:py-32 px-6 bg-cream relative overflow-hidden">
      {/* Decorative side elements */}
      <ParallaxWrapper speed={0.15} className="absolute top-20 -left-20 w-40 h-40 border border-burgundy/5 rounded-full pointer-events-none" />
      <ParallaxWrapper speed={-0.1} className="absolute bottom-20 -right-16 w-56 h-56 border border-burgundy/5 rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-3xl relative z-10">
        <FadeIn>
          <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold mb-6 block text-center">
            Die Wissenschaft
          </span>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-dark leading-tight mb-12 text-center">
            Was im Schlaf <span className="italic text-burgundy">wirklich</span> passiert
          </h2>
        </FadeIn>

        <div className="space-y-10">
          <FadeIn delay={0.2}>
            <p className="font-sans text-lg md:text-xl text-muted leading-relaxed text-center">
              Schlaf ist keine passive Pause. Während der Nacht laufen im Körper
              zahlreiche Prozesse ab, die für Regeneration und Erholung
              entscheidend sind.
            </p>
          </FadeIn>

          <AnimatedDivider className="max-w-[120px] mx-auto" />

          <FadeIn delay={0.3}>
            <p className="font-sans text-lg md:text-xl text-muted leading-relaxed text-center">
              Das Nervensystem fährt Schritt für Schritt herunter und wechselt
              vom Aktivitäts- in den Ruhemodus. Gleichzeitig verarbeitet das
              Gehirn Eindrücke des Tages und unterstützt die mentale Erholung.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="font-sans text-lg md:text-xl text-muted leading-relaxed text-center">
              Auch hormonelle Prozesse folgen einem natürlichen Rhythmus. In der
              Nacht stellt der Körper wichtige Signale um, die eng mit
              Regeneration und Energiehaushalt verbunden sind.
            </p>
          </FadeIn>

          <AnimatedDivider className="max-w-[120px] mx-auto" />

          <FadeIn delay={0.5}>
            <motion.p
              className="font-serif text-xl md:text-2xl text-dark leading-relaxed text-center italic"
            >
              Viele dieser Abläufe beginnen jedoch nicht erst im Bett.
              Sie starten bereits Stunden davor – mit den Signalen,
              die wir unserem Körper am Abend senden.
            </motion.p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
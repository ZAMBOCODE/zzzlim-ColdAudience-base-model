import React from 'react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer } from './ui/FadeIn';
import { Brain, Clock, BatteryWarning, Moon } from 'lucide-react';
import { SECTION_IDS } from '../constants';

const problems = [
  {
    icon: Brain,
    title: "Das Gedankenkarussell",
    desc: "Wenn der Kopf einfach nicht abschaltet, obwohl der Körper müde ist."
  },
  {
    icon: Clock,
    title: "Wach zwischen 2-4 Uhr",
    desc: "Nächtliches Aufwachen, oft verbunden mit einer hohen Cortisol-Ausschüttung."
  },
  {
    icon: BatteryWarning,
    title: "Morgens wie erschlagen",
    desc: "Der Wecker klingelt, aber die Erholung hat gefehlt. Der Start in den Tag fällt schwer."
  },
  {
    icon: Moon,
    title: "Fehlende Schlaftiefe",
    desc: "Oberflächlicher Schlaf, der wichtige Reparaturprozesse des Körpers nicht zulässt."
  }
];

export const ProblemSection: React.FC = () => {
  return (
    <section id={SECTION_IDS.PROBLEM} className="py-24 md:py-32 px-6 bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <FadeIn className="mb-16 md:mb-24 text-center md:text-left">
          <h2 className="font-serif text-4xl md:text-5xl text-dark mb-6">
            Viele kennen <span className="text-burgundy italic">diese Nächte.</span>
          </h2>
          <div className="h-px w-24 bg-burgundy/30 mx-auto md:mx-0"></div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((item, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(133, 19, 48, 0.1)" }}
              className="bg-cream border border-divider p-8 md:p-10 rounded-2xl transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-burgundy shadow-sm">
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-dark mb-4">{item.title}</h3>
              <p className="font-sans text-muted leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};
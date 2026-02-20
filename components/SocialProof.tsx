import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn, StaggerContainer } from './ui/FadeIn';
import { Quote, Plus, Minus, Star } from 'lucide-react';
import { SECTION_IDS } from '../constants';

const testimonials = [
  {
    text: "Keine Hungerattacken mehr – trotz Wechseljahren und unverändertem Alltag. Endlich ruhig schlafen und sich wieder wohlfühlen.",
    author: "Christine J.",
    age: "53 J.",
    headline: "Besseres Durchschlafen!"
  },
  {
    text: "Nur 5 h Schlaf? Das war einmal! Süßes Verlangen weg, laut App perfekter Schlaf – ganz ohne Mittagsschlaf.",
    author: "Ulrich R.",
    age: "74 J.",
    headline: "Wieder wach und ausgeglichen"
  },
  {
    text: "Mein Schlafverhalten hat sich sehr schnell verbessert und die Lust auf irgendwelche Snacks ist extrem zurückgegangen. Die Anzeige auf meiner Waage bewegt sich in die richtige Richtung.",
    author: "Ronald J.",
    age: "",
    headline: "Schnelle Verbesserung"
  },
  {
    text: "Seit ich zZzlim nutze, schlafe ich endlich besser, tiefer und wache erholt auf. Auch mein Heißhunger auf Süßes ist deutlich weniger geworden. Ich fühle mich entspannter, ausgeglichener und einfach rundherum wohler – absolut empfehlenswert!",
    author: "Monika B.",
    age: "54 J.",
    headline: "Rundherum wohler"
  }
];

const faqs = [
  {
    q: "Ist zZzlim® ein Medikament?",
    a: "Nein, es handelt sich um ein Nahrungsergänzungsmittel."
  },
  {
    q: "Macht zZzlim® abhängig?",
    a: "Nein, es enthält keine Stoffe mit Abhängigkeitspotenzial."
  },
  {
    q: "Wann einnehmen?",
    a: "Abends vor dem Schlafengehen, idealerweise 30–60 Minuten vorher, mit ausreichend Wasser."
  },
  {
    q: "Wann merkt man etwas?",
    a: "Erfahrungen können individuell unterschiedlich sein. Viele Nutzer berichten von positiven Veränderungen innerhalb der ersten Wochen."
  }
];

export const SocialProof: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section className="bg-white">

      {/* Testimonials */}
      <div className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <FadeIn className="text-center mb-6">
            <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold">
              Erfahrungen
            </span>
          </FadeIn>

          <FadeIn delay={0.1} className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-dark">
              Das sagen Nutzer über <span className="italic text-burgundy">zZzlim®</span>
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.12}>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                className="bg-cream border border-divider/40 p-8 md:p-10 rounded-2xl relative group hover:shadow-lg hover:shadow-burgundy/[0.04] transition-shadow duration-500"
              >
                {/* Quote mark */}
                <Quote size={24} className="text-burgundy/15 mb-4" strokeWidth={1.5} />

                {/* Headline */}
                <h4 className="font-serif text-lg text-dark mb-3">{t.headline}</h4>

                {/* Quote text */}
                <p className="font-sans text-muted leading-relaxed text-[15px] mb-6">
                  „{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-dark text-sm">{t.author}</div>
                    {t.age && <div className="text-xs text-muted">{t.age}</div>}
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} size={12} className="text-burgundy/70 fill-burgundy/70" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* FAQ */}
      <div id={SECTION_IDS.FAQ} className="py-24 md:py-32 px-6 bg-cream">
        <div className="container mx-auto max-w-2xl">
          <FadeIn className="text-center mb-4">
            <span className="text-burgundy uppercase tracking-[0.25em] text-[11px] font-semibold">
              Wissenswertes
            </span>
          </FadeIn>

          <FadeIn delay={0.1} className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-dark">Häufige Fragen</h2>
          </FadeIn>

          <div className="space-y-0">
            {faqs.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="border-b border-divider/60"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                >
                  <span className={`font-serif text-lg transition-colors duration-300 pr-4 ${openFaq === idx ? 'text-burgundy' : 'text-dark group-hover:text-burgundy'}`}>
                    {item.q}
                  </span>
                  <span className="text-burgundy flex-shrink-0">
                    <motion.div
                      animate={{ rotate: openFaq === idx ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Plus size={20} />
                    </motion.div>
                  </span>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-muted font-sans leading-relaxed text-[15px]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};
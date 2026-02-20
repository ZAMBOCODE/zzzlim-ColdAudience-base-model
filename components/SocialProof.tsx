import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from './ui/FadeIn';
import { Quote, Plus, Minus } from 'lucide-react';
import { SECTION_IDS } from '../constants';

const testimonials = [
  {
    text: "Endlich ein Produkt, das nicht 'ausknockt', sondern mich sanft zur Ruhe kommen lässt. Ich fühle mich morgens wirklich erholt.",
    author: "Christine J.",
    role: "Verifizierte Käuferin"
  },
  {
    text: "Ich habe lange nach einer Unterstützung für meinen Stoffwechsel in der Nacht gesucht. zZzlim hat meine Routine komplett verändert.",
    author: "Ulrich R.",
    role: "Unternehmer"
  }
];

const faqs = [
  {
    q: "Wie nehme ich zZzlim® ein?",
    a: "Wir empfehlen die Einnahme von einer Kapsel etwa 30 bis 60 Minuten vor dem Schlafengehen mit ausreichend Wasser."
  },
  {
    q: "Macht zZzlim® abhängig?",
    a: "Nein. zZzlim® enthält keine süchtig machenden Substanzen. Es ist als Nahrungsergänzungsmittel konzipiert, das den natürlichen Rhythmus unterstützt."
  },
  {
    q: "Ist das Produkt vegan?",
    a: "Ja, zZzlim® ist zu 100% vegan, laktosefrei und glutenfrei."
  }
];

export const SocialProof: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section id={SECTION_IDS.FAQ} className="py-24 px-6 bg-white">
      <div className="container mx-auto max-w-5xl">
        
        {/* Testimonials */}
        <div className="mb-32">
           <FadeIn className="text-center mb-16">
             <Quote className="mx-auto text-burgundy/20 mb-6" size={48} />
             <h2 className="font-serif text-3xl md:text-4xl">Was andere sagen</h2>
           </FadeIn>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
             {testimonials.map((t, i) => (
               <FadeIn key={i} delay={i * 0.2} className="bg-cream p-8 md:p-12 rounded-2xl relative">
                  <p className="font-serif text-xl text-dark italic mb-6 leading-relaxed">"{t.text}"</p>
                  <div>
                    <div className="font-bold text-dark">{t.author}</div>
                    <div className="text-xs text-burgundy uppercase tracking-wider">{t.role}</div>
                  </div>
               </FadeIn>
             ))}
           </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-2xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Häufige Fragen</h2>
            <div className="h-px w-12 bg-burgundy mx-auto"></div>
          </FadeIn>

          <div className="space-y-4">
            {faqs.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="border-b border-divider"
              >
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                >
                  <span className={`font-serif text-lg transition-colors ${openFaq === idx ? 'text-burgundy' : 'text-dark group-hover:text-burgundy'}`}>
                    {item.q}
                  </span>
                  <span className="text-burgundy">
                    {openFaq === idx ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-muted font-sans leading-relaxed">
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
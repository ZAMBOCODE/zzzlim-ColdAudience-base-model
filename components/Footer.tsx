import React from 'react';
import { LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-cream py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-10">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4 text-burgundy">
              zZzlim<span className="text-sm align-top">®</span>
            </h3>
            <p className="text-white/50 text-sm max-w-xs leading-relaxed">
              Nahrungsergänzungsmittel für deine Abendroutine.
              Hergestellt in Deutschland unter höchsten Qualitätsstandards.
            </p>
          </div>

          <div className="flex flex-col space-y-3 text-sm text-white/60">
            <a href="#" className="hover:text-white transition-colors duration-300">Impressum</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors duration-300">AGB</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Widerrufsrecht</a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-[11px] text-white/30 leading-relaxed text-justify md:text-left">
            WICHTIGER HINWEIS: Nahrungsergänzungsmittel dienen nicht als Ersatz für eine ausgewogene und abwechslungsreiche Ernährung sowie eine gesunde Lebensweise.
            Die angegebene empfohlene tägliche Verzehrmenge darf nicht überschritten werden. Außerhalb der Reichweite von kleinen Kindern aufbewahren.
            Nicht für Schwangere, Stillende sowie Kinder und Jugendliche geeignet. Bei Einnahme von Antidepressiva sollte vor dem Verzehr Rücksprache mit dem Arzt oder Therapeuten gehalten werden.
            Nach Einnahme des Produktes ist die Fähigkeit zur Teilnahme am Straßenverkehr möglicherweise beeinträchtigt.
          </p>
          <div className="mt-8 text-center text-white/15 text-xs">
            © {new Date().getFullYear()} zZzlim® GmbH. Alle Rechte vorbehalten.
          </div>
        </div>
      </div>
    </footer>
  );
};
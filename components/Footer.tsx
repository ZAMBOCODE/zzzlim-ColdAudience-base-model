import React from 'react';
import { LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-cream py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-10">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">zZzlim®</h3>
            <p className="text-white/60 text-sm max-w-xs">
              Premium Nahrungsergänzungsmittel für Schlaf und Stoffwechsel. 
              Hergestellt in Deutschland unter höchsten Qualitätsstandards.
            </p>
          </div>
          
          <div className="flex flex-col space-y-2 text-sm text-white/80">
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
            <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors">AGB</a>
            <a href="#" className="hover:text-white transition-colors">Widerrufsrecht</a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-xs text-white/40 leading-relaxed text-justify md:text-left">
            WICHTIGER HINWEIS: Nahrungsergänzungsmittel dienen nicht als Ersatz für eine ausgewogene und abwechslungsreiche Ernährung sowie eine gesunde Lebensweise. 
            Die angegebene empfohlene tägliche Verzehrmenge darf nicht überschritten werden. Außerhalb der Reichweite von kleinen Kindern aufbewahren. 
            Nicht für Schwangere, Stillende sowie Kinder und Jugendliche geeignet. Bei Einnahme von Antidepressiva sollte vor dem Verzehr Rücksprache mit dem Arzt oder Therapeuten gehalten werden. 
            Nach Einnahme des Produktes ist die Fähigkeit zur Teilnahme am Straßenverkehr möglicherweise beeinträchtigt.
          </p>
          <div className="mt-8 text-center text-white/20 text-xs">
            © {new Date().getFullYear()} zZzlim® GmbH. Alle Rechte vorbehalten.
          </div>
        </div>
      </div>
    </footer>
  );
};
import React from 'react';
import { FadeIn } from './ui/FadeIn';

export const Education: React.FC = () => {
  return (
    <section className="py-24 px-6 border-t border-divider bg-cream">
      <div className="container mx-auto max-w-4xl text-center">
        <FadeIn>
          <span className="text-burgundy uppercase tracking-widest text-xs font-semibold mb-6 block">Die Wissenschaft</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-dark leading-tight mb-8">
            Dein Körper arbeitet, <br/> während du ruhst.
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="font-sans text-lg md:text-xl text-muted space-y-8 leading-relaxed text-justify md:text-center max-w-2xl mx-auto">
            <p>
              In der Nacht schaltet der Körper vom Leistungs- in den Reparaturmodus. 
              Zellteilung, Hormonregulierung und der Abtransport von Stoffwechselendprodukten 
              laufen auf Hochtouren.
            </p>
            <div className="h-px w-16 bg-divider mx-auto"></div>
            <p>
              <strong className="text-dark font-medium">zZzlim®</strong> ist nicht einfach ein Schlafmittel. 
              Es ist ein Begleiter deiner Abendroutine, entwickelt, um diese natürlichen Prozesse 
              sanft zu unterstützen – ohne Gewöhnungseffekt, sondern als Nährstoff für dein System.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
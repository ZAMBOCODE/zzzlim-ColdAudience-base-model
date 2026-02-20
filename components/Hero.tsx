import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToProblem = () => {
    document.getElementById('problem-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 pb-12 overflow-hidden">
      
      <div className="max-w-4xl mx-auto space-y-8 z-10">
        <FadeIn delay={0.1}>
          <p className="text-burgundy font-medium tracking-widest text-xs uppercase mb-4">
            Wissenschaftliche Abendroutine
          </p>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] md:leading-[1.1] text-dark font-light">
            Schlaf ist keine Pause. <br />
            <span className="italic text-burgundy">Schlaf ist Reparatur.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="font-sans text-lg md:text-xl text-muted max-w-xl mx-auto leading-relaxed mt-6">
            Entdecke die Bedeutung deines nächtlichen Stoffwechsels. 
            Eine Formel für dein Nervensystem und eine neue Qualität der Ruhe.
          </p>
        </FadeIn>

        <FadeIn delay={0.6} className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={scrollToProblem}
            className="group flex items-center gap-2 text-dark font-medium border-b border-dark/30 pb-1 hover:border-burgundy hover:text-burgundy transition-all"
          >
            Warum das passiert
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </FadeIn>
      </div>

      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-30">
         <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-rose-100 rounded-full blur-3xl mix-blend-multiply filter opacity-50 animate-pulse" style={{ animationDuration: '8s' }}></div>
         <div className="absolute bottom-[10%] right-[5%] w-[35vw] h-[35vw] bg-slate-200 rounded-full blur-3xl mix-blend-multiply filter opacity-50 animate-pulse" style={{ animationDuration: '10s' }}></div>
      </div>
    </section>
  );
};
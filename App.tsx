import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { Education } from './components/Education';
import { ModernEvening } from './components/ModernEvening';
import { EveningRoutine } from './components/EveningRoutine';
import { ThreePillars } from './components/ThreePillars';
import { ProductSpotlight } from './components/ProductSpotlight';
import { SocialProof } from './components/SocialProof';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream text-dark antialiased overflow-x-hidden selection:bg-burgundy selection:text-white">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <Education />
        <ModernEvening />
        <EveningRoutine />
        <ThreePillars />
        <ProductSpotlight />
        <SocialProof />
      </main>
      <Footer />
    </div>
  );
}

export default App;
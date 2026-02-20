import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { Education } from './components/Education';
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
        <ThreePillars />
        <ProductSpotlight />
        <SocialProof />
      </main>
      <Footer />
    </div>
  );
}

export default App;
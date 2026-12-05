import React from 'react';
import { SamuraiHero } from './components/SamuraiHero';
import { PortfolioSections } from './components/PortfolioSections';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#090C12] text-slate-100">
      <main>
        <SamuraiHero />
        <PortfolioSections />
      </main>
    </div>
  );
};

export default App;

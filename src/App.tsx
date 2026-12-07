import React, { useEffect, useState } from 'react';
import { ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { StudioHero } from './components/StudioHero';
import { BentoArsenal } from './components/BentoArsenal';
import { CapabilityMatrix } from './components/CapabilityMatrix';
import { RoninTerminal } from './components/RoninTerminal';
import { ChronicleSection } from './components/ChronicleSection';
import { ContactFooter } from './components/ContactFooter';
import { CommandPalette } from './components/CommandPalette';
import { ArchitectureModal } from './components/ArchitectureModal';

export const App: React.FC = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  // Global Cmd+K / Ctrl+K shortcut to toggle Command Palette
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#070A0F] text-slate-100 selection:bg-[#FF4500]/30">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <StudioHero />
        <BentoArsenal onInspectProject={setInspectedProject} />
        <CapabilityMatrix />
        <RoninTerminal onInspectProject={setInspectedProject} />
        <ChronicleSection />
        <ContactFooter />
      </main>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onInspectProject={setInspectedProject}
      />

      <ArchitectureModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
        onSelectProject={setInspectedProject}
      />
    </div>
  );
};

export default App;

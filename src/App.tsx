import React, { useState, useEffect } from 'react';
import { ViewTab } from './types';
import { Canvas3D } from './components/3d/Canvas3D';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Projects } from './components/Projects';
import { CertificationsAndAchievements } from './components/CertificationsAndAchievements';
import { ResumeViewer } from './components/ResumeViewer';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScreenBufferEffect } from './components/ScreenBufferEffect';
import { CommandPalette } from './components/CommandPalette';
import { TerminalModal } from './components/TerminalModal';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewTab>('overview');
  const [darkMode, setDarkMode] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bufferEnabled, setBufferEnabled] = useState(true);
  const [bufferTriggerCount, setBufferTriggerCount] = useState(0);

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [pwaInstallable, setPwaInstallable] = useState(false);

  // Toggle Dark / Light mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Global click handler to trigger screen buffering on user interactions
  const handleGlobalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only buffer if enabled
    if (!bufferEnabled) return;
    
    // Check if target is interactive (button, link, tab, input)
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('a') ||
      target.closest('input') ||
      target.closest('.interactive-node')
    ) {
      setBufferTriggerCount((prev) => prev + 1);
    }
  };

  const handleSelectView = (view: ViewTab) => {
    if (bufferEnabled) {
      setBufferTriggerCount((prev) => prev + 1);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    // Trigger PDF generation or download
    const cvElement = document.getElementById('printable-cv-area');
    if (cvElement) {
      window.print();
    } else {
      // Fallback: switch to resume tab and print
      setCurrentView('resume');
      setTimeout(() => {
        window.print();
      }, 300);
    }
  };

  const handleInstallPWA = () => {
    // Trigger install event if captured
    const event = new CustomEvent('trigger-pwa-install');
    window.dispatchEvent(event);
  };

  return (
    <div
      onClick={handleGlobalClick}
      className={`min-h-screen relative font-sans transition-colors duration-300 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* Interactive 3D Canvas Background */}
      <Canvas3D interactive={true} />

      {/* Futuristic Screen Buffer Overlay Animation */}
      <ScreenBufferEffect
        enabled={bufferEnabled}
        soundEnabled={soundEnabled}
        triggerCount={bufferTriggerCount}
      />

      {/* Main Header Navigation */}
      <Header
        currentView={currentView}
        onSelectView={handleSelectView}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onDownloadResume={handleDownloadResume}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        bufferEnabled={bufferEnabled}
        onToggleBuffer={() => setBufferEnabled(!bufferEnabled)}
        pwaInstallable={pwaInstallable}
        onInstallPWA={handleInstallPWA}
      />

      {/* Main Content Sections Routing */}
      <main className="relative z-10">
        {currentView === 'overview' && (
          <>
            <Hero
              onSelectView={handleSelectView}
              onOpenTerminal={() => setIsTerminalOpen(true)}
              onDownloadResume={handleDownloadResume}
            />
            <About />
            <Skills />
            <ExperienceTimeline />
            <Projects />
            <CertificationsAndAchievements />
            <Contact />
          </>
        )}

        {currentView === 'about' && (
          <div className="pt-6">
            <About />
          </div>
        )}

        {currentView === 'skills' && (
          <div className="pt-6">
            <Skills />
          </div>
        )}

        {currentView === 'experience' && (
          <div className="pt-6">
            <ExperienceTimeline />
          </div>
        )}

        {currentView === 'projects' && (
          <div className="pt-6">
            <Projects />
          </div>
        )}

        {currentView === 'resume' && (
          <div className="pt-6">
            <ResumeViewer onDownloadResume={handleDownloadResume} />
          </div>
        )}

        {currentView === 'contact' && (
          <div className="pt-6">
            <Contact />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectView={handleSelectView}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Command Palette Modal (Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectView={handleSelectView}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onDownloadResume={handleDownloadResume}
      />

      {/* Developer CLI Terminal Modal */}
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onDownloadResume={handleDownloadResume}
      />

      {/* PWA Mobile & Laptop Installation Banner */}
      <PWAInstallPrompt />
    </div>
  );
}

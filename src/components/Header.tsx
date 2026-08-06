import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Terminal,
  Search,
  Download,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Activity,
  Smartphone,
  Sparkles,
  User,
  Briefcase,
  FileText,
  Mail,
  Layers,
  Menu,
  X,
  Sliders
} from 'lucide-react';
import { ViewTab } from '../types';
import { personalInfo } from '../data/portfolioData';

interface HeaderProps {
  currentView: ViewTab;
  onSelectView: (view: ViewTab) => void;
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
  onDownloadResume: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  bufferEnabled: boolean;
  onToggleBuffer: () => void;
  pwaInstallable: boolean;
  onInstallPWA: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onSelectView,
  onOpenCommandPalette,
  onOpenTerminal,
  onDownloadResume,
  darkMode,
  onToggleDarkMode,
  soundEnabled,
  onToggleSound,
  bufferEnabled,
  onToggleBuffer,
  pwaInstallable,
  onInstallPWA
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ViewTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills (3D Matrix)', icon: Code2 },
    { id: 'experience', label: 'Experience & Edu', icon: Briefcase },
    { id: 'projects', label: 'Projects Matrix', icon: Layers },
    { id: 'resume', label: 'Interactive CV', icon: FileText },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleMobileNav = (id: ViewTab) => {
    onSelectView(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/90 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/80 shadow-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Developer Logo & Identity */}
          <div
            onClick={() => onSelectView('overview')}
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer group min-w-0 shrink-0"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300 shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-mono font-bold text-cyan-400 text-base sm:text-lg">
                NR
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white group-hover:text-cyan-400 transition truncate">
                  {personalInfo.shortName}
                </span>
                <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/50 rounded-full">
                  3D PORTFOLIO
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-mono text-slate-400 flex items-center gap-1 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="truncate">Full-Stack Dev</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-900/90 border border-slate-800 p-1.5 rounded-2xl shadow-inner">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectView(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Action Tools Bar */}
          <div className="hidden lg:flex items-center space-x-1.5 sm:space-x-2">
            
            {/* Command Search Bar Trigger */}
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-slate-300 px-2.5 py-1.5 rounded-xl border border-slate-800 text-xs font-mono transition"
              title="Search Palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline text-slate-400">Search...</span>
              <kbd className="hidden md:inline text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 border border-slate-700">⌘K</kbd>
            </button>

            {/* Terminal CLI Button */}
            <button
              onClick={onOpenTerminal}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-cyan-400 rounded-xl border border-slate-800 text-xs transition"
              title="Open Developer Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Screen Buffer Glitch Effect Toggle */}
            <button
              onClick={onToggleBuffer}
              className={`p-2 rounded-xl border text-xs transition flex items-center gap-1 ${
                bufferEnabled
                  ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                  : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
              title={bufferEnabled ? 'Click Screen Buffering: ON' : 'Click Screen Buffering: OFF'}
            >
              <Activity className={`w-4 h-4 ${bufferEnabled ? 'text-cyan-400 animate-pulse' : ''}`} />
              <span className="hidden xl:inline font-mono text-[11px]">{bufferEnabled ? 'BUFFER ON' : 'BUFFER OFF'}</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={onToggleSound}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 text-xs transition"
              title={soundEnabled ? 'Audio Effects: ON' : 'Audio Effects: OFF'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 text-xs transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
            </button>

            {/* PWA Mobile/Desktop Install Button */}
            <button
              onClick={onInstallPWA}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-md hover:brightness-110 transition"
              title="Install Portfolio as PWA App"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-200" />
              <span>Install App</span>
            </button>

            {/* Resume CV Download Button */}
            <button
              onClick={onDownloadResume}
              className="flex items-center space-x-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3.5 py-1.5 rounded-xl text-xs shadow-md shadow-cyan-500/20 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get CV</span>
            </button>
          </div>

          {/* Mobile Right Quick Action Buttons & Menu Toggle */}
          <div className="flex lg:hidden items-center space-x-1.5">
            
            {/* Quick Search Button */}
            <button
              onClick={onOpenCommandPalette}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-cyan-400 rounded-xl border border-slate-800 transition"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Quick Terminal Button */}
            <button
              onClick={onOpenTerminal}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-cyan-400 rounded-xl border border-slate-800 transition"
              title="Developer Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Install PWA Button */}
            <button
              onClick={onInstallPWA}
              className="p-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl text-xs shadow transition"
              title="Install Mobile App"
            >
              <Smartphone className="w-4 h-4" />
            </button>

            {/* Mobile Menu Drawer Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl border border-slate-800 transition relative"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>

        </div>

        {/* Mobile Horizontal Quick Navigation Bar (always accessible & scrollable) */}
        <div className="flex lg:hidden overflow-x-auto pb-2.5 pt-1 space-x-1.5 no-scrollbar scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectView(item.id)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition shrink-0 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/90 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3 h-3 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Menu (Expandable Panel) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-2xl px-4 py-6 space-y-6 shadow-2xl overflow-hidden"
          >
            {/* Nav Pages Section */}
            <div>
              <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-400 mb-3 px-1">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>PORTFOLIO SECTIONS</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleMobileNav(item.id)}
                      className={`flex items-center space-x-2 p-2.5 rounded-xl text-xs font-medium transition ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-md'
                          : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Developer Tools & Controls Section */}
            <div className="pt-2 border-t border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 mb-3 px-1">
                DEVELOPER TOOLS & PREFERENCES
              </div>

              <div className="grid grid-cols-2 gap-2">
                {/* CV Download */}
                <button
                  onClick={() => {
                    onDownloadResume();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center space-x-1.5 p-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </button>

                {/* App Install */}
                <button
                  onClick={() => {
                    onInstallPWA();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center space-x-1.5 p-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow transition"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Install App</span>
                </button>

                {/* Terminal */}
                <button
                  onClick={() => {
                    onOpenTerminal();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 p-2.5 bg-slate-900 text-cyan-400 rounded-xl border border-slate-800 text-xs transition"
                >
                  <Terminal className="w-4 h-4" />
                  <span>CLI Terminal</span>
                </button>

                {/* Screen Buffering Toggle */}
                <button
                  onClick={onToggleBuffer}
                  className={`flex items-center space-x-2 p-2.5 rounded-xl border text-xs transition ${
                    bufferEnabled
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-500/50'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  <Activity className={`w-4 h-4 ${bufferEnabled ? 'text-cyan-400 animate-pulse' : ''}`} />
                  <span>Buffer: {bufferEnabled ? 'ON' : 'OFF'}</span>
                </button>

                {/* Sound Toggle */}
                <button
                  onClick={onToggleSound}
                  className="flex items-center space-x-2 p-2.5 bg-slate-900 text-slate-300 rounded-xl border border-slate-800 text-xs transition"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
                  <span>Audio: {soundEnabled ? 'ON' : 'OFF'}</span>
                </button>

                {/* Theme Toggle */}
                <button
                  onClick={onToggleDarkMode}
                  className="flex items-center space-x-2 p-2.5 bg-slate-900 text-slate-300 rounded-xl border border-slate-800 text-xs transition"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
                  <span>{darkMode ? 'Dark Theme' : 'Light Theme'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


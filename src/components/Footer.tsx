import React from 'react';
import { ChevronUp, Github, Linkedin, Mail, Heart, Sparkles, Cpu } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { ViewTab } from '../types';

interface FooterProps {
  onSelectView: (view: ViewTab) => void;
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectView, onOpenTerminal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800/80 pt-12 pb-8 text-slate-400 font-sans z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Identity */}
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-extrabold text-white tracking-tight">
              {personalInfo.name}
            </h3>
            <p className="text-xs font-mono text-cyan-400">
              {personalInfo.title} • Dakhinkhan, Dhaka-1230, BD
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-4 text-xs font-mono">
            <button onClick={() => onSelectView('overview')} className="hover:text-cyan-400 transition">Overview</button>
            <button onClick={() => onSelectView('about')} className="hover:text-cyan-400 transition">About</button>
            <button onClick={() => onSelectView('skills')} className="hover:text-cyan-400 transition">Skills</button>
            <button onClick={() => onSelectView('projects')} className="hover:text-cyan-400 transition">Projects</button>
            <button onClick={() => onSelectView('resume')} className="hover:text-cyan-400 transition">Interactive CV</button>
            <button onClick={onOpenTerminal} className="hover:text-emerald-400 transition">Terminal</button>
            <button onClick={() => onSelectView('contact')} className="hover:text-cyan-400 transition">Contact</button>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-slate-900 hover:bg-slate-800 text-cyan-400 rounded-xl border border-slate-800 transition shadow"
            title="Scroll to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Built with React, NextJS patterns, TailwindCSS & Three.js 3D.</p>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>PWA & WebGL Active</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

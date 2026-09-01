import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Terminal, FileText, Code2, Briefcase, Mail, User, Sparkles, ArrowRight } from 'lucide-react';
import { ViewTab } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectView: (view: ViewTab) => void;
  onOpenTerminal: () => void;
  onDownloadResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectView,
  onOpenTerminal,
  onDownloadResume
}) => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          setSearch('');
          // triggers command palette open
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const commands = [
    { id: 'overview', label: 'Go to Overview & Hero', icon: User, action: () => { onSelectView('overview'); onClose(); } },
    { id: 'about', label: 'Go to About Me & Computer Skills', icon: User, action: () => { onSelectView('about'); onClose(); } },
    { id: 'skills', label: 'Explore Skills Matrix & Percentages', icon: Code2, action: () => { onSelectView('skills'); onClose(); } },
    { id: 'experience', label: 'View Experience & Education Timeline', icon: Briefcase, action: () => { onSelectView('experience'); onClose(); } },
    { id: 'projects', label: 'Browse Project Showcase', icon: Sparkles, action: () => { onSelectView('projects'); onClose(); } },
    { id: 'resume', label: 'Open Interactive Resume & Download CV', icon: FileText, action: () => { onSelectView('resume'); onClose(); } },
    { id: 'contact', label: 'Contact Nabinur Roni', icon: Mail, action: () => { onSelectView('contact'); onClose(); } },
    { id: 'terminal', label: 'Launch Developer CLI Terminal', icon: Terminal, action: () => { onOpenTerminal(); onClose(); } },
    { id: 'download-cv', label: 'Download MD. Nabinur Islam Roni CV (PDF)', icon: FileText, action: () => { onDownloadResume(); onClose(); } }
  ];

  const filteredCommands = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/80 px-3 pb-6 pt-24 backdrop-blur-md sm:px-4 sm:pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-900 font-sans shadow-2xl"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-950/60">
              <Search className="w-5 h-5 text-cyan-400 mr-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or search section... (Esc to exit)"
                className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none font-mono text-sm"
                autoFocus
              />
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Command List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1 font-mono text-xs">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl hover:bg-cyan-950/60 hover:text-cyan-300 text-slate-300 transition text-left group border border-transparent hover:border-cyan-800/40"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-cyan-900/50 text-cyan-400">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="min-w-0 break-words text-sm font-medium text-slate-200 group-hover:text-white">{cmd.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition" />
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-8 text-slate-500 font-mono">
                  No command found for "{search}"
                </div>
              )}
            </div>

            {/* Footer Shortcut hint */}
            <div className="px-4 py-2.5 bg-slate-950 text-slate-500 text-[11px] font-mono border-t border-slate-800 flex justify-between items-center">
              <span>Navigate with mouse or keyboard</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

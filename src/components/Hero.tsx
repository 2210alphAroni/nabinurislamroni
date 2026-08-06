import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Terminal,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Code2,
  Database,
  Cpu,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { Developer3DCard } from './3d/Developer3DCard';
import { personalInfo } from '../data/portfolioData';
import { ViewTab } from '../types';

interface HeroProps {
  onSelectView: (view: ViewTab) => void;
  onOpenTerminal: () => void;
  onDownloadResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectView,
  onOpenTerminal,
  onDownloadResume
}) => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center py-12 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Top Status Pill */}
            <div className="inline-flex items-center space-x-2 bg-slate-900/90 border border-cyan-500/30 px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-300 shadow-lg shadow-cyan-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>NEXTGEN 3D PORTFOLIO & CV MATRIX</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <br className="hidden sm:inline" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-mono text-cyan-300/90 font-medium pt-1">
                Computer Operator | Full-Stack Software Developer
              </p>
            </div>

            {/* Sub-headline & Career Objective Summary */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-sans">
              Detail-oriented and computer-proficient developer with hands-on experience in software systems, database management, server/system administration, Python/Django, React, Next.js, and PostgreSQL.
            </p>

            {/* Contact Badges Row */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg border border-slate-800 transition"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 rounded-lg border border-slate-800 transition"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{personalInfo.phone}</span>
              </a>
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/80 text-slate-400 rounded-lg border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>Dakhinkhan, Dhaka-1230, Bangladesh</span>
              </span>
            </div>

            {/* Social & GitHub Links */}
            <div className="flex items-center space-x-3 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-xl border border-slate-700/60 font-mono text-xs transition"
              >
                <Github className="w-4 h-4 text-white" />
                <span>GitHub ({personalInfo.githubUsername})</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-xl border border-slate-700/60 font-mono text-xs transition"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={() => onSelectView('projects')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/25 transition group"
              >
                <span>Explore Projects Matrix</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={onDownloadResume}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 font-bold text-sm shadow-lg transition"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download CV (PDF)</span>
              </button>

              <button
                onClick={onOpenTerminal}
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800 font-mono text-xs transition"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>Terminal Mode</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="block text-xl font-extrabold text-cyan-400 font-mono">3.45</span>
                <span className="text-[11px] text-slate-400 font-sans">BSc CS CGPA (IUBAT)</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="block text-xl font-extrabold text-purple-400 font-mono">7+</span>
                <span className="text-[11px] text-slate-400 font-sans">Full-Stack Projects</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="block text-xl font-extrabold text-emerald-400 font-mono">2 Roles</span>
                <span className="text-[11px] text-slate-400 font-sans">WTSolvers & TechStdio</span>
              </div>
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800/80">
                <span className="block text-xl font-extrabold text-amber-400 font-mono">PWA</span>
                <span className="text-[11px] text-slate-400 font-sans">Installable & Fast</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: 3D Developer Holographic Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <Developer3DCard />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

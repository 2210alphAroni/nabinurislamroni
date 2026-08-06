import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, ShieldCheck, Cpu, Code, Database, Sparkles, Server } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import developerAvatarUrl from '../../assets/1000191784.jpg';

export const Developer3DCard: React.FC = () => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Calculate rotation (-15deg to +15deg)
    setRotateX((-y / (rect.height / 2)) * 12);
    setRotateY((x / (rect.width / 2)) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto perspective-1000 py-4">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX,
          rotateY,
          scale: isHovered ? 1.02 : 1
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative bg-slate-900/90 dark:bg-slate-900/90 border border-slate-700/60 dark:border-cyan-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-xl overflow-hidden group transition-all duration-300"
      >
        {/* Holographic Glowing Overlay Accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/30 transition-all duration-500" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/30 transition-all duration-500" />

        {/* Top HUD Status Bar */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-medium text-emerald-400 tracking-wider uppercase">SYSTEM ONLINE</span>
          </div>
          <div className="flex items-center space-x-1.5 text-xs font-mono text-cyan-400/80 bg-slate-800/80 px-2.5 py-1 rounded-full border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5 animate-spin text-cyan-400" style={{ animationDuration: '8s' }} />
            <span>CORE: Django DRF / Angular.js / Next.js</span>
          </div>
        </div>

        {/* Developer Avatar & Visual Frame */}
        <div className="relative flex flex-col items-center mb-6">
          <div className="relative group-hover:scale-105 transition-transform duration-300">
            {/* Outer Glowing Cyber Ring */}
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full opacity-70 blur-md group-hover:opacity-100 transition duration-500 animate-gradient" />
            
            {/* Avatar Frame */}
            <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-cyan-400/80 shadow-inner bg-slate-950 flex items-center justify-center">
              {/* Generated Stylized Hologram Developer Avatar */}
              <img
                src={developerAvatarUrl}
                alt="Developer Avatar"
                className="w-full h-full object-cover rounded-full"
              />

              {/* Holographic Scanline Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent animate-pulse pointer-events-none" />
            </div>

            {/* Verification Badge */}
            <div className="absolute bottom-0 right-0 bg-cyan-500 text-slate-950 p-1.5 rounded-full shadow-lg border-2 border-slate-900">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>

          <h3 className="text-xl font-bold font-sans text-white mt-4 tracking-wide text-center">
            {personalInfo.name}
          </h3>
          <p className="text-sm font-mono text-cyan-400 font-medium mt-1 text-center">
            {personalInfo.title}
          </p>
          <p className="text-xs text-slate-400 text-center mt-1">
            Dhaka, Bangladesh • Full-Stack / Backend Developer
          </p>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-slate-950/80 rounded-xl border border-slate-800 text-center mb-5 font-mono">
          <div>
            <span className="block text-xs text-slate-500">EXPERIENCE</span>
            <span className="text-sm font-bold text-cyan-400">2025–2026</span>
          </div>
          <div className="border-x border-slate-800">
            <span className="block text-xs text-slate-500">CGPA</span>
            <span className="text-sm font-bold text-purple-400">3.45 out of 4.00 in BSc CSE</span>
          </div>
          <div>
            <span className="block text-xs text-slate-500">PROJECTS</span>
            <span className="text-sm font-bold text-emerald-400">5+ Built</span>
          </div>
        </div>

        {/* Tech Stack Floating Badges */}
        <div className="flex flex-wrap gap-1.5 justify-center">
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-800/50">
            <Code className="w-3 h-3" /> Python / Django
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-purple-950/80 text-purple-300 border border-purple-800/50">
            <Sparkles className="w-3 h-3" /> Angular.js / Next.js
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-800/50">
            <Database className="w-3 h-3" /> PostgreSQL / SQL-Server
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-amber-950/80 text-amber-300 border border-amber-800/50">
            <Server className="w-3 h-3" /> VPS Hosting , Domain / Docker
          </span>
        </div>
      </motion.div>
    </div>
  );
};

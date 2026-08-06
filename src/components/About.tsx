import React from 'react';
import { motion } from 'motion/react';
import {
  User,
  Monitor,
  Server,
  Database,
  FileCheck,
  Network,
  Keyboard,
  Code2,
  CheckCircle2,
  Languages,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { personalInfo, coreComputerSkills, languages } from '../data/portfolioData';

export const About: React.FC = () => {
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return Monitor;
      case 1: return Keyboard;
      case 2: return Server;
      case 3: return Database;
      case 4: return FileCheck;
      case 5: return Network;
      case 6: return Keyboard;
      case 7: return Code2;
      default: return Sparkles;
    }
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-cyan-950/80 text-cyan-300 border border-cyan-800/50 px-3 py-1 rounded-full text-xs font-mono">
            <User className="w-3.5 h-3.5 text-cyan-400" />
            <span>PROFILE & CAREER OBJECTIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-cyan-400">MD. Nabinur Islam Roni</span>
          </h2>
          <p className="text-slate-400 text-sm font-sans">
            Detail-oriented Computer Operator & Full-Stack Software Developer based in Dhaka, Bangladesh.
          </p>
        </div>

        {/* Career Objective Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span>Career Objective</span>
          </h3>
          <p className="text-slate-300 text-base leading-relaxed font-sans border-l-4 border-cyan-500 pl-4 py-1 bg-slate-950/40 rounded-r-xl">
            "{personalInfo.careerObjective}"
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs font-mono">
            <div className="flex items-center space-x-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Full OS Installation & Maintenance</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Server Admin & VPS Configuration</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Clean Code & Database Systems</span>
            </div>
          </div>
        </motion.div>

        {/* Core Computer Skills Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Monitor className="w-6 h-6 text-cyan-400" />
              <span>Core Computer Skills</span>
            </h3>
            <span className="text-xs font-mono text-cyan-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
              Hardware • OS • Servers • Data
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreComputerSkills.map((skill, idx) => {
              const IconComp = getIcon(idx);
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 p-5 rounded-2xl transition duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="p-2.5 rounded-xl bg-slate-950 w-fit border border-slate-800 group-hover:border-cyan-500/50 group-hover:bg-cyan-950/50 transition">
                      <IconComp className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h4 className="font-bold text-white text-base group-hover:text-cyan-300 transition">
                      {skill.category}
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed font-sans">
                      {skill.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Languages Proficiency */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Languages className="w-5 h-5 text-purple-400" />
            <span>Language Proficiency</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {languages.map((lang, idx) => (
              <div key={idx} className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-base">{lang.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{lang.detail}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-950 text-purple-300 border border-purple-800/50">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Layers,
  Database,
  Cpu,
  Sparkles,
  CheckCircle2,
  Zap,
  Star
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Layers': return Layers;
      case 'Database': return Database;
      case 'Cpu': return Cpu;
      default: return Sparkles;
    }
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-purple-950/80 text-purple-300 border border-purple-800/50 px-3 py-1 rounded-full text-xs font-mono">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>3D INTERACTIVE TECHNICAL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-cyan-400">Technical Proficiency</span>
          </h2>
          <p className="text-slate-400 text-sm font-sans">
            Comprehensive breakdown with proficiency percentages across Frontend, Backend, Databases, and DevOps Tools.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {skillCategories.map((cat, idx) => {
            const IconComponent = getCategoryIcon(cat.iconName);
            const isActive = activeCategory === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center space-x-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-mono transition duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/25 scale-105'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-cyan-400'}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Skill Category Card */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Top Info Banner */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>{skillCategories[activeCategory].title}</span>
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-1">
                Proficiency percentages based on production project experience & certifications
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono px-3 py-1 bg-slate-950 text-cyan-400 rounded-full border border-slate-800">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>Verified Proficiency</span>
            </span>
          </div>

          {/* Skills Percentage Gauges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories[activeCategory].skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="bg-slate-950/80 p-4 sm:p-5 rounded-xl border border-slate-800/80 space-y-3 hover:border-cyan-500/40 transition group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-base group-hover:text-cyan-300 transition">
                      {skill.name}
                    </span>
                    {skill.tag === 'Best' && (
                      <span className="px-2 py-0.5 text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-800/60 rounded">
                        ★ Best Skill
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 font-mono">
                    <span className="text-xs text-slate-400">{skill.experience}</span>
                    <span className="text-base font-extrabold text-cyan-400">{skill.level}%</span>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: sIdx * 0.1 }}
                    className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* All Tech Stack Cloud */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 text-center space-y-3">
          <h4 className="text-sm font-mono font-bold text-slate-300 uppercase tracking-wider">
            Full Developer Technology Stack
          </h4>
          <div className="flex flex-wrap justify-center gap-2 font-mono text-xs">
            {[
              "Python", "JavaScript", "Django", "Django DRF", "Next.js", "React.js",
              "PostgreSQL", "SQL Server", "MongoDB Atlas", "SQLite", "Docker", "Linux VPS",
              "TailwindCSS", "Bootstrap 5", "AngularJS", "Node.js", "Express", "REST API",
              "Swagger", "ThunderClient", "Git", "GitHub", "Redis", "ASP.NET Core", "Dapper"
            ].map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-slate-950 text-slate-300 rounded-lg border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

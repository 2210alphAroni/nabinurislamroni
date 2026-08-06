import React from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Building,
  Award,
  Sparkles
} from 'lucide-react';
import { experiences, educationList } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Work Experience Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 bg-blue-950/80 text-blue-300 border border-blue-800/50 px-3 py-1 rounded-full text-xs font-mono">
              <Briefcase className="w-3.5 h-3.5 text-blue-400" />
              <span>CAREER HISTORY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Work <span className="text-cyan-400">Experience</span>
            </h2>
            <p className="text-slate-400 text-sm font-sans">
              Software engineering roles in server-side logic, database systems, and full-stack web applications.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-xl relative transition duration-300 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition flex items-center gap-2">
                      <Building className="w-5 h-5 text-cyan-400" />
                      <span>{exp.role}</span>
                    </h3>
                    <p className="text-sm font-mono text-cyan-400 font-semibold mt-0.5">
                      {exp.company} • <span className="text-slate-400 font-normal">{exp.location}</span>
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 font-mono text-xs">
                    <span className="px-3 py-1 rounded-full bg-slate-950 text-cyan-300 border border-slate-800 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{exp.period}</span>
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      exp.type === 'Job' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/60' : 'bg-purple-950 text-purple-300 border border-purple-800/60'
                    }`}>
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-slate-300 text-sm font-sans">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5 font-mono text-xs">
                  {exp.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="px-2.5 py-0.5 bg-slate-950 text-slate-400 rounded border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Qualification Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 px-3 py-1 rounded-full text-xs font-mono">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
              <span>ACADEMIC BACKGROUND</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Educational <span className="text-emerald-400">Qualification</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 shadow-xl flex flex-col justify-between transition duration-300 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded bg-slate-950 text-emerald-400 border border-emerald-800/40">
                      {edu.year}
                    </span>
                    <span className="text-slate-400">{edu.major}</span>
                  </div>

                  <h3 className="font-bold text-white text-base group-hover:text-emerald-300 transition">
                    {edu.program}
                  </h3>

                  <p className="text-xs font-semibold text-slate-300">
                    {edu.institute}
                  </p>

                  <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-center font-mono">
                    <span className="block text-xs text-slate-500">ACADEMIC RESULT</span>
                    <span className="text-sm font-extrabold text-emerald-400">{edu.result}</span>
                  </div>
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1">
                    {edu.highlights.map((h, hIdx) => (
                      <p key={hIdx} className="text-[11px] text-slate-400 font-sans flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{h}</span>
                      </p>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

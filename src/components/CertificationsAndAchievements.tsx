import React from 'react';
import { motion } from 'motion/react';
import { Award, Mail, Phone, CheckCircle2, UserCheck, Sparkles, Trophy } from 'lucide-react';
import { certificationsAndAchievements, referenceInfo } from '../data/portfolioData';

export const CertificationsAndAchievements: React.FC = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-amber-950/80 text-amber-300 border border-amber-800/50 px-3 py-1 rounded-full text-xs font-mono">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>ACCREDITATION & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications & <span className="text-amber-400">Achievements</span>
          </h2>
          <p className="text-slate-400 text-sm font-sans">
            Professional development certificates, intensive training programs, AI design courses, and contest participation.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsAndAchievements.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 shadow-xl flex flex-col justify-between transition duration-300 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800/50">
                    {cert.date}
                  </span>
                  <Award className="w-5 h-5 text-amber-400" />
                </div>

                <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition">
                  {cert.title}
                </h3>

                <p className="text-xs font-mono text-cyan-400 font-semibold">
                  {cert.issuer}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {cert.details}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" /> Verified Certificate
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reference Section */}
        <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="flex items-center space-x-3 pb-4 mb-4 border-b border-slate-800">
            <UserCheck className="w-6 h-6 text-cyan-400" />
            <div>
              <h3 className="text-lg font-bold text-white">Professional Reference</h3>
              <p className="text-xs font-mono text-slate-400">Verification & Recommendation Contact</p>
            </div>
          </div>

          <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white text-base">{referenceInfo.name}</h4>
              <p className="text-xs font-mono text-cyan-400">{referenceInfo.designation}</p>
            </div>
            <a
              href={`mailto:${referenceInfo.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-cyan-400 rounded-xl border border-slate-800 text-xs font-mono transition"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>{referenceInfo.email}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

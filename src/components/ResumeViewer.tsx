import React, { useState } from "react";
import { motion } from "motion/react";
import { FileText, Download, Printer, Copy, Check } from "lucide-react";
import {
  personalInfo,
  coreComputerSkills,
  experiences,
  educationList,
  projectsData,
  certificationsAndAchievements,
  referenceInfo,
} from "../data/portfolioData";
import developerAvatarUrl from "../assets/1000191784.jpg";

interface ResumeViewerProps {
  onDownloadResume: () => void;
}

export const ResumeViewer: React.FC<ResumeViewerProps> = ({
  onDownloadResume,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<
    "document" | "resume-page" | "raw-text"
  >("document");
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textContent = `
MD. NABINUR ISLAM RONI
${personalInfo.title}
Address: ${personalInfo.address}
Phone: ${personalInfo.phone} | Email: ${personalInfo.email}
GitHub: ${personalInfo.github} | LinkedIn: ${personalInfo.linkedin}

CAREER OBJECTIVE
${personalInfo.careerObjective}

WORK EXPERIENCE
${experiences.map((e) => `${e.role} — ${e.company} (${e.period})\n- ${e.points.join("\n- ")}`).join("\n\n")}

EDUCATION QUALIFICATION
${educationList.map((e) => `${e.institute} | ${e.program} | ${e.result} (${e.year})`).join("\n")}

PROJECTS
${projectsData.map((p) => `${p.title} - ${p.tagline}\nStack: ${p.stack.join(", ")}\n${p.description}`).join("\n\n")}

CERTIFICATIONS & ACHIEVEMENTS
${certificationsAndAchievements.map((c) => `${c.title} — ${c.issuer} (${c.date})`).join("\n")}

REFERENCES
${referenceInfo.name} (${referenceInfo.designation}) - ${referenceInfo.email}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header & Actions Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <FileText className="w-6 h-6 text-cyan-400" />
              <span>My CV / Resume</span>
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Formatted start to end directly matching official PDF Resume &
              Curriculum Vitae
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 transition"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400" />
              )}
              <span>{copied ? "Copied Text" : "Copy Text"}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 transition"
            >
              <Printer className="w-4 h-4 text-purple-400" />
              <span>Print CV</span>
            </button>

            <button
              onClick={() =>
                window.open(
                  "https://drive.google.com/file/d/1uEJzQacuh7NHOq6a0NY8KaXJ5iYkj44w/view?usp=drive_link",
                  "_blank",
                )
              }
              className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl shadow transition"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* View Switcher Sub-Tabs */}
        <div className="flex justify-center space-x-2 font-mono text-xs">
          <button
            onClick={() => setActiveSubTab("document")}
            className={`px-4 py-2 rounded-xl transition ${
              activeSubTab === "document"
                ? "bg-cyan-500 text-slate-950 font-bold"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Formatted CV Document
          </button>
          <button
            onClick={() => setActiveSubTab("resume-page")}
            className={`px-4 py-2 rounded-xl transition ${
              activeSubTab === "resume-page"
                ? "bg-cyan-500 text-slate-950 font-bold"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            2-Column Resume
          </button>
        </div>

        {/* Formatted Document View */}
        {activeSubTab === "document" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-950 text-slate-100 p-8 sm:p-12 rounded-2xl border border-slate-800 shadow-2xl space-y-8 font-sans print:bg-white print:text-slate-900 print:shadow-none print:p-0"
            id="printable-cv-area"
          >
            {/* Header Block */}
            <div className="border-b-2 border-cyan-500/80 pb-6 space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase print:text-black">
                {personalInfo.name}
              </h1>
              <p className="text-base font-mono text-cyan-400 font-bold print:text-cyan-700">
                {personalInfo.title}
              </p>
              <p className="text-xs text-slate-400 font-mono leading-relaxed print:text-slate-600">
                {personalInfo.address} • Phone: {personalInfo.phone} • Email:{" "}
                {personalInfo.email}
              </p>
              <div className="flex flex-wrap gap-3 font-mono text-xs pt-1 text-cyan-400 print:text-cyan-700">
                <span>GitHub: https://github.com/2210alphAroni/</span>
                <span>
                  LinkedIn:
                  https://www.linkedin.com/in/md-nabinur-islam-roni-46b894373/
                </span>
              </div>
            </div>

            {/* Career Objective */}
            <div className="space-y-2">
              <h2 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:text-slate-900">
                CAREER OBJECTIVE
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-sans print:text-slate-800">
                {personalInfo.careerObjective}
              </p>
            </div>

            {/* Core Computer Skills */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:text-slate-900">
                CORE COMPUTER SKILLS
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-300 print:text-slate-800">
                {coreComputerSkills.map((item, idx) => (
                  <li
                    key={idx}
                    className="bg-slate-900/60 p-2.5 rounded border border-slate-800 print:border-slate-300 print:bg-slate-50"
                  >
                    <strong className="text-white print:text-black">
                      {item.category}:
                    </strong>{" "}
                    {item.description}
                  </li>
                ))}
              </ul>
            </div>

            {/* Work Experience */}
            <div className="space-y-4">
              <h2 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:text-slate-900">
                WORK EXPERIENCE
              </h2>
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-white text-base print:text-black">
                      {exp.role} —{" "}
                      <span className="text-cyan-300 print:text-cyan-800">
                        {exp.company}
                      </span>
                    </h3>
                    <span className="text-xs font-mono text-slate-400 print:text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono print:text-slate-600">
                    {exp.location}
                  </p>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 print:text-slate-800">
                    {exp.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Educational Qualification */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:text-slate-900">
                EDUCATIONAL QUALIFICATION
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono text-slate-300 border-collapse print:text-slate-800">
                  <thead>
                    <tr className="border-b border-slate-800 text-cyan-400 print:text-slate-900">
                      <th className="py-2">Institute</th>
                      <th className="py-2">Program / Degree</th>
                      <th className="py-2">Major</th>
                      <th className="py-2">Result</th>
                      <th className="py-2">Year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {educationList.map((edu) => (
                      <tr
                        key={edu.id}
                        className="border-b border-slate-800/60 print:border-slate-200"
                      >
                        <td className="py-2 font-bold text-white print:text-black">
                          {edu.institute}
                        </td>
                        <td className="py-2">{edu.program}</td>
                        <td className="py-2">{edu.major}</td>
                        <td className="py-2 text-emerald-400 font-bold print:text-emerald-700">
                          {edu.result}
                        </td>
                        <td className="py-2">{edu.year}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Key Projects */}
            <div className="space-y-4">
              <h2 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:text-slate-900">
                PROJECTS
              </h2>
              <div className="grid grid-cols-1 gap-3">
                {projectsData.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-3 bg-slate-900/60 rounded border border-slate-800/80 space-y-1 print:bg-white print:border-slate-300"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-white text-sm print:text-black">
                        {proj.title}{" "}
                        <span className="text-xs text-slate-400 font-normal">
                          — {proj.tagline}
                        </span>
                      </h3>
                      <span className="text-[10px] font-mono text-cyan-400 print:text-slate-600">
                        {proj.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono print:text-slate-600">
                      Stack: {proj.stack.join(", ")}
                    </p>
                    <p className="text-xs text-slate-300 font-sans print:text-slate-800">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Achievements */}
            <div className="space-y-2">
              <h2 className="text-sm font-mono font-bold text-cyan-400 uppercase tracking-wider border-b border-slate-800 pb-1 print:text-slate-900">
                CERTIFICATIONS & ACHIEVEMENTS
              </h2>
              <ul className="list-disc list-inside text-xs text-slate-300 space-y-1 print:text-slate-800">
                {certificationsAndAchievements.map((cert) => (
                  <li key={cert.id}>
                    <strong className="text-white print:text-black">
                      {cert.title}
                    </strong>{" "}
                    — {cert.issuer} ({cert.date})
                  </li>
                ))}
              </ul>
            </div>

            {/* References & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
              <div>
                <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase mb-1 print:text-slate-900">
                  REFERENCES
                </h3>
                <p className="text-xs text-slate-200 font-bold print:text-black">
                  {referenceInfo.name}
                </p>
                <p className="text-xs text-slate-400 print:text-slate-600">
                  {referenceInfo.designation}
                </p>
                <p className="text-xs text-cyan-400 font-mono print:text-cyan-800">
                  Email: {referenceInfo.email}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase mb-1 print:text-slate-900">
                  LANGUAGE PROFICIENCY
                </h3>
                <p className="text-xs text-slate-300 print:text-slate-800">
                  • Bangla (Native) — Fluent in Reading, Writing, Speaking
                </p>
                <p className="text-xs text-slate-300 print:text-slate-800">
                  • English (Professional) — Fluent in Reading, Writing,
                  Speaking
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 2-Column Resume Page View */}
        {activeSubTab === "resume-page" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Sidebar */}
            <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="text-center space-y-2 pb-6 border-b border-slate-800">
                <div className="w-20 h-20 rounded-full bg-cyan-500/20 text-cyan-400 font-mono font-bold text-2xl mx-auto flex items-center justify-center border-2 border-cyan-400">
                  <img
                    src={developerAvatarUrl}
                    alt="Developer Avatar"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="font-bold text-white text-lg">
                  {personalInfo.name}
                </h3>
                <p className="text-xs font-mono text-cyan-400">
                  {personalInfo.title}
                </p>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <p className="text-slate-400 font-bold uppercase text-[10px]">
                  Contact Info
                </p>
                <p className="text-slate-300">{personalInfo.phone}</p>
                <p className="text-slate-300">{personalInfo.email}</p>
                <p className="text-slate-400">{personalInfo.address}</p>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <p className="text-slate-400 font-bold uppercase text-[10px]">
                  Best Skills
                </p>
                <p className="text-cyan-300">• Python & JavaScript</p>
                <p className="text-cyan-300">
                  • Django DRF & Angular.js/Next.js
                </p>
                <p className="text-cyan-300">• PostgreSQL & SQL Server</p>
                <p className="text-cyan-300">• Docker & Linux VPS</p>
              </div>
            </div>

            {/* Right Main Body */}
            <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-bold text-white text-lg">Career Summary</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {personalInfo.careerObjective}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-white text-lg">
                  Experience Highlight
                </h3>
                {experiences.map((e) => (
                  <div
                    key={e.id}
                    className="p-3 bg-slate-950 rounded-xl border border-slate-800"
                  >
                    <p className="text-sm font-bold text-cyan-400">
                      {e.role} @ {e.company}
                    </p>
                    <p className="text-xs text-slate-400">{e.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

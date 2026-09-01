import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';
import { personalInfo, projectsData, skillCategories, experiences } from '../data/portfolioData';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadResume: () => void;
}

interface LogEntry {
  command?: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  onClose,
  onDownloadResume
}) => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      output: (
        <div className="text-cyan-400 font-mono text-xs space-y-1">
          <p className="font-bold text-white text-sm">Nabinur OS v2.6.0 [Interactive Terminal]</p>
          <p>Type <span className="text-amber-300 font-bold">'help'</span> for list of commands or <span className="text-amber-300 font-bold">'projects'</span> to view portfolio projects.</p>
        </div>
      )
    }
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <div className="text-slate-300 space-y-1 text-xs">
            <p className="text-cyan-400 font-bold">AVAILABLE COMMANDS:</p>
            <p><span className="text-amber-300 font-bold">whoami</span> - Developer profile & summary</p>
            <p><span className="text-amber-300 font-bold">skills</span> - List tech stack & proficiencies</p>
            <p><span className="text-amber-300 font-bold">projects</span> - List all 7+ projects with links</p>
            <p><span className="text-amber-300 font-bold">exp</span> - Experience timeline at WTSolvers & TechStdio</p>
            <p><span className="text-amber-300 font-bold">contact</span> - Phone, email, location & social links</p>
            <p><span className="text-amber-300 font-bold">cv</span> - Download official MD. Nabinur Islam Roni CV</p>
            <p><span className="text-amber-300 font-bold">clear</span> - Clear terminal logs</p>
            <p><span className="text-amber-300 font-bold">exit</span> - Close terminal window</p>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="text-slate-300 text-xs space-y-1">
            <p className="text-cyan-400 font-bold">{personalInfo.name}</p>
            <p>{personalInfo.title}</p>
            <p>Location: {personalInfo.address}</p>
            <p className="text-slate-400 italic mt-1">"{personalInfo.careerObjective}"</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 text-xs">
            {skillCategories.map((cat, i) => (
              <div key={i}>
                <span className="text-cyan-400 font-bold">{cat.title}:</span>
                <p className="text-slate-300">
                  {cat.skills.map(s => `${s.name} (${s.level}%)`).join(' • ')}
                </p>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-cyan-400 font-bold">PROJECTS MATRIX:</p>
            {projectsData.map((p, i) => (
              <div key={i} className="border-l-2 border-cyan-500/50 pl-2 py-0.5">
                <span className="text-white font-bold">{i + 1}. {p.title}</span> - <span className="text-amber-300">{p.tagline}</span>
                <p className="text-slate-400">Stack: {p.stack.join(', ')}</p>
                {p.liveUrl && <p className="text-emerald-400">Live: {p.liveUrl}</p>}
              </div>
            ))}
          </div>
        );
        break;

      case 'exp':
        output = (
          <div className="space-y-2 text-xs">
            {experiences.map((exp, i) => (
              <div key={i} className="border-l-2 border-purple-500/50 pl-2">
                <p className="text-purple-300 font-bold">{exp.role} @ {exp.company}</p>
                <p className="text-slate-400">{exp.period} | {exp.location}</p>
                <p className="text-slate-300">{exp.points[0]}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="text-xs space-y-1 text-slate-200">
            <p className="text-cyan-400 font-bold">CONTACT DIRECTORY:</p>
            <p>Email: <span className="text-amber-300">{personalInfo.email}</span></p>
            <p>Phone: <span className="text-amber-300">{personalInfo.phone}</span></p>
            <p>GitHub: <span className="text-cyan-300">{personalInfo.github}</span></p>
            <p>LinkedIn: <span className="text-cyan-300">{personalInfo.linkedin}</span></p>
          </div>
        );
        break;

      case 'cv':
        onDownloadResume();
        output = <p className="text-emerald-400 text-xs">Triggered PDF CV Download!</p>;
        break;

      case 'clear':
        setLogs([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        setInput('');
        return;

      default:
        output = (
          <p className="text-rose-400 text-xs font-mono">
            Command not recognized: '{cmd}'. Type 'help' for commands list.
          </p>
        );
    }

    setLogs((prev) => [...prev, { command: input, output }]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-slate-950/80 px-3 pb-6 pt-24 backdrop-blur-md sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`flex w-full flex-col overflow-hidden rounded-2xl border border-cyan-500/40 bg-slate-950 font-mono shadow-2xl transition-all duration-300 ${
              isExpanded ? 'h-[calc(100dvh-7.5rem)] max-w-5xl sm:h-[90vh]' : 'h-[min(500px,calc(100dvh-7.5rem))] max-w-2xl'
            }`}
          >
            {/* Window Top Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-slate-400 ml-2 flex items-center gap-1">
                  <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" /> nabinur@dev-terminal:~
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-slate-400 hover:text-white p-1 rounded"
                >
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Body Log */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950 text-slate-200 selection:bg-cyan-500 selection:text-slate-950">
              {logs.map((log, idx) => (
                <div key={idx} className="space-y-1">
                  {log.command && (
                    <div className="flex items-center text-xs text-cyan-400">
                      <span className="text-emerald-400 mr-1.5">nabinur@dev-terminal:~$</span>
                      <span>{log.command}</span>
                    </div>
                  )}
                  <div className="pl-3">{log.output}</div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input Form */}
            <form onSubmit={handleCommandSubmit} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <span className="text-emerald-400 text-xs font-bold font-mono">~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type command ('help', 'projects', 'skills')..."
                className="flex-1 bg-transparent text-xs text-white placeholder-slate-600 focus:outline-none font-mono"
                autoFocus
              />
              <button type="submit" className="text-cyan-400 hover:text-cyan-300 p-1">
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

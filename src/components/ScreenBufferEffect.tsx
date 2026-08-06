import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Wifi, Activity } from 'lucide-react';

interface ScreenBufferEffectProps {
  enabled: boolean;
  soundEnabled: boolean;
  triggerCount: number;
}

export const ScreenBufferEffect: React.FC<ScreenBufferEffectProps> = ({
  enabled,
  soundEnabled,
  triggerCount
}) => {
  const [isBuffering, setIsBuffering] = useState(false);
  const [bufferText, setBufferText] = useState('SYNCING_SYSTEM_NODES');

  const bufferMessages = [
    'SYNCING_SYSTEM_NODES...',
    'BUFFERING_3D_VIEWPORT...',
    'PROCESSING_QUANTUM_DATA...',
    'COMPILING_NEXTGEN_INTERACTION...',
    'ACCESSING_DEVELOPER_CORE...',
    'OPTIMIZING_FRAME_BUFFER...'
  ];

  // Play subtle web audio beep
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // Audio context policy fallback
    }
  };

  useEffect(() => {
    if (!enabled || triggerCount === 0) return;

    // Pick random message
    const msg = bufferMessages[Math.floor(Math.random() * bufferMessages.length)];
    setBufferText(msg);
    setIsBuffering(true);

    playClickSound();

    const timer = setTimeout(() => {
      setIsBuffering(false);
    }, 320);

    return () => clearTimeout(timer);
  }, [triggerCount, enabled]);

  return (
    <AnimatePresence>
      {isBuffering && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-slate-950/40 backdrop-blur-[2px]"
        >
          {/* Scanning Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(14,165,233,0.12)_51%)] bg-[length:100%_4px] pointer-events-none" />

          {/* Glitch Flash Bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            className="absolute h-0.5 w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent top-1/2 -translate-y-1/2"
          />

          {/* HUD Buffer Pill Badge */}
          <motion.div
            initial={{ scale: 0.8, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: -10 }}
            className="relative bg-slate-900/90 text-cyan-300 border border-cyan-500/50 px-5 py-2.5 rounded-xl shadow-2xl flex items-center gap-3 font-mono text-xs tracking-wider"
          >
            <Activity className="w-4 h-4 text-cyan-400 animate-spin" />
            <span className="font-bold text-white">{bufferText}</span>
            <div className="flex items-center gap-1 text-[10px] text-cyan-400/80 bg-slate-950 px-2 py-0.5 rounded border border-cyan-800/40">
              <Cpu className="w-3 h-3" />
              <span>3D_FPS: 60</span>
            </div>
            <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

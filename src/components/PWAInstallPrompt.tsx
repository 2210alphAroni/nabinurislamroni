import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, Download, X, Monitor, Apple, Chrome, Share2, PlusSquare } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    const handleTriggerInstall = () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choice) => {
          if (choice.outcome === 'accepted') {
            setShowBanner(false);
          }
          setDeferredPrompt(null);
        });
      } else {
        // Show step-by-step instructions modal for iOS/Desktop/Chrome
        setShowGuideModal(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('trigger-pwa-install', handleTriggerInstall);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('trigger-pwa-install', handleTriggerInstall);
    };
  }, [deferredPrompt]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setShowBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      {/* Floating Bottom PWA Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-40 max-w-sm bg-slate-900/95 border border-cyan-500/50 rounded-2xl p-4 shadow-2xl backdrop-blur-xl font-sans"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-xl text-slate-950 font-bold">
                <Smartphone className="w-5 h-5" />
              </div>

              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>Install Nabinur Roni App</span>
                  <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-1.5 py-0.5 rounded">PWA</span>
                </h4>
                <p className="text-xs text-slate-300 leading-snug">
                  Install portfolio on Mobile, Laptop or Desktop for offline access and ultra-fast loading.
                </p>
              </div>

              <button
                onClick={() => setShowBanner(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => setShowBanner(false)}
                className="px-3 py-1.5 text-xs font-mono text-slate-400 hover:text-white"
              >
                Maybe Later
              </button>
              <button
                onClick={handleInstallClick}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install Now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Installation Guide Modal for All Platforms */}
      <AnimatePresence>
        {showGuideModal && (
          <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/80 px-3 pb-6 pt-24 backdrop-blur-md sm:flex sm:items-center sm:justify-center sm:p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative mx-auto w-full max-w-lg space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-4 font-sans text-slate-200 shadow-2xl sm:space-y-6 sm:p-6"
            >
              <button
                onClick={() => setShowGuideModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-950/50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyan-950 border border-cyan-800/50 rounded-xl text-cyan-400">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>Install Portfolio as App</span>
                    <span className="text-[10px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-800/50 px-2 py-0.5 rounded-full">PWA</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Install MD. Nabinur Islam Roni's App on any device.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {/* Android / Chrome Guide */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 font-mono">
                    <Chrome className="w-4 h-4" />
                    <span>Android / Chrome Desktop / Edge</span>
                  </div>
                  <ol className="text-xs text-slate-300 list-decimal list-inside space-y-1 pl-1">
                    <li>Tap browser menu (3 dots <strong className="text-white">⋮</strong>) at the top/bottom right.</li>
                    <li>Select <strong className="text-cyan-300">"Add to Home screen"</strong> or <strong className="text-cyan-300">"Install app"</strong>.</li>
                    <li>Confirm installation to add icon to your Home Screen / App Drawer.</li>
                  </ol>
                </div>

                {/* iPhone / iPad Safari Guide */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-400 font-mono">
                    <Apple className="w-4 h-4" />
                    <span>iPhone / iPad (iOS Safari)</span>
                  </div>
                  <ol className="text-xs text-slate-300 list-decimal list-inside space-y-1 pl-1">
                    <li>Tap the <strong className="text-white">Share button</strong> <Share2 className="w-3 h-3 inline text-cyan-400" /> in Safari navigation bar.</li>
                    <li>Scroll down and tap <strong className="text-cyan-300">"Add to Home Screen"</strong> <PlusSquare className="w-3 h-3 inline text-cyan-400" />.</li>
                    <li>Tap <strong className="text-cyan-300">"Add"</strong> in top right corner.</li>
                  </ol>
                </div>

                {/* Desktop / Laptop Guide */}
                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 font-mono">
                    <Monitor className="w-4 h-4" />
                    <span>Desktop & Laptop</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Look for the <strong className="text-cyan-300">Install icon (⊕ / ⤓)</strong> in your browser address bar (top right corner next to bookmark star) and click Install.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowGuideModal(false)}
                  className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl transition"
                >
                  Got It, Thanks!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

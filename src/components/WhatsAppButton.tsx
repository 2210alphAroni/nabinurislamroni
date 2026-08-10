import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const WhatsAppButton: React.FC = () => {
  return (
    <motion.a
      href={personalInfo.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-[60] flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-2xl shadow-black/40 border border-emerald-300/30"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-60 animate-ping" />
      <MessageCircle className="relative w-7 h-7 text-white" fill="white" strokeWidth={0} />
    </motion.a>
  );
};
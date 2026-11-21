import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard, Shield, Zap } from 'lucide-react';
import { playClick } from '../utils/soundEffects';

export default function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-md bg-[#0E1118] border border-white/[0.12] rounded-2xl p-6 shadow-glass text-slate-100 select-none"
        >
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Keyboard className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400 block">
                SYSTEM INTERFACE
              </span>
              <h3 className="font-display font-bold text-xl text-white">
                Shortcuts & Protocols
              </h3>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-mono">
              <span className="text-zinc-400">Randomize Scenario</span>
              <kbd className="px-2 py-0.5 rounded bg-white/[0.1] text-white border border-white/[0.1]">Space</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-mono">
              <span className="text-zinc-400">Toggle Audio Mute</span>
              <kbd className="px-2 py-0.5 rounded bg-white/[0.1] text-white border border-white/[0.1]">M</kbd>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-mono">
              <span className="text-zinc-400">Abort / Close Modal</span>
              <kbd className="px-2 py-0.5 rounded bg-white/[0.1] text-white border border-white/[0.1]">Esc</kbd>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-xs font-mono text-zinc-300 leading-relaxed mb-5">
            <span className="text-cyan-400 font-bold block mb-1">TACTICAL DIRECTIVE:</span>
            Do not script or memorize responses. Read the prompt, take a deep breath, and articulate your directive with unwavering eye contact and zero vocal fillers.
          </div>

          <button
            onClick={() => { playClick(); onClose(); }}
            className="w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white font-mono text-xs font-bold transition-colors"
          >
            RETURN TO COCKPIT
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Volume2, Move, Type, Keyboard, Check, Sliders } from 'lucide-react';
import { playPop, playClick } from '../utils/soundEffects';

export default function AccessibilityModal({
  isOpen,
  onClose,
  highContrast,
  onToggleHighContrast,
  reducedMotion,
  onToggleReducedMotion,
  largeText,
  onToggleLargeText,
  dyslexicFont,
  onToggleDyslexicFont,
  charactersVisible,
  onToggleCharacters
}) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-larp-ink/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-3xl p-6 sm:p-8 shadow-neo-xl max-h-[90vh] overflow-y-auto text-larp-ink dark:text-larp-darkInk"
        >
          {/* Close Button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-larp-ink dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-larp-blue text-white border-2 border-larp-ink shadow-neo-sm">
              <Sliders className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl text-larp-ink dark:text-white">
                Accessibility & Comfort
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Tailor your speaking arena to your exact sensory and visual preferences.
              </p>
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-4 mb-8">
            {/* High Contrast */}
            <div className="flex items-center justify-between p-3.5 bg-larp-sand/40 dark:bg-white/5 rounded-2xl border-2 border-larp-ink">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-indigo-500" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-larp-ink dark:text-white">
                    High Contrast Mode
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Bolder borders, maximum black/white text contrast
                  </div>
                </div>
              </div>
              <button
                onClick={() => { playPop(); onToggleHighContrast(); }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors border-2 border-larp-ink ${
                  highContrast ? 'bg-larp-green justify-end' : 'bg-slate-200 dark:bg-slate-700 justify-start'
                }`}
              >
                <motion.div layout className="w-4 h-4 rounded-full bg-white border border-larp-ink" />
              </button>
            </div>

            {/* Reduced Motion */}
            <div className="flex items-center justify-between p-3.5 bg-larp-sand/40 dark:bg-white/5 rounded-2xl border-2 border-larp-ink">
              <div className="flex items-center gap-3">
                <Move className="w-5 h-5 text-larp-pink" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-larp-ink dark:text-white">
                    Reduced Motion (Chill Mode)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Disables floating, spinning, and bouncy physics
                  </div>
                </div>
              </div>
              <button
                onClick={() => { playPop(); onToggleReducedMotion(); }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors border-2 border-larp-ink ${
                  reducedMotion ? 'bg-larp-green justify-end' : 'bg-slate-200 dark:bg-slate-700 justify-start'
                }`}
              >
                <motion.div layout className="w-4 h-4 rounded-full bg-white border border-larp-ink" />
              </button>
            </div>

            {/* Large Text */}
            <div className="flex items-center justify-between p-3.5 bg-larp-sand/40 dark:bg-white/5 rounded-2xl border-2 border-larp-ink">
              <div className="flex items-center gap-3">
                <Type className="w-5 h-5 text-larp-yellow" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-larp-ink dark:text-white">
                    Large Reading Text
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Boosts font sizes for prompts and instructions
                  </div>
                </div>
              </div>
              <button
                onClick={() => { playPop(); onToggleLargeText(); }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors border-2 border-larp-ink ${
                  largeText ? 'bg-larp-green justify-end' : 'bg-slate-200 dark:bg-slate-700 justify-start'
                }`}
              >
                <motion.div layout className="w-4 h-4 rounded-full bg-white border border-larp-ink" />
              </button>
            </div>

            {/* Moveable Friends Toggle */}
            <div className="flex items-center justify-between p-3.5 bg-larp-sand/40 dark:bg-white/5 rounded-2xl border-2 border-larp-ink">
              <div className="flex items-center gap-3">
                <span className="text-xl">🐶</span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-larp-ink dark:text-white">
                    Moveable Doodle Friends
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Show or hide the interactive draggable companions
                  </div>
                </div>
              </div>
              <button
                onClick={() => { playPop(); onToggleCharacters(); }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors border-2 border-larp-ink ${
                  charactersVisible ? 'bg-larp-green justify-end' : 'bg-slate-200 dark:bg-slate-700 justify-start'
                }`}
              >
                <motion.div layout className="w-4 h-4 rounded-full bg-white border border-larp-ink" />
              </button>
            </div>
          </div>

          {/* Keyboard Shortcuts Cheat Sheet */}
          <div className="p-4 bg-larp-cream dark:bg-white/5 rounded-2xl border-2 border-larp-ink mb-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-3 text-slate-700 dark:text-slate-300">
              <Keyboard className="w-4 h-4" />
              Keyboard Shortcuts:
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center justify-between bg-white dark:bg-larp-darkCard p-2 rounded-xl border border-larp-ink/20">
                <span className="text-slate-500">Spin Topic</span>
                <kbd className="px-2 py-0.5 bg-larp-sand dark:bg-white/10 rounded font-mono font-bold border border-larp-ink/30">Space</kbd>
              </div>
              <div className="flex items-center justify-between bg-white dark:bg-larp-darkCard p-2 rounded-xl border border-larp-ink/20">
                <span className="text-slate-500">Mute / Sound</span>
                <kbd className="px-2 py-0.5 bg-larp-sand dark:bg-white/10 rounded font-mono font-bold border border-larp-ink/30">M</kbd>
              </div>
              <div className="flex items-center justify-between bg-white dark:bg-larp-darkCard p-2 rounded-xl border border-larp-ink/20">
                <span className="text-slate-500">Toggle Friends</span>
                <kbd className="px-2 py-0.5 bg-larp-sand dark:bg-white/10 rounded font-mono font-bold border border-larp-ink/30">C</kbd>
              </div>
              <div className="flex items-center justify-between bg-white dark:bg-larp-darkCard p-2 rounded-xl border border-larp-ink/20">
                <span className="text-slate-500">Close Window</span>
                <kbd className="px-2 py-0.5 bg-larp-sand dark:bg-white/10 rounded font-mono font-bold border border-larp-ink/30">Esc</kbd>
              </div>
            </div>
          </div>

          {/* Done Button */}
          <button
            onClick={() => { playPop(); onClose(); }}
            className="w-full py-3 bg-larp-ink text-white dark:bg-white dark:text-larp-ink font-display font-bold text-sm rounded-2xl border-2 border-larp-ink shadow-neo active:translate-x-0.5 active:translate-y-0.5"
          >
            Save & Return to Arena
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

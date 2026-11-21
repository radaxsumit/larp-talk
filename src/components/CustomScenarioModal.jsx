import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Target, Shield, Sparkles } from 'lucide-react';
import { playPop, playClick } from '../utils/soundEffects';

export default function CustomScenarioModal({
  isOpen,
  onClose,
  onCreateScenario
}) {
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [what, setWhat] = useState('');
  const [soWhat, setSoWhat] = useState('');
  const [nowWhat, setNowWhat] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !prompt.trim()) return;

    playPop();
    const newTopic = {
      id: `custom-${Date.now()}`,
      niche: 'everyday',
      word: title.trim(),
      prompt: prompt.trim(),
      tooltip: 'Custom user-created challenge prompt.',
      arc: {
        what: what.trim() || 'Frame the core premise with immediate clarity.',
        soWhat: soWhat.trim() || 'Explain why this matters and the consequences of ignoring it.',
        nowWhat: nowWhat.trim() || 'Deliver an actionable, decisive conclusion.'
      }
    };

    onCreateScenario(newTopic);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0D0F]/85 backdrop-blur-2xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-[#12161A]/95 border border-white/[0.12] rounded-3xl p-6 sm:p-7 shadow-2xl text-[#E8ECF0] select-none"
        >
          {/* Close */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-2xl bg-[#7C6AE8]/15 border border-[#7C6AE8]/30 text-[#7C6AE8]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#7C6AE8] block">
                CUSTOM SCENARIO
              </span>
              <h3 className="font-serif text-2xl text-white font-normal">
                Forge Practice Topic
              </h3>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E8ECF0]/60 mb-1">
                Topic Title / Key Phrase
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Navigating Difficult Conversations"
                className="w-full px-4 py-2.5 rounded-2xl bg-black/40 border border-white/[0.12] text-sm font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#E8ECF0]/60 mb-1">
                Prompt Description
              </label>
              <textarea
                required
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="The challenge or situation to talk through off-the-cuff."
                className="w-full px-4 py-2.5 rounded-2xl bg-black/40 border border-white/[0.12] text-sm font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#7C6AE8] mb-1">
                  01. What?
                </label>
                <input
                  type="text"
                  value={what}
                  onChange={(e) => setWhat(e.target.value)}
                  placeholder="The situation"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#7C6AE8] mb-1">
                  02. So What?
                </label>
                <input
                  type="text"
                  value={soWhat}
                  onChange={(e) => setSoWhat(e.target.value)}
                  placeholder="Why it matters"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#7C6AE8] mb-1">
                  03. Now What?
                </label>
                <input
                  type="text"
                  value={nowWhat}
                  onChange={(e) => setNowWhat(e.target.value)}
                  placeholder="The resolution"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-xs font-sans text-white placeholder-[#E8ECF0]/30 focus:outline-none focus:border-[#7C6AE8]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-[#E8ECF0]/60 hover:text-white"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="btn-shine relative overflow-hidden px-6 py-2.5 rounded-full bg-gradient-to-b from-[#9B8DF0] to-[#7C6AE8] text-[#0A0D0F] font-sans font-semibold text-xs tracking-wider shadow-accent-glow"
              >
                LOAD TOPIC
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

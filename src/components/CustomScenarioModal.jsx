import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Target, Shield } from 'lucide-react';
import { playPop, playClick } from '../utils/soundEffects';

export default function CustomScenarioModal({
  isOpen,
  onClose,
  onCreateScenario
}) {
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [role, setRole] = useState('');
  const [stakes, setStakes] = useState('Critical Negotiation');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !prompt.trim()) return;

    playPop();
    const newTopic = {
      id: `custom-${Date.now()}`,
      category: 'executive_presence',
      title,
      prompt,
      stakes: stakes.toUpperCase(),
      role: role.trim() || 'Principal Operator',
      recommendedTime: 60,
      scaffolding: [
        { step: 'Establish Authority', tip: 'Deliver the core premise without apologizing or hesitating.' },
        { step: 'Deploy Leverage', tip: 'Present the non-negotiable logic or empirical data.' },
        { step: 'Close With Stillness', tip: 'State your conclusion and pause; let silence do the work.' }
      ]
    };

    onCreateScenario(newTopic);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-lg bg-[#0E1118] border border-white/[0.12] rounded-2xl p-6 sm:p-7 shadow-glass text-slate-100 select-none"
        >
          {/* Close */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400 block">
                SCENARIO FORGE
              </span>
              <h3 className="font-display font-bold text-xl text-white">
                Create High-Stakes Scenario
              </h3>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                Scenario Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Demanding Equity Parity From Co-Founder"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/[0.12] text-sm font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                Scenario Context & Hostile Pressures
              </label>
              <textarea
                required
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the high-pressure situation: who you are confronting, what is on the line, and what you must command."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/[0.12] text-sm font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Your Operational Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Co-Founder / Lead Partner"
                  className="w-full px-3.5 py-2 rounded-xl bg-black/60 border border-white/[0.12] text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Strategic Stakes
                </label>
                <input
                  type="text"
                  value={stakes}
                  onChange={(e) => setStakes(e.target.value)}
                  placeholder="e.g. 50% Equity Rebalance"
                  className="w-full px-3.5 py-2 rounded-xl bg-black/60 border border-white/[0.12] text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-white"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-display font-bold text-xs tracking-wider"
              >
                LOAD SCENARIO
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

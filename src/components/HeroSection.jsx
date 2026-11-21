import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, ArrowDown, Users, Flame, MessageCircleHeart, Brain, Zap } from 'lucide-react';
import { playPop, playClick } from '../utils/soundEffects';

export default function HeroSection({ onSelectMode, onScrollToArena }) {
  return (
    <section className="relative max-w-6xl mx-auto px-4 pt-10 pb-16 text-center">
      {/* Social Proof Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 bg-white dark:bg-larp-darkCard px-4 py-1.5 rounded-full border-2 border-larp-ink shadow-neo-sm mb-6 text-xs font-bold text-larp-ink dark:text-white"
      >
        <div className="flex -space-x-1.5 overflow-hidden">
          <span className="inline-block w-5 h-5 rounded-full bg-larp-yellow border border-larp-ink flex items-center justify-center text-[10px]">🐶</span>
          <span className="inline-block w-5 h-5 rounded-full bg-larp-pink border border-larp-ink flex items-center justify-center text-[10px]">✌️</span>
          <span className="inline-block w-5 h-5 rounded-full bg-larp-blue border border-larp-ink flex items-center justify-center text-[10px]">🌻</span>
          <span className="inline-block w-5 h-5 rounded-full bg-larp-green border border-larp-ink flex items-center justify-center text-[10px]">🐛</span>
        </div>
        <span className="text-slate-600 dark:text-slate-300">Over 14,200 Impromptu Yaps Completed</span>
        <span className="text-larp-pink font-bold">✦ No Cringe</span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display font-black text-4xl sm:text-6xl md:text-7xl text-larp-ink dark:text-white tracking-tight leading-[1.08] max-w-4xl mx-auto mb-6"
      >
        Tame your overthinking. <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-larp-coral via-larp-pink to-larp-purple">
          Practice spontaneous speaking.
        </span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-base sm:text-xl font-medium text-slate-700 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
      >
        Think faster on your feet, ditch verbal crutches ("um", "like"), conquer social anxiety, and laugh through personal fears with gamified impromptu prompts.
      </motion.p>

      {/* CTA Buttons Row */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-4 mb-16"
      >
        <button
          onClick={() => {
            playPop();
            onScrollToArena();
          }}
          className="flex items-center gap-2 bg-larp-ink hover:bg-slate-800 text-white dark:bg-larp-yellow dark:text-larp-ink dark:hover:bg-amber-300 font-display font-bold text-base sm:text-lg px-7 py-3.5 rounded-full border-3 border-larp-ink shadow-neo-lg transition-transform hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5"
        >
          <Zap className="w-5 h-5 fill-current" />
          <span>Spin A Random Topic ⚡</span>
        </button>

        <a
          href="#features"
          onClick={(e) => {
            e.preventDefault();
            playClick();
            document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center gap-2 bg-white dark:bg-larp-darkCard hover:bg-larp-sand/50 text-larp-ink dark:text-white font-display font-bold text-base sm:text-lg px-6 py-3.5 rounded-full border-2 border-larp-ink shadow-neo-sm transition-transform hover:-translate-y-0.5"
        >
          <span>Why It Works</span>
          <ArrowDown className="w-4 h-4" />
        </a>
      </motion.div>

      {/* 3 Interactive Groovy Teaser Cards (Directly matching Reference Image 1) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
        {/* Card 1: Sky Blue / Phobias & Personal Fears */}
        <motion.div
          whileHover={{ y: -6, rotate: -1 }}
          onClick={() => {
            playPop();
            onSelectMode('personal_fears');
            onScrollToArena();
          }}
          className="cursor-pointer bg-sky-100 dark:bg-sky-950/40 border-3 border-larp-ink dark:border-white rounded-3xl p-6 shadow-neo-lg transition-all group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black tracking-wider uppercase bg-white dark:bg-larp-darkCard px-3 py-1 rounded-full border border-larp-ink">
              Vulnerability Gym
            </span>
            <span className="text-2xl group-hover:scale-125 transition-transform">☀️</span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-larp-ink dark:text-white mb-2">
            Personal Fears & Awkward Truths
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium mb-6">
            Subway ordering panic, phone call terror, and talking about your deepest cringe with pure comedic confidence.
          </p>

          <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
            <span>Try Fear Prompts</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </motion.div>

        {/* Card 2: Bubblegum Pink / Absurd LARP Roles */}
        <motion.div
          whileHover={{ y: -6, rotate: 1 }}
          onClick={() => {
            playPop();
            onSelectMode('larp_roles');
            onScrollToArena();
          }}
          className="cursor-pointer bg-pink-100 dark:bg-pink-950/40 border-3 border-larp-ink dark:border-white rounded-3xl p-6 shadow-neo-lg transition-all group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black tracking-wider uppercase bg-white dark:bg-larp-darkCard px-3 py-1 rounded-full border border-larp-ink">
              Pure Chaos
            </span>
            <span className="text-2xl group-hover:scale-125 transition-transform">✌️</span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-larp-ink dark:text-white mb-2">
            Unhinged LARP Personas
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium mb-6">
            Become a Victorian ghost reviewing TikTok, a dog defense attorney, or a microwave giving an office grievance monologue.
          </p>

          <div className="flex items-center gap-1.5 text-xs font-bold text-pink-800 dark:text-pink-300">
            <span>Play Absurd Roles</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </motion.div>

        {/* Card 3: Warm Coral / Critical Thinking & Persuasion */}
        <motion.div
          whileHover={{ y: -6, rotate: -1 }}
          onClick={() => {
            playPop();
            onSelectMode('critical_thinking');
            onScrollToArena();
          }}
          className="cursor-pointer bg-amber-100 dark:bg-amber-950/40 border-3 border-larp-ink dark:border-white rounded-3xl p-6 shadow-neo-lg transition-all group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black tracking-wider uppercase bg-white dark:bg-larp-darkCard px-3 py-1 rounded-full border border-larp-ink">
              Razor Wit
            </span>
            <span className="text-2xl group-hover:scale-125 transition-transform">🌻</span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-larp-ink dark:text-white mb-2">
            Critical Thinking & Debates
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium mb-6">
            Argue devil's advocate, defend unpopular opinions with airtight logic, and practice structured persuasion under a clock.
          </p>

          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
            <span>Sharpen Logic</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Volume2, 
  VolumeX, 
  Flame, 
  ChevronDown, 
  Zap, 
  Compass, 
  Shield, 
  ExternalLink,
  Check,
  Sparkles
} from 'lucide-react';
import { NICHES } from '../data/topics';
import { playClick } from '../utils/soundEffects';

export default function UnpromptedHeader({
  mode,
  onModeChange,
  niche,
  onNicheChange,
  isMuted,
  onToggleMute,
  streak = 7
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, []);

  const activeNicheLabel = NICHES.find((n) => n.id === niche)?.label || 'All Niches';

  return (
    <header className="w-full pt-5 pb-3 px-4 flex flex-col items-center justify-center text-center select-none z-30 relative">
      {/* 1. Top Brand, Instagram Author & Audio Controls Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-3.5">
        {/* Streak Counter */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#E8ECF0]/80 bg-white/[0.04] backdrop-blur-md border border-[#E8ECF0]/15 px-3 py-1 rounded-full shadow-sm">
          <Flame className="w-3.5 h-3.5 text-[#7C6AE8] fill-[#7C6AE8]" />
          <span>{streak} DAY STREAK</span>
        </div>

        {/* Center: LARP-Talk Brand + Creator Credit */}
        <div className="flex items-center gap-2.5">
          <span className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-[#E8ECF0]">
            LARP-Talk
          </span>

          {/* User's Instagram Handle Pill */}
          <a
            href="https://www.instagram.com/sumit_prajapati_3?knvt=MWczZW93dnN5anUyag=="
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans font-medium text-[#E8ECF0]/80 hover:text-[#E8ECF0] bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-xl border border-white/[0.15] hover:border-white/[0.3] shadow-sm transition-all hover:scale-105 active:scale-95"
            title="Made by @sumit_prajapati_3"
          >
            <span className="text-[#E8ECF0]/40 text-[10px] tracking-wide">made by</span>
            <span className="text-[#7C6AE8] font-semibold group-hover:underline decoration-violet-400/50">
              @sumit_prajapati_3
            </span>
            <ExternalLink className="w-2.5 h-2.5 text-[#E8ECF0]/50 group-hover:text-[#E8ECF0] transition-colors" />
          </a>
        </div>

        {/* Audio Mute Switch */}
        <button
          onClick={onToggleMute}
          className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] backdrop-blur-md border border-[#E8ECF0]/15 text-[#E8ECF0]/70 hover:text-[#E8ECF0] transition-all hover:scale-105 active:scale-95 shadow-sm"
          title={isMuted ? 'Unmute Sound (M)' : 'Mute Sound (M)'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#5CB88A]" />}
        </button>
      </div>

      {/* 2. Mode Segment Bar & Custom Glossy Dropdown */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* Liquid Glassy Mode Switcher */}
        <div className="relative flex items-center bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] p-1 rounded-full shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)]">
          {/* Mode Option 1: Off the cuff */}
          <button
            onClick={() => { playClick(); onModeChange('off_cuff'); }}
            className={`relative px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors flex items-center gap-1.5 z-10 ${
              mode === 'off_cuff' ? 'text-[#E8ECF0]' : 'text-[#E8ECF0]/60 hover:text-[#E8ECF0]'
            }`}
          >
            {mode === 'off_cuff' && (
              <motion.div
                layoutId="activeModePill"
                className="absolute inset-0 bg-white/[0.14] border border-white/[0.25] rounded-full shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
              />
            )}
            <Zap className={`w-3.5 h-3.5 ${mode === 'off_cuff' ? 'text-[#7C6AE8]' : 'text-[#E8ECF0]/50'}`} />
            <span>Off the cuff</span>
          </button>

          {/* Mode Option 2: Deep Thinker (30s) */}
          <button
            onClick={() => { playClick(); onModeChange('deep_thinker'); }}
            className={`relative px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors flex items-center gap-1.5 z-10 ${
              mode === 'deep_thinker' ? 'text-[#E8ECF0]' : 'text-[#E8ECF0]/60 hover:text-[#E8ECF0]'
            }`}
          >
            {mode === 'deep_thinker' && (
              <motion.div
                layoutId="activeModePill"
                className="absolute inset-0 bg-white/[0.14] border border-white/[0.25] rounded-full shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
              />
            )}
            <Compass className={`w-3.5 h-3.5 ${mode === 'deep_thinker' ? 'text-[#6ABED8]' : 'text-[#E8ECF0]/50'}`} />
            <span>Deep Thinker (30s)</span>
          </button>

          {/* Mode Option 3: LARP Persona */}
          <button
            onClick={() => { playClick(); onModeChange('larp'); }}
            className={`relative px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors flex items-center gap-1.5 z-10 ${
              mode === 'larp' ? 'text-[#E8ECF0]' : 'text-[#E8ECF0]/60 hover:text-[#E8ECF0]'
            }`}
          >
            {mode === 'larp' && (
              <motion.div
                layoutId="activeModePill"
                className="absolute inset-0 bg-white/[0.14] border border-white/[0.25] rounded-full shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
              />
            )}
            <Shield className={`w-3.5 h-3.5 ${mode === 'larp' ? 'text-[#9B8DF0]' : 'text-[#E8ECF0]/50'}`} />
            <span>LARP Persona</span>
          </button>
        </div>

        {/* Custom High-Gloss Floating Dropdown Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => { playClick(); setDropdownOpen(!dropdownOpen); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-sans font-medium text-[#E8ECF0] bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-xl border border-white/[0.14] hover:border-white/[0.3] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-all active:scale-95 ${
              dropdownOpen ? 'ring-2 ring-[#7C6AE8]/40 border-[#7C6AE8]/60' : ''
            }`}
          >
            <span className="text-[#E8ECF0]/90">{activeNicheLabel}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-[#E8ECF0]/60 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#7C6AE8]' : ''}`} />
          </button>

          {/* Floating Frosted Glass Dropdown Panel */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute top-full mt-2 left-0 sm:left-auto sm:right-0 w-56 rounded-2xl bg-[#12161A]/95 backdrop-blur-2xl border border-white/[0.15] shadow-2xl p-1.5 z-50 text-left"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#E8ECF0]/40 px-3 py-1.5">
                  Filter by Niche
                </div>
                {NICHES.map((n) => {
                  const isSelected = n.id === niche;
                  return (
                    <button
                      key={n.id}
                      onClick={() => {
                        playClick();
                        onNicheChange(n.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-sans transition-all ${
                        isSelected
                          ? 'bg-[#7C6AE8]/20 text-[#E8ECF0] font-semibold border border-[#7C6AE8]/40'
                          : 'text-[#E8ECF0]/70 hover:text-[#E8ECF0] hover:bg-white/[0.06]'
                      }`}
                    >
                      <span>{n.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#7C6AE8]" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

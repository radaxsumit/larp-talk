import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Volume2, 
  VolumeX, 
  HelpCircle, 
  ChevronDown, 
  Zap, 
  Compass, 
  Shield, 
  ExternalLink,
  Check,
  Lightbulb,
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
  onOpenHowItWorks,
  onOpenFeedback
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
    <header className="w-full pt-3 pb-2 px-4 flex flex-col items-center justify-center text-center select-none z-30 relative">
      {/* 1. Top Bar: How-It-Works, Center Brand (LarpTalk + Author Stacked), Suggestions & Mute */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-3">
        {/* Left: How It Works */}
        <button
          onClick={() => {
            playClick();
            if (onOpenHowItWorks) onOpenHowItWorks();
          }}
          className="group flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#E8ECF0]/80 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] transition-colors"
          title="What is LarpTalk & how to play"
        >
          <HelpCircle className="w-3.5 h-3.5 text-[#9B8DF0]" />
          <span>How It Works</span>
        </button>

        {/* Center: LarpTalk Brand + "made by @sumit_prajapati_3" Stacked Underneath with Wave Hover Animation */}
        <div className="flex flex-col items-center justify-center">
          <span className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-[#E8ECF0] leading-none mb-1">
            LarpTalk
          </span>

          {/* User's Instagram Handle Pill (Underneath, No Pop, Magical Wave on Hover) */}
          <div className="relative group/author flex items-center justify-center">
            {/* Animated Wave & Sprinkles coming out from behind on hover */}
            <div className="absolute -inset-x-5 -inset-y-2 pointer-events-none opacity-0 group-hover/author:opacity-100 transition-all duration-300 flex items-center justify-center overflow-visible">
              <svg className="w-full h-8 text-[#9B8DF0]" viewBox="0 0 160 30" fill="none">
                {/* Wavy line behind */}
                <path
                  d="M10 15 Q 35 3, 60 15 T 110 15 T 150 15"
                  stroke="url(#sprinkleWave)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="animate-[pulse_1.5s_ease-in-out_infinite]"
                />
                {/* Sprinkles / Stars */}
                <circle cx="22" cy="7" r="1.5" fill="#6ABED8" className="animate-ping" />
                <circle cx="138" cy="7" r="1.5" fill="#ADA0F5" className="animate-ping" />
                <circle cx="80" cy="24" r="1.2" fill="#E8ECF0" />
                <defs>
                  <linearGradient id="sprinkleWave" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C6AE8" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#6ABED8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#9B8DF0" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <a
              href="https://www.instagram.com/sumit_prajapati_3?knvt=MWczZW93dnN5anUyag=="
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-medium text-[#E8ECF0]/70 hover:text-[#E8ECF0] bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] hover:border-[#7C6AE8]/40 transition-colors"
              title="Made by @sumit_prajapati_3"
            >
              <span className="text-[#E8ECF0]/40 text-[10px]">made by</span>
              <span className="text-[#9B8DF0] font-medium group-hover/author:text-white transition-colors">
                @sumit_prajapati_3
              </span>
              <ExternalLink className="w-2.5 h-2.5 text-[#E8ECF0]/40 group-hover/author:text-[#9B8DF0] transition-colors" />
            </a>
          </div>
        </div>

        {/* Right: Feedback / Suggestion Button + Audio Mute */}
        <div className="flex items-center gap-2">
          {/* Suggestion Button */}
          <button
            onClick={() => {
              playClick();
              if (onOpenFeedback) onOpenFeedback();
            }}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-medium text-[#E8ECF0]/80 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] transition-colors"
            title="Suggest an improvement"
          >
            <Lightbulb className="w-3.5 h-3.5 text-[#6ABED8] group-hover:text-amber-300 transition-colors" />
            <span className="hidden sm:inline">Suggestions</span>
          </button>

          {/* Audio Mute Switch */}
          <button
            onClick={onToggleMute}
            className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#E8ECF0]/70 hover:text-[#E8ECF0] transition-colors"
            title={isMuted ? 'Unmute Sound (M)' : 'Mute Sound (M)'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-[#5CB88A]" />}
          </button>
        </div>
      </div>

      {/* 2. Mode Segment Bar & Custom Glossy Dropdown */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {/* Mode Switcher */}
        <div className="relative flex items-center bg-white/[0.04] border border-white/[0.1] p-1 rounded-full">
          {/* Mode Option 1: Off the cuff */}
          <button
            onClick={() => { playClick(); onModeChange('off_cuff'); }}
            className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors flex items-center gap-1.5 z-10 ${
              mode === 'off_cuff' ? 'text-white font-semibold' : 'text-[#E8ECF0]/60 hover:text-white'
            }`}
          >
            {mode === 'off_cuff' && (
              <motion.div
                layoutId="activeModePill"
                className="absolute inset-0 bg-white/[0.14] border border-white/[0.2] rounded-full shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
              />
            )}
            <Zap className={`w-3.5 h-3.5 ${mode === 'off_cuff' ? 'text-[#7C6AE8]' : 'text-[#E8ECF0]/50'}`} />
            <span>Off the cuff</span>
          </button>

          {/* Mode Option 2: Deep Thinker (30s) */}
          <button
            onClick={() => { playClick(); onModeChange('deep_thinker'); }}
            className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors flex items-center gap-1.5 z-10 ${
              mode === 'deep_thinker' ? 'text-white font-semibold' : 'text-[#E8ECF0]/60 hover:text-white'
            }`}
          >
            {mode === 'deep_thinker' && (
              <motion.div
                layoutId="activeModePill"
                className="absolute inset-0 bg-white/[0.14] border border-white/[0.2] rounded-full shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
              />
            )}
            <Compass className={`w-3.5 h-3.5 ${mode === 'deep_thinker' ? 'text-[#6ABED8]' : 'text-[#E8ECF0]/50'}`} />
            <span>Deep Thinker (30s)</span>
          </button>

          {/* Mode Option 3: LARP Persona */}
          <button
            onClick={() => { playClick(); onModeChange('larp'); }}
            className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-colors flex items-center gap-1.5 z-10 ${
              mode === 'larp' ? 'text-white font-semibold' : 'text-[#E8ECF0]/60 hover:text-white'
            }`}
          >
            {mode === 'larp' && (
              <motion.div
                layoutId="activeModePill"
                className="absolute inset-0 bg-white/[0.14] border border-white/[0.2] rounded-full shadow-sm -z-10"
                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
              />
            )}
            <Shield className={`w-3.5 h-3.5 ${mode === 'larp' ? 'text-[#9B8DF0]' : 'text-[#E8ECF0]/50'}`} />
            <span>LARP Persona</span>
          </button>
        </div>

        {/* Niche Dropdown Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => { playClick(); setDropdownOpen(!dropdownOpen); }}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs font-sans font-medium text-[#E8ECF0] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] transition-colors ${
              dropdownOpen ? 'ring-2 ring-[#7C6AE8]/40 border-[#7C6AE8]/60' : ''
            }`}
          >
            <span className="text-[#E8ECF0]/90">{activeNicheLabel}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-[#E8ECF0]/60 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#7C6AE8]' : ''}`} />
          </button>

          {/* Floating Dropdown Panel */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute top-full mt-2 left-0 sm:left-auto sm:right-0 w-56 rounded-2xl bg-[#12161A] border border-white/[0.12] shadow-2xl p-1.5 z-50 text-left"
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

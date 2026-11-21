import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCw, Volume2, VolumeX, Sliders, Check, Target, Compass, Sparkles } from 'lucide-react';
import { TOPICS, NICHES } from '../data/topics';
import { playMechanicalTick, playLandingChime, playClick } from '../utils/soundEffects';

export default function UnpromptedReel({
  mode,
  niche,
  onNicheChange,
  onStartTimer,
  onOpenCustomModal,
  isMuted,
  onToggleMute,
  onSpinStateChange
}) {
  const [currentTopic, setCurrentTopic] = useState(() => TOPICS[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [isTickActive, setIsTickActive] = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(60);

  const spinAnimationRef = useRef(null);

  // Easing function: Cubic Ease-Out
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const handleSpin = () => {
    if (isSpinning) return;
    playClick();

    setIsSpinning(true);
    setHasSpun(true);
    if (onSpinStateChange) onSpinStateChange(true);

    const pool = niche === 'all'
      ? TOPICS
      : TOPICS.filter((t) => t.niche === niche);

    const targetTopic = pool[Math.floor(Math.random() * pool.length)];
    const duration = 4400; // 4.4 seconds total spin
    const totalSteps = Math.floor(Math.random() * 8) + 38; // 38-45 steps
    const startTime = performance.now();
    let lastStep = -1;

    const animateSpin = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const currentStep = Math.floor(easedProgress * totalSteps);

      if (currentStep !== lastStep) {
        lastStep = currentStep;

        if (progress >= 1) {
          // Landing frame!
          setCurrentTopic(targetTopic);
          setIsTickActive(true);
          playLandingChime();
          setTimeout(() => setIsTickActive(false), 90);
        } else {
          // Cycling frame!
          const randomCycleTopic = pool[Math.floor(Math.random() * pool.length)];
          setCurrentTopic(randomCycleTopic);
          setIsTickActive(true);
          playMechanicalTick(progress);
          setTimeout(() => setIsTickActive(false), 70);
        }
      }

      if (progress < 1) {
        spinAnimationRef.current = requestAnimationFrame(animateSpin);
      } else {
        setIsSpinning(false);
        if (onSpinStateChange) onSpinStateChange(false);
      }
    };

    spinAnimationRef.current = requestAnimationFrame(animateSpin);
  };

  // Keyboard shortcut: Space to spin
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleSpin();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSpinning, niche]);

  // Clean up animation on unmount
  useEffect(() => {
    return () => {
      if (spinAnimationRef.current) {
        cancelAnimationFrame(spinAnimationRef.current);
      }
    };
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-between items-center text-center px-4 py-4 max-w-5xl mx-auto w-full select-none relative z-10">
      {/* Subtle Unobtrusive Ambient Corner Coordinates (Fills empty space elegantly) */}
      <div className="pointer-events-none absolute top-4 left-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#F4E8D6]/30 tracking-widest uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C47A4A]/60" />
        <span>REEL #01 · 17 TOPICS LOADED</span>
      </div>

      <div className="pointer-events-none absolute top-4 right-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#F4E8D6]/30 tracking-widest uppercase">
        <span>CADENCE TARGET · 120-145 WPM</span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#6FC3D8]/60" />
      </div>

      <div className="pointer-events-none absolute bottom-6 left-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#F4E8D6]/20 tracking-widest uppercase">
        <span>[ 37.7749° N, 122.4194° W ]</span>
      </div>

      <div className="pointer-events-none absolute bottom-6 right-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#F4E8D6]/20 tracking-widest uppercase">
        <span>LOW LATENCY AUDIO · SYNCED</span>
      </div>

      {/* 1. Subtitle Mode Description */}
      <div className="text-xs font-sans tracking-wide text-[#F4E8D6]/60 max-w-md pt-1">
        {mode === 'off_cuff' && 'Draw a topic and speak immediately. Zero preparation. Eliminate hesitation.'}
        {mode === 'deep_thinker' && 'Spin a concept, take 30s to structure the 3-part arc, then deliver.'}
        {mode === 'larp' && 'High-stakes persona sparring: adopt an unyielding executive frame.'}
      </div>

      {/* 2. THE REEL / STAGE (Centerpiece with Glossy Effects) */}
      <div className="my-auto py-4 sm:py-8 flex flex-col items-center justify-center w-full relative">
        {/* Glossy Liquid Eyebrow Pill */}
        <div className="mb-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-sans font-medium uppercase tracking-[0.2em] bg-white/[0.04] backdrop-blur-xl border border-white/[0.14] text-[#F4E8D6]/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)] transition-all">
            {isSpinning ? 'DRAWING…' : hasSpun ? 'YOUR TOPIC' : 'READY TO DRAW'}
          </span>
        </div>

        {/* Big Rotating Word Display (Fraunces Serif) */}
        <div className="min-h-[130px] sm:min-h-[170px] flex flex-col items-center justify-center w-full px-2">
          <h1
            className={`font-serif text-5xl sm:text-7xl md:text-8xl font-normal text-[#F4E8D6] tracking-tight leading-none text-center transition-all duration-75 drop-shadow-sm ${
              isTickActive ? 'is-spinning-tick' : ''
            }`}
          >
            {currentTopic.word}
          </h1>

          {/* Nuanced Prompt / Subtitle */}
          <motion.p
            key={currentTopic.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 sm:mt-5 text-sm sm:text-base font-sans text-[#F4E8D6]/70 max-w-xl mx-auto leading-relaxed transition-opacity ${
              isSpinning ? 'opacity-30 blur-[1px]' : 'opacity-100'
            }`}
          >
            "{currentTopic.prompt}"
          </motion.p>
        </div>

        {/* 3-Part Speech Arc Preview (What? So What? Now What?) */}
        {mode === 'deep_thinker' && !isSpinning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl w-full text-left"
          >
            <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] text-xs">
              <span className="font-mono text-[10px] text-[#C47A4A] uppercase tracking-wider block mb-1">
                01. WHAT?
              </span>
              <p className="text-[#F4E8D6]/80 leading-snug">{currentTopic.arc.what}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] text-xs">
              <span className="font-mono text-[10px] text-[#C47A4A] uppercase tracking-wider block mb-1">
                02. SO WHAT?
              </span>
              <p className="text-[#F4E8D6]/80 leading-snug">{currentTopic.arc.soWhat}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] text-xs">
              <span className="font-mono text-[10px] text-[#C47A4A] uppercase tracking-wider block mb-1">
                03. NOW WHAT?
              </span>
              <p className="text-[#F4E8D6]/80 leading-snug">{currentTopic.arc.nowWhat}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* 3. GLOSSY ACTION BAR (Bottom Centered Controls with Liquid Feedback) */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pb-3">
        {/* The Signature Terracotta "Spin Topic" Button with Glossy Specular Sheen */}
        <button
          disabled={isSpinning}
          onClick={handleSpin}
          className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-b from-[#E0925C] to-[#C47A4A] hover:from-[#F0A06A] hover:to-[#D18250] disabled:opacity-70 text-[#0B0E0D] font-sans font-semibold text-base tracking-wide shadow-accent-glow border border-white/25 active:scale-[0.96] active:translate-y-0.5 transition-all duration-200 ease-out flex items-center justify-center gap-2 group"
        >
          <RotateCw className={`w-4 h-4 transition-transform ${isSpinning ? 'animate-spin' : 'group-hover:rotate-45'}`} />
          <span>{isSpinning ? 'Spinning…' : 'Spin Topic'}</span>
        </button>

        {/* Secondary Action: Start Timer Button (Unlocks upon first spin) */}
        <button
          disabled={isSpinning}
          onClick={() => onStartTimer(currentTopic, selectedDuration)}
          className={`w-full sm:w-auto px-7 py-3.5 rounded-full font-sans text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 border ${
            hasSpun && !isSpinning
              ? 'bg-white/[0.06] hover:bg-white/[0.14] border-white/[0.2] hover:border-white/[0.4] text-[#F4E8D6] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] active:scale-[0.96] active:translate-y-0.5 cursor-pointer'
              : 'border-[#F4E8D6]/10 text-[#F4E8D6]/30 cursor-not-allowed bg-transparent'
          }`}
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start {selectedDuration >= 60 ? `${selectedDuration / 60}m` : `${selectedDuration}s`} Timer</span>
        </button>

        {/* Quick Liquid Duration Selector Pills */}
        <div className="relative flex items-center bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] p-1 rounded-full text-xs font-mono shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15)]">
          {[30, 60, 90, 120].map((dur) => (
            <button
              key={dur}
              disabled={isSpinning}
              onClick={() => { playClick(); setSelectedDuration(dur); }}
              className={`relative px-3 py-1.5 rounded-full transition-colors z-10 ${
                selectedDuration === dur
                  ? 'text-[#F4E8D6] font-bold'
                  : 'text-[#F4E8D6]/50 hover:text-[#F4E8D6]'
              }`}
            >
              {selectedDuration === dur && (
                <motion.div
                  layoutId="activeDurationPill"
                  className="absolute inset-0 bg-white/[0.16] border border-white/[0.25] rounded-full shadow-sm -z-10"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <span>{dur >= 60 ? `${dur / 60}m` : `${dur}s`}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard Hint Ribbon */}
      <div className="text-[11px] font-mono text-[#F4E8D6]/35 tracking-wider pb-1">
        PRESS <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.1] text-[#F4E8D6]/70">SPACE</kbd> TO SPIN ✦ ZERO SCROLLING
      </div>
    </div>
  );
}

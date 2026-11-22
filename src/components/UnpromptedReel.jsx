import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCw, Info, Hash, Clock, Keyboard, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { TOPICS, NICHES } from '../data/topics';
import { playMechanicalTick, playLandingChime, playClick } from '../utils/soundEffects';

const TIME_OPTIONS = [
  { mins: 1, seconds: 60, label: '1m' },
  { mins: 5, seconds: 300, label: '5m' },
  { mins: 10, seconds: 600, label: '10m' },
  { mins: 15, seconds: 900, label: '15m' }
];

export default function UnpromptedReel({
  mode,
  niche,
  onNicheChange,
  onStartTimer,
  onOpenCustomModal,
  onOpenHowItWorks,
  isMuted,
  onToggleMute,
  onSpinStateChange
}) {
  const [currentTopic, setCurrentTopic] = useState(() => TOPICS[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [isTickActive, setIsTickActive] = useState(false);
  const [selectedTimeIdx, setSelectedTimeIdx] = useState(0); // Default: 1m
  const [showTooltip, setShowTooltip] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);

  const currentTimeOption = TIME_OPTIONS[selectedTimeIdx] || TIME_OPTIONS[0];
  const selectedDuration = currentTimeOption.seconds;

  const handlePrevTime = () => {
    playClick();
    setSelectedTimeIdx((prev) => (prev > 0 ? prev - 1 : TIME_OPTIONS.length - 1));
  };

  const handleNextTime = () => {
    playClick();
    setSelectedTimeIdx((prev) => (prev < TIME_OPTIONS.length - 1 ? prev + 1 : 0));
  };

  const spinAnimationRef = useRef(null);

  // Live clock
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Easing function: Cubic Ease-Out
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const handleSpin = () => {
    if (isSpinning) return;
    playClick();

    setIsSpinning(true);
    setHasSpun(true);
    setShowTooltip(false);
    if (onSpinStateChange) onSpinStateChange(true);

    const pool = niche === 'all'
      ? TOPICS
      : TOPICS.filter((t) => t.niche === niche);

    const targetTopic = pool[Math.floor(Math.random() * pool.length)];
    const duration = 4200; // 4.2 seconds spin
    const totalSteps = Math.floor(Math.random() * 8) + 38;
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
        setSessionCount((c) => c + 1);
        if (onSpinStateChange) onSpinStateChange(false);
      }
    };

    spinAnimationRef.current = requestAnimationFrame(animateSpin);
  };

  // Keyboard shortcut: Space to spin, ? for help, T for timer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleSpin();
      } else if (e.key === '?' || e.key === 'h' || e.key === 'H') {
        if (onOpenHowItWorks) onOpenHowItWorks();
      } else if (e.key === 't' || e.key === 'T') {
        if (hasSpun && !isSpinning) {
          onStartTimer(currentTopic, selectedDuration);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSpinning, niche, onOpenHowItWorks, hasSpun, currentTopic, selectedDuration]);

  // Clean up animation on unmount
  useEffect(() => {
    return () => {
      if (spinAnimationRef.current) {
        cancelAnimationFrame(spinAnimationRef.current);
      }
    };
  }, []);

  // Format time
  const formatTime = (d) => {
    const h = d.getHours();
    const m = d.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12}:${m < 10 ? '0' : ''}${m} ${ampm}`;
  };

  const formatDate = (d) => {
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Pool count
  const pool = niche === 'all' ? TOPICS : TOPICS.filter((t) => t.niche === niche);

  return (
    <div className="flex-1 flex flex-col justify-between items-center text-center px-4 pt-2 pb-8 sm:pb-12 md:pb-14 max-w-5xl mx-auto w-full select-none relative z-10">
      {/* Corner Widget: Top-left — Session Counter */}
      <div className="pointer-events-none absolute top-2 left-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#E8ECF0]/35 tracking-widest uppercase">
        <Hash className="w-3 h-3 text-[#7C6AE8]/50" />
        <span>SESSION {sessionCount} · {pool.length} TOPICS</span>
      </div>

      {/* Corner Widget: Top-right — Live Clock */}
      <div className="pointer-events-none absolute top-2 right-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#E8ECF0]/35 tracking-widest uppercase">
        <span>{formatDate(now)}</span>
        <Clock className="w-3 h-3 text-[#6ABED8]/50" />
        <span>{formatTime(now)}</span>
      </div>

      {/* Corner Widget: Bottom-left — Shortcuts */}
      <div className="pointer-events-none absolute bottom-4 left-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#E8ECF0]/25 tracking-widest uppercase">
        <Keyboard className="w-3 h-3 text-[#E8ECF0]/30" />
        <span>SPACE spin · T timer · ? guide</span>
      </div>

      {/* Corner Widget: Bottom-right — Audio Status */}
      <div className="pointer-events-none absolute bottom-4 right-6 hidden lg:flex items-center gap-2 text-[10px] font-mono text-[#E8ECF0]/25 tracking-widest uppercase">
        <Sparkles className="w-3 h-3 text-[#7C6AE8]/50" />
        <span>{isMuted ? 'AUDIO MUTED' : 'SYNTH AUDIO · READY'}</span>
      </div>

      {/* 1. Clear Tagline & Mode Guidance */}
      <div className="pt-1 flex flex-col items-center gap-1.5 max-w-lg">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-[#9B8DF0]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C6AE8]" />
          <span>IMPROMPTU SPEAKING GYM</span>
        </div>
        <p className="text-xs sm:text-[13px] font-sans tracking-wide text-[#E8ECF0]/70 leading-snug">
          {mode === 'off_cuff' && 'Spin a random topic, hit timer, and speak aloud with zero preparation.'}
          {mode === 'deep_thinker' && 'Spin a concept, take 30s to structure the 3-part arc, then deliver smoothly.'}
          {mode === 'larp' && 'High-stakes persona sparring: assume an executive frame and pitch your thesis.'}
        </p>
      </div>

      {/* 2. THE REEL / STAGE */}
      <div className="my-auto py-3 sm:py-6 flex flex-col items-center justify-center w-full relative">
        {/* Eyebrow Pill */}
        <div className="mb-3">
          <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-sans font-medium uppercase tracking-[0.2em] bg-white/[0.04] border border-white/[0.12] text-[#E8ECF0]/90">
            {isSpinning ? 'DRAWING…' : hasSpun ? 'YOUR TOPIC' : 'READY TO DRAW'}
          </span>
        </div>

        {/* Big Rotating Word Display (Fraunces Serif) */}
        <div className="min-h-[110px] sm:min-h-[150px] flex flex-col items-center justify-center w-full px-2 relative">
          <h1
            className={`font-serif text-5xl sm:text-7xl md:text-8xl font-normal text-[#E8ECF0] tracking-tight leading-none text-center transition-all duration-75 drop-shadow-sm ${
              isTickActive ? 'is-spinning-tick' : ''
            }`}
            onMouseEnter={() => !isSpinning && hasSpun && currentTopic.tooltip && setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            {currentTopic.word}
          </h1>

          {/* Hover Tooltip with Topic Context */}
          <AnimatePresence>
            {showTooltip && currentTopic.tooltip && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="absolute top-full mt-2 max-w-sm px-4 py-2.5 rounded-xl bg-[#12161A] border border-white/[0.14] shadow-2xl text-left z-50"
              >
                <div className="flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-[#7C6AE8] mt-0.5 shrink-0" />
                  <p className="text-xs font-sans text-[#E8ECF0]/80 leading-relaxed">
                    {currentTopic.tooltip}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nuanced Prompt / Subtitle */}
          <motion.p
            key={currentTopic.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 sm:mt-5 text-sm sm:text-base font-sans text-[#E8ECF0]/75 max-w-xl mx-auto leading-relaxed transition-opacity ${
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
            className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl w-full text-left"
          >
            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.1] text-xs">
              <span className="font-mono text-[10px] text-[#7C6AE8] uppercase tracking-wider block mb-1">
                01. WHAT?
              </span>
              <p className="text-[#E8ECF0]/80 leading-snug">{currentTopic.arc.what}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.1] text-xs">
              <span className="font-mono text-[10px] text-[#7C6AE8] uppercase tracking-wider block mb-1">
                02. SO WHAT?
              </span>
              <p className="text-[#E8ECF0]/80 leading-snug">{currentTopic.arc.soWhat}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.1] text-xs">
              <span className="font-mono text-[10px] text-[#7C6AE8] uppercase tracking-wider block mb-1">
                03. NOW WHAT?
              </span>
              <p className="text-[#E8ECF0]/80 leading-snug">{currentTopic.arc.nowWhat}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* 3. LIFTED FLOATING ACTION DOCK: Spin, Start Timer, and Arrow Duration Stepper (1, 5, 10, 15m) */}
      <div className="w-full flex flex-col items-center justify-center gap-3.5 mb-2">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Spin Topic Button (No shine, clean solid design) */}
          <button
            disabled={isSpinning}
            onClick={handleSpin}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#7C6AE8] hover:bg-[#8E7FF0] disabled:opacity-60 text-white font-sans font-semibold text-base tracking-wide transition-colors flex items-center justify-center gap-2 shadow-sm active:scale-95"
          >
            <RotateCw className={`w-4 h-4 transition-transform ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Spinning…' : 'Spin Topic'}</span>
          </button>

          {/* Secondary Action: Start Timer Button */}
          <button
            disabled={isSpinning}
            onClick={() => onStartTimer(currentTopic, selectedDuration)}
            className={`w-full sm:w-auto px-7 py-3.5 rounded-full font-sans text-sm font-medium transition-colors flex items-center justify-center gap-2 border ${
              hasSpun && !isSpinning
                ? 'bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.16] hover:border-white/[0.3] text-[#E8ECF0] cursor-pointer active:scale-95'
                : 'border-white/[0.08] text-[#E8ECF0]/30 cursor-not-allowed bg-transparent'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Start {currentTimeOption.label} Timer</span>
          </button>

          {/* Duration Selector: Clean Button with Arrows for 1, 5, 10, 15 mins */}
          <div className="flex items-center bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.14] rounded-full p-1 text-xs font-mono transition-colors shadow-sm">
            <button
              disabled={isSpinning}
              onClick={handlePrevTime}
              className="p-2 rounded-full hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-white transition-colors"
              title="Previous time"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              disabled={isSpinning}
              onClick={handleNextTime}
              className="px-3 py-1 font-semibold text-white tracking-wider min-w-[50px] text-center hover:text-[#9B8DF0] transition-colors"
              title="Click to cycle time (1m, 5m, 10m, 15m)"
            >
              {currentTimeOption.label}
            </button>

            <button
              disabled={isSpinning}
              onClick={handleNextTime}
              className="p-2 rounded-full hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-white transition-colors"
              title="Next time"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Keyboard Hint Ribbon */}
        <div className="text-[11px] font-mono text-[#E8ECF0]/35 tracking-wider">
          PRESS <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.1] text-[#E8ECF0]/70">SPACE</kbd> TO SPIN · PRESS <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.1] text-[#E8ECF0]/70">?</kbd> FOR GUIDE
        </div>
      </div>
    </div>
  );
}

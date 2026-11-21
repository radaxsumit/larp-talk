import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Square, RotateCcw, Sparkles } from 'lucide-react';
import { playClick, playFanfare, playMechanicalTick } from '../utils/soundEffects';

export default function UnpromptedTimerOverlay({
  isOpen,
  onClose,
  topic,
  duration = 60,
  onComplete
}) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(true);

  const timerIntervalRef = useRef(null);

  // Initialize Timer on Open or Duration Change
  useEffect(() => {
    if (!isOpen) return;

    setTimeLeft(duration);
    setIsRunning(true);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isOpen, duration]);

  // Timer countdown
  useEffect(() => {
    if (!isOpen || !isRunning) return;

    timerIntervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current);
          handleFinish(true);
          return 0;
        }
        if (prev <= 5) playMechanicalTick(0.8);
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isOpen, isRunning]);

  const togglePause = () => {
    playClick();
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    playClick();
    setTimeLeft(duration);
    setIsRunning(true);
  };

  const handleFinish = (natural = false) => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

    playFanfare();

    const elapsed = duration - timeLeft;

    onComplete({
      topic,
      duration: elapsed > 0 ? elapsed : duration,
      targetDuration: duration,
      naturalFinish: natural
    });
  };

  if (!isOpen || !topic) return null;

  // Format MM:SS
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeFormatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

  // Circular progress math
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - ((duration - timeLeft) / duration) * circumference;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0D0F]/85 backdrop-blur-2xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-[#12161A]/95 border border-white/[0.12] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center text-[#E8ECF0]"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors"
            title="Close Timer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Topic Title in Fraunces Serif */}
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C6AE8] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#7C6AE8]">
              SPEAKING CHALLENGE
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#E8ECF0] font-normal tracking-tight mb-2">
            {topic.word}
          </h2>

          <p className="text-xs sm:text-sm font-sans text-[#E8ECF0]/65 max-w-lg mb-6 leading-relaxed">
            "{topic.prompt}"
          </p>

          {/* Giant Circular Countdown Timer */}
          <div className="relative w-48 h-48 flex items-center justify-center mb-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 170 170">
              {/* Background ring */}
              <circle
                cx="85"
                cy="85"
                r={radius}
                className="stroke-white/[0.08]"
                strokeWidth="5"
                fill="none"
              />
              {/* Animated Progress ring in vibrant violet / cyan gradient */}
              <defs>
                <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9B8DF0" />
                  <stop offset="100%" stopColor="#7C6AE8" />
                </linearGradient>
              </defs>
              <circle
                cx="85"
                cy="85"
                r={radius}
                stroke="url(#timerGradient)"
                className="transition-all duration-300"
                strokeWidth="5.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {/* Countdown Digits */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-4xl sm:text-5xl font-light text-[#E8ECF0] tracking-tight">
                {timeFormatted}
              </span>
              <span className={`text-[10px] font-mono uppercase tracking-widest mt-1.5 px-2 py-0.5 rounded-full ${
                isRunning
                  ? 'text-[#7C6AE8] bg-[#7C6AE8]/15 font-semibold'
                  : 'text-[#E8ECF0]/40 bg-white/[0.05]'
              }`}>
                {isRunning ? 'SPEAK.' : 'PAUSED'}
              </span>
            </div>
          </div>

          {/* 3-Stage Speech Arc Guidance */}
          {topic.arc && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full text-left mb-7 max-w-xl">
              <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.1] text-xs shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                <span className="font-mono text-[10px] text-[#7C6AE8] uppercase tracking-wider block mb-1">
                  01. WHAT?
                </span>
                <p className="text-[11px] text-[#E8ECF0]/75 leading-relaxed">{topic.arc.what}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.1] text-xs shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                <span className="font-mono text-[10px] text-[#7C6AE8] uppercase tracking-wider block mb-1">
                  02. SO WHAT?
                </span>
                <p className="text-[11px] text-[#E8ECF0]/75 leading-relaxed">{topic.arc.soWhat}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.1] text-xs shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                <span className="font-mono text-[10px] text-[#7C6AE8] uppercase tracking-wider block mb-1">
                  03. NOW WHAT?
                </span>
                <p className="text-[11px] text-[#E8ECF0]/75 leading-relaxed">{topic.arc.nowWhat}</p>
              </div>
            </div>
          )}

          {/* Clean Controls (No Audio Rec / Pure Distraction-Free Timer) */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="p-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-[#E8ECF0]/70 hover:text-[#E8ECF0] transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={togglePause}
              className="px-6 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.15] text-xs font-mono tracking-wider transition-colors flex items-center gap-2"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? 'PAUSE' : 'RESUME'}</span>
            </button>

            <button
              onClick={() => handleFinish(false)}
              className="btn-shine relative overflow-hidden px-7 py-2.5 rounded-full bg-gradient-to-b from-[#9B8DF0] to-[#7C6AE8] hover:from-[#ADA0F5] hover:to-[#8E7FF0] text-[#0A0D0F] text-xs font-mono font-bold tracking-wider transition-all shadow-accent-glow flex items-center gap-2 active:scale-95"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>FINISH & COMPLETE</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

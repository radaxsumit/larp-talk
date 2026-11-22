import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Square, RotateCcw } from 'lucide-react';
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
  const timeFormatted = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;

  // Progress fraction (1 -> 0 as time elapses, or 0 -> 1 for elapsed progress)
  const elapsedFraction = (duration - timeLeft) / duration;
  const remainingFraction = timeLeft / duration;

  // Radial Dial Math (Matching Reference Design)
  const cx = 120;
  const cy = 120;
  const trackRadius = 96;
  const circumference = 2 * Math.PI * trackRadius;
  const strokeDashoffset = circumference - remainingFraction * circumference;

  // 60 Radial Comb Tick Marks
  const tickCount = 60;
  const ticks = Array.from({ length: tickCount }).map((_, i) => {
    const angle = (i / tickCount) * Math.PI * 2 - Math.PI / 2;
    const rInner = 83;
    const rOuter = 91;
    const x1 = cx + Math.cos(angle) * rInner;
    const y1 = cy + Math.sin(angle) * rInner;
    const x2 = cx + Math.cos(angle) * rOuter;
    const y2 = cy + Math.sin(angle) * rOuter;

    // Active if within remaining progress
    const tickFraction = i / tickCount;
    const isActive = tickFraction <= remainingFraction;

    return { x1, y1, x2, y2, isActive };
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="relative w-full max-w-lg bg-[#111519] border border-white/[0.12] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center text-[#E8ECF0]"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#E8ECF0]/60 hover:text-[#E8ECF0] transition-colors"
            title="Close Timer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Reference Heading: "Focus" */}
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight mb-1">
            Focus
          </h2>

          <p className="text-xs sm:text-sm font-sans text-[#9B8DF0] font-medium max-w-md mb-6 leading-snug">
            "{topic.word}: {topic.prompt}"
          </p>

          {/* Radial Comb Dial Clock (Redesigned as per Reference Image) */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center mb-6 select-none">
            <svg className="w-full h-full" viewBox="0 0 240 240">
              {/* Outer faint background track */}
              <circle
                cx={cx}
                cy={cy}
                r={trackRadius}
                fill="none"
                stroke="#7C6AE8"
                strokeOpacity="0.12"
                strokeWidth="11"
              />

              {/* Active Progress Arc */}
              <circle
                cx={cx}
                cy={cy}
                r={trackRadius}
                fill="none"
                stroke="#9B8DF0"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform={`rotate(-90 ${cx} ${cy})`}
                className="transition-all duration-300"
              />

              {/* Radial Comb Tick Marks */}
              {ticks.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isActive ? '#9B8DF0' : 'rgba(255,255,255,0.12)'}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity={t.isActive ? 0.85 : 0.3}
                />
              ))}

              {/* Cardinal Markers: 60 (Top), 15 (Right), 30 (Bottom), 45 (Left) */}
              <text x={cx} y={48} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="500">
                60
              </text>
              <text x={192} y={cy} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="500">
                15
              </text>
              <text x={cx} y={192} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="500">
                30
              </text>
              <text x={48} y={cy} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="500">
                45
              </text>
            </svg>

            {/* Dial Center: Countdown Digits and Subtitle */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-serif text-4xl sm:text-5xl font-light text-white tracking-tight leading-none mb-1">
                {timeFormatted}
              </span>
              <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#E8ECF0]/50 font-semibold">
                {isRunning ? 'SPEAKING' : 'PAUSED'}
              </span>
            </div>
          </div>

          {/* Reference Bottom Controls: Clean Pill Button */}
          <div className="flex items-center justify-center gap-3 w-full">
            <button
              onClick={handleReset}
              className="p-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-[#E8ECF0]/70 hover:text-white transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Signature Off-White Pill Start/Pause Button (Matching Reference) */}
            <button
              onClick={togglePause}
              className="px-8 py-3 rounded-full bg-[#EDE8E3] hover:bg-white text-[#0A0D0F] font-sans font-semibold text-sm tracking-wide shadow-md transition-colors flex items-center justify-center gap-2 active:scale-95"
            >
              {isRunning ? (
                <>
                  <span>Pause</span>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                </>
              ) : (
                <>
                  <span>Start</span>
                  <Play className="w-3.5 h-3.5 fill-current" />
                </>
              )}
            </button>

            <button
              onClick={() => handleFinish(false)}
              className="px-5 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-xs font-sans text-[#E8ECF0]/80 hover:text-white transition-colors flex items-center gap-1.5 active:scale-95"
              title="Finish Round"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Finish</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

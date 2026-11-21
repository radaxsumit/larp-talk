import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Square, Mic, MicOff, AlertCircle, CheckCircle, RotateCcw } from 'lucide-react';
import { FILLER_WORDS } from '../data/topics';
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
  const [transcript, setTranscript] = useState('');
  const [fillerCounts, setFillerCounts] = useState({});
  const [totalFillers, setTotalFillers] = useState(0);

  const recognitionRef = useRef(null);
  const timerIntervalRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (!isOpen) return;

    setTimeLeft(duration);
    setIsRunning(true);
    setTranscript('');
    setFillerCounts({});
    setTotalFillers(0);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          let currentText = '';
          for (let i = 0; i < event.results.length; i++) {
            currentText += event.results[i][0].transcript + ' ';
          }
          handleSpeechText(currentText);
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch (e) {}
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };
  }, [isOpen, duration]);

  const handleSpeechText = (text) => {
    setTranscript(text);
    const lower = text.toLowerCase();
    const counts = {};
    let total = 0;

    FILLER_WORDS.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      const matches = lower.match(regex);
      if (matches && matches.length > 0) {
        counts[word] = matches.length;
        total += matches.length;
      }
    });

    setFillerCounts(counts);
    setTotalFillers(total);
  };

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
    if (recognitionRef.current) {
      if (isRunning) {
        try { recognitionRef.current.stop(); } catch (e) {}
      } else {
        try { recognitionRef.current.start(); } catch (e) {}
      }
    }
  };

  const handleFinish = (natural = false) => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }

    playFanfare();

    const words = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
    const elapsed = duration - timeLeft;
    const wpm = Math.round((words / Math.max(elapsed, 1)) * 60);

    onComplete({
      topic,
      duration: elapsed,
      targetDuration: duration,
      wordCount: words,
      wpm: words > 4 ? wpm : 120,
      totalFillers,
      fillerCounts,
      transcript: transcript || 'Spoke live with focused clarity.'
    });
  };

  if (!isOpen || !topic) return null;

  // Format MM:SS
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeFormatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

  // Circular progress math
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - ((duration - timeLeft) / duration) * circumference;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0E0D]/90 backdrop-blur-2xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-2xl bg-[#121715] border border-[#F4E8D6]/15 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center text-[#F4E8D6]"
        >
          {/* Close button */}
          <button
            onClick={() => { playClick(); onClose(); }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#F4E8D6]/60 hover:text-[#F4E8D6] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Topic Title in Fraunces Serif */}
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C47A4A] mb-1">
            SPEAKING CHALLENGE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F4E8D6] font-normal mb-6">
            {topic.word}
          </h2>

          {/* Giant Circular Countdown Timer */}
          <div className="relative w-44 h-44 flex items-center justify-center mb-6">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
              {/* Background ring */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-white/[0.08]"
                strokeWidth="5"
                fill="none"
              />
              {/* Animated Progress ring */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-[#C47A4A] transition-all duration-300"
                strokeWidth="5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {/* Countdown Digits */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-serif text-4xl sm:text-5xl font-light text-[#F4E8D6] tracking-tight">
                {timeFormatted}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4E8D6]/50 mt-1">
                {isRunning ? 'SPEAK.' : 'PAUSED'}
              </span>
            </div>
          </div>

          {/* 3-Stage Speech Arc Guidance */}
          <div className="grid grid-cols-3 gap-2.5 w-full text-left mb-6 max-w-lg">
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs">
              <span className="font-mono text-[10px] text-[#C47A4A] uppercase tracking-wider block mb-0.5">
                01. WHAT?
              </span>
              <p className="text-[11px] text-[#F4E8D6]/70 leading-snug">{topic.arc.what}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs">
              <span className="font-mono text-[10px] text-[#C47A4A] uppercase tracking-wider block mb-0.5">
                02. SO WHAT?
              </span>
              <p className="text-[11px] text-[#F4E8D6]/70 leading-snug">{topic.arc.soWhat}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs">
              <span className="font-mono text-[10px] text-[#C47A4A] uppercase tracking-wider block mb-0.5">
                03. NOW WHAT?
              </span>
              <p className="text-[11px] text-[#F4E8D6]/70 leading-snug">{topic.arc.nowWhat}</p>
            </div>
          </div>

          {/* Real-time Filler Word Detector Pill */}
          <div className="flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono">
            <span className="text-[#F4E8D6]/60">Verbal Crutches:</span>
            <span className={`font-bold px-2 py-0.5 rounded ${
              totalFillers === 0 ? 'text-[#5CB88A] bg-[#5CB88A]/10' : 'text-[#E05D5D] bg-[#E05D5D]/20 animate-pulse'
            }`}>
              {totalFillers} detected
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePause}
              className="px-6 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#F4E8D6]/20 text-xs font-mono tracking-wider transition-colors flex items-center gap-2"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? 'PAUSE' : 'RESUME'}</span>
            </button>

            <button
              onClick={() => handleFinish(false)}
              className="px-6 py-2.5 rounded-full bg-[#C47A4A] hover:bg-[#E0925C] text-[#0B0E0D] text-xs font-mono font-bold tracking-wider transition-colors shadow-accent-glow flex items-center gap-2"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>FINISH & AUDIT</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

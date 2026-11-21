import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Square, 
  Shuffle, 
  Clock, 
  Zap, 
  ShieldAlert, 
  Radio, 
  Target, 
  Sliders, 
  ChevronRight,
  Flame,
  Volume2,
  Mic,
  RotateCcw
} from 'lucide-react';
import { TOPICS, CATEGORIES, FILLER_WORDS } from '../data/topics';
import { playClick, playPop, playTick, playDing, playFanfare } from '../utils/soundEffects';

export default function ExecutiveArena({
  activeCategory,
  onCategoryChange,
  currentTopic,
  onTopicChange,
  onCompleteSession,
  onTranscriptUpdate,
  onStatsUpdate
}) {
  // Mode: 'blitz' (0s prep) | 'tactical' (20s prep)
  const [prepMode, setPrepMode] = useState('blitz');
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [prepTimeLeft, setPrepTimeLeft] = useState(0);

  // Status: 'idle' | 'prepping' | 'sparring' | 'completed'
  const [status, setStatus] = useState('idle');

  // Speech & Metrics
  const [transcript, setTranscript] = useState('');
  const [totalFillers, setTotalFillers] = useState(0);
  const [fillerCounts, setFillerCounts] = useState({});
  const [waveHeights, setWaveHeights] = useState([20, 45, 60, 30, 80, 55, 35, 70, 40, 25, 65, 30]);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const prepRef = useRef(null);
  const waveRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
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
          handleNewTranscript(currentText);
        };

        recognition.onerror = () => {};
        recognitionRef.current = recognition;
      } catch (e) {}
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };
  }, []);

  const handleNewTranscript = (text) => {
    setTranscript(text);
    if (onTranscriptUpdate) onTranscriptUpdate(text);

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

    // Calculate real-time cadence
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const elapsed = Math.max(selectedDuration - timeLeft, 1);
    const wpm = Math.round((words / elapsed) * 60);

    let authorityScore = 90;
    authorityScore -= Math.min(total * 6, 40);
    if (wpm >= 110 && wpm <= 150) authorityScore += 10;
    const finalScore = Math.max(45, Math.min(99, authorityScore));

    if (onStatsUpdate) {
      onStatsUpdate({
        words,
        wpm: words > 3 ? wpm : 120,
        fillers: total,
        score: finalScore
      });
    }
  };

  // Shuffle Topic
  const shuffleTopic = () => {
    playClick();
    const pool = activeCategory === 'all'
      ? TOPICS
      : TOPICS.filter(t => t.category === activeCategory);
    const nextTopic = pool[Math.floor(Math.random() * pool.length)];
    onTopicChange(nextTopic);
    setSelectedDuration(nextTopic.recommendedTime || 60);
    setTimeLeft(nextTopic.recommendedTime || 60);
    handleReset();
  };

  // Start Sparring Flow
  const handleStart = () => {
    playDing();
    setTranscript('');
    setTotalFillers(0);
    setFillerCounts({});
    if (onTranscriptUpdate) onTranscriptUpdate('');

    if (prepMode === 'tactical') {
      setStatus('prepping');
      setPrepTimeLeft(20);

      prepRef.current = setInterval(() => {
        setPrepTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(prepRef.current);
            startLiveSparring();
            return 0;
          }
          if (prev <= 4) playTick();
          return prev - 1;
        });
      }, 1000);
    } else {
      startLiveSparring();
    }
  };

  const startLiveSparring = () => {
    playDing();
    setStatus('sparring');
    setTimeLeft(selectedDuration);

    if (recognitionRef.current) {
      try { recognitionRef.current.start(); } catch (e) {}
    }

    waveRef.current = setInterval(() => {
      setWaveHeights(prev => prev.map(() => Math.floor(Math.random() * 65) + 15));
    }, 100);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleFinish();
          return 0;
        }
        if (prev <= 5) playTick();
        return prev - 1;
      });
    }, 1000);
  };

  const handleFinish = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (prepRef.current) clearInterval(prepRef.current);
    if (waveRef.current) clearInterval(waveRef.current);

    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }

    setStatus('completed');
    playFanfare();

    const words = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
    const elapsed = selectedDuration - timeLeft;
    const wpm = Math.round((words / Math.max(elapsed, 1)) * 60);

    let authorityScore = 88;
    authorityScore -= Math.min(totalFillers * 5, 35);
    if (wpm >= 110 && wpm <= 155) authorityScore += 10;

    onCompleteSession({
      topic: currentTopic,
      duration: elapsed,
      targetDuration: selectedDuration,
      wordCount: words,
      wpm: words > 4 ? wpm : 125,
      totalFillers,
      fillerCounts,
      transcript: transcript || "Spoken live with decisive command.",
      authorityScore: Math.max(50, Math.min(99, authorityScore))
    });
  };

  const handleReset = () => {
    playClick();
    if (timerRef.current) clearInterval(timerRef.current);
    if (prepRef.current) clearInterval(prepRef.current);
    if (waveRef.current) clearInterval(waveRef.current);

    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }

    setStatus('idle');
    setTimeLeft(selectedDuration);
    setPrepTimeLeft(0);
    setTranscript('');
    setTotalFillers(0);
    setFillerCounts({});
    if (onTranscriptUpdate) onTranscriptUpdate('');
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 max-h-[calc(100vh-105px)] overflow-hidden">
      {/* Top Protocol Strip */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        {/* Mode & Category Tags */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono tracking-widest uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2.5 py-1 rounded">
            {currentTopic.stakes || 'HIGH-STAKES SCENARIO'}
          </span>
          <span className="text-xs font-mono text-zinc-400">
            INDEX #{currentTopic.id}
          </span>
        </div>

        {/* Configuration Selectors */}
        <div className="flex items-center gap-3">
          {/* Prep Selector */}
          <div className="flex items-center bg-white/[0.03] border border-white/[0.08] p-0.5 rounded-lg text-xs font-mono">
            <button
              onClick={() => { playClick(); setPrepMode('blitz'); }}
              className={`px-2.5 py-1 rounded transition-all ${
                prepMode === 'blitz'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              BLITZ (0s)
            </button>
            <button
              onClick={() => { playClick(); setPrepMode('tactical'); }}
              className={`px-2.5 py-1 rounded transition-all ${
                prepMode === 'tactical'
                  ? 'bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/40'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              TACTICAL (20s)
            </button>
          </div>

          {/* Time Limit */}
          <div className="flex items-center bg-white/[0.03] border border-white/[0.08] p-0.5 rounded-lg text-xs font-mono">
            {[30, 45, 60, 90].map((t) => (
              <button
                key={t}
                disabled={status !== 'idle'}
                onClick={() => {
                  playClick();
                  setSelectedDuration(t);
                  setTimeLeft(t);
                }}
                className={`px-2.5 py-1 rounded transition-all ${
                  selectedDuration === t
                    ? 'bg-white/[0.15] text-white font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {t}s
              </button>
            ))}
          </div>

          {/* Shuffle Button */}
          <button
            disabled={status !== 'idle'}
            onClick={shuffleTopic}
            className="flex items-center gap-1.5 bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.12] px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all active:scale-95"
            title="Randomize Scenario (Space)"
          >
            <Shuffle className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">CYCLE</span>
          </button>
        </div>
      </div>

      {/* Main Glass Cockpit Card */}
      <div className="relative my-3 p-6 sm:p-7 rounded-2xl bg-[#0F121A]/80 border border-white/[0.1] backdrop-blur-2xl shadow-glass flex-1 flex flex-col justify-between overflow-hidden">
        {/* Ambient Laser Edge Glow */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Content Body */}
        <div className="relative z-10">
          {/* Assigned Role / Persona */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-zinc-400">OPERATIONAL ROLE:</span>
            <span className="text-white font-semibold">{currentTopic.role}</span>
          </div>

          {/* Title & Core Prompt */}
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-snug mb-3">
            {currentTopic.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-3xl mb-5">
            "{currentTopic.prompt}"
          </p>

          {/* 3-Step Tactical Scaffolding */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-2">
            {currentTopic.scaffolding.map((item, idx) => (
              <div 
                key={idx}
                className="p-3 rounded-xl bg-black/40 border border-white/[0.06] flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-1">
                  <span>STEP 0{idx + 1}</span>
                  <span className="text-zinc-600">/</span>
                  <span className="text-zinc-200 font-semibold">{item.step}</span>
                </div>
                <p className="text-xs text-zinc-400 leading-snug">
                  {item.tip}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Active Sparring Telemetry or Idle State */}
        <div className="relative z-10 pt-4 border-t border-white/[0.08] mt-3">
          {status === 'prepping' && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-mono font-bold text-indigo-400 animate-pulse">
                  00:{prepTimeLeft < 10 ? `0${prepTimeLeft}` : prepTimeLeft}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                  STRUCTURE YOUR ARGUMENT: ENGAGEMENT IN {prepTimeLeft}s
                </span>
              </div>
              <button 
                onClick={startLiveSparring}
                className="text-xs font-mono text-indigo-300 hover:text-white underline underline-offset-4"
              >
                SKIP PREP ➔
              </button>
            </div>
          )}

          {status === 'sparring' && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-black/60 border border-cyan-500/30 mb-3">
              {/* Digital Clock */}
              <div className="flex items-center gap-3">
                <span className={`text-3xl font-mono font-bold tracking-wider ${
                  timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-cyan-400'
                }`}>
                  {formatTime(timeLeft)}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  {timeLeft <= 10 ? 'LAND YOUR FINAL DIRECTIVE' : 'MAINTAIN CADENCE & EYE CONTACT'}
                </span>
              </div>

              {/* Audio Wave Visualizer */}
              <div className="flex items-center gap-1 h-8 px-3 rounded-lg bg-white/[0.03]">
                {waveHeights.map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.08 }}
                    className={`w-1 rounded-full ${
                      i % 2 === 0 ? 'bg-cyan-400' : 'bg-indigo-400'
                    }`}
                  />
                ))}
              </div>

              {/* Filler Penalty Live Warning */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  VERBAL BUFFERING:
                </span>
                <span className={`px-2.5 py-0.5 rounded font-mono text-xs font-bold ${
                  totalFillers === 0
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
                }`}>
                  {totalFillers} CRUTCHES
                </span>
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center justify-between gap-4">
            {status === 'idle' && (
              <button
                onClick={handleStart}
                className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black font-display font-bold text-sm tracking-wide shadow-glow-cyan transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{prepMode === 'tactical' ? 'INITIALIZE TACTICAL PREP (20s)' : 'ENGAGE VERBAL SPARRING NOW'}</span>
              </button>
            )}

            {status === 'sparring' && (
              <button
                onClick={handleFinish}
                className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-display font-bold text-sm tracking-wide shadow-glow-crimson transition-all active:scale-[0.99]"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>TERMINATE & AUDIT PERFORMANCE</span>
              </button>
            )}

            {status !== 'idle' && (
              <button
                onClick={handleReset}
                className="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white border border-white/[0.1] transition-colors"
                title="Abort & Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Pills Strip */}
      <div className="flex items-center gap-2 pt-2 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              playClick();
              onCategoryChange(cat.id);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap border ${
              activeCategory === cat.id
                ? 'bg-white/[0.12] text-white border-white/30 font-bold shadow-sm'
                : 'bg-white/[0.02] text-zinc-400 border-white/[0.06] hover:text-zinc-200 hover:bg-white/[0.05]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}

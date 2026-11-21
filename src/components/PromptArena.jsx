import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Shuffle, 
  Mic, 
  MicOff, 
  Play, 
  Square, 
  RotateCcw, 
  Clock, 
  Flame, 
  Award, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Sliders,
  Volume2
} from 'lucide-react';
import { TOPICS, CATEGORIES, FILLER_WORDS } from '../data/topics';
import { playPop, playClick, playTick, playDing, playFanfare } from '../utils/soundEffects';

export default function PromptArena({ 
  selectedCategory, 
  onCategoryChange, 
  onSessionComplete,
  forcedCategory,
  onClearForcedCategory
}) {
  // Topic selection state
  const [currentTopic, setCurrentTopic] = useState(() => TOPICS[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  
  // Mode: 'off_cuff' (0s prep) | 'deep_thinker' (30s prep) | 'larp' (persona focus)
  const [mode, setMode] = useState('off_cuff');
  
  // Timer Settings
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [prepTimeLeft, setPrepTimeLeft] = useState(0);
  
  // Session status: 'idle' | 'prepping' | 'speaking' | 'completed'
  const [status, setStatus] = useState('idle');
  
  // Speech & Transcript
  const [transcript, setTranscript] = useState('');
  const [fillerCounts, setFillerCounts] = useState({});
  const [totalFillers, setTotalFillers] = useState(0);
  const [isMicActive, setIsMicActive] = useState(false);
  const [micSupported, setMicSupported] = useState(true);

  // Audio wave animation simulation
  const [waveHeights, setWaveHeights] = useState([20, 35, 60, 45, 80, 50, 30, 65, 40, 25]);

  const recognitionRef = useRef(null);
  const timerIntervalRef = useRef(null);
  const prepIntervalRef = useRef(null);
  const waveIntervalRef = useRef(null);

  // If a forced category comes from characters or hero cards
  useEffect(() => {
    if (forcedCategory) {
      const filtered = TOPICS.filter(t => t.category === forcedCategory);
      if (filtered.length > 0) {
        const randomTopic = filtered[Math.floor(Math.random() * filtered.length)];
        setCurrentTopic(randomTopic);
        setTimeLeft(randomTopic.recommendedTime || 60);
        setSelectedDuration(randomTopic.recommendedTime || 60);
      }
      if (onClearForcedCategory) onClearForcedCategory();
    }
  }, [forcedCategory]);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          let currentTranscript = '';
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript + ' ';
          }
          analyzeTranscript(currentTranscript);
        };

        recognition.onerror = (e) => {
          console.warn('Speech recognition warning:', e.error);
        };

        recognitionRef.current = recognition;
      } catch (err) {
        setMicSupported(false);
      }
    } else {
      setMicSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch(e){}
      }
    };
  }, []);

  // Analyze text for filler words
  const analyzeTranscript = (text) => {
    setTranscript(text);
    const lower = text.toLowerCase();
    const counts = {};
    let total = 0;

    FILLER_WORDS.forEach(word => {
      // Regex word boundary matching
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

  // Spin a new prompt with card shuffle animation
  const spinNewPrompt = () => {
    playClick();
    setIsSpinning(true);
    setStatus('idle');
    setTranscript('');
    setFillerCounts({});
    setTotalFillers(0);

    const pool = selectedCategory === 'all' 
      ? TOPICS 
      : TOPICS.filter(t => t.category === selectedCategory);
    
    // Shuffle cycling effect
    let count = 0;
    const interval = setInterval(() => {
      const tempTopic = pool[Math.floor(Math.random() * pool.length)];
      setCurrentTopic(tempTopic);
      count++;
      if (count > 7) {
        clearInterval(interval);
        const finalTopic = pool[Math.floor(Math.random() * pool.length)];
        setCurrentTopic(finalTopic);
        setIsSpinning(false);
        setTimeLeft(finalTopic.recommendedTime || selectedDuration);
        setSelectedDuration(finalTopic.recommendedTime || selectedDuration);
        playPop();
      }
    }, 60);
  };

  // Start Session (with or without prep)
  const handleStart = () => {
    playDing();
    setTranscript('');
    setFillerCounts({});
    setTotalFillers(0);

    if (mode === 'deep_thinker') {
      setStatus('prepping');
      setPrepTimeLeft(20); // 20s prep time
      
      prepIntervalRef.current = setInterval(() => {
        setPrepTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(prepIntervalRef.current);
            startSpeakingPhase();
            return 0;
          }
          if (prev <= 4) playTick();
          return prev - 1;
        });
      }, 1000);
    } else {
      startSpeakingPhase();
    }
  };

  // Start Speaking Phase
  const startSpeakingPhase = () => {
    playDing();
    setStatus('speaking');
    setTimeLeft(selectedDuration);

    // Start mic if available
    if (recognitionRef.current && micSupported) {
      try {
        recognitionRef.current.start();
        setIsMicActive(true);
      } catch (e) {
        console.warn('Recognition start skipped');
      }
    }

    // Start wave visualizer simulation
    waveIntervalRef.current = setInterval(() => {
      setWaveHeights(prev => prev.map(() => Math.floor(Math.random() * 70) + 15));
    }, 120);

    // Speaking timer countdown
    timerIntervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current);
          handleFinishSession(true);
          return 0;
        }
        if (prev <= 5) playTick();
        return prev - 1;
      });
    }, 1000);
  };

  // Finish session & calculate stats
  const handleFinishSession = (completedByTime = false) => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (prepIntervalRef.current) clearInterval(prepIntervalRef.current);
    if (waveIntervalRef.current) clearInterval(waveIntervalRef.current);

    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch(e){}
    }
    setIsMicActive(false);
    setStatus('completed');
    playFanfare();

    // Calculate words and WPM
    const words = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
    const timeSpent = selectedDuration - timeLeft;
    const minutes = Math.max(timeSpent / 60, 0.2);
    const wpm = Math.round(words / minutes);

    const sessionData = {
      topic: currentTopic,
      duration: timeSpent,
      targetDuration: selectedDuration,
      wordCount: words,
      wpm: words > 5 ? wpm : 110,
      totalFillers,
      fillerCounts,
      transcript: transcript || "Delivered unrecorded audio live like a champion!",
      mode
    };

    if (onSessionComplete) {
      onSessionComplete(sessionData);
    }
  };

  // Reset current session
  const handleReset = () => {
    playClick();
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (prepIntervalRef.current) clearInterval(prepIntervalRef.current);
    if (waveIntervalRef.current) clearInterval(waveIntervalRef.current);

    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch(e){}
    }
    setIsMicActive(false);
    setStatus('idle');
    setTimeLeft(selectedDuration);
    setPrepTimeLeft(0);
    setTranscript('');
    setFillerCounts({});
    setTotalFillers(0);
  };

  // Format seconds to MM:SS
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  // Percentage for progress ring
  const progressPercent = ((selectedDuration - timeLeft) / selectedDuration) * 100;

  return (
    <section id="arena" className="relative max-w-4xl mx-auto px-4 py-8">
      {/* Neo-brutalist Groovy Arena Container */}
      <div className="bg-white dark:bg-larp-darkCard border-3 border-larp-ink dark:border-white rounded-3xl p-6 sm:p-8 shadow-neo-xl relative overflow-hidden transition-all">
        {/* Background decorative corner doodle */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-larp-yellow/30 rounded-full blur-2xl pointer-events-none" />

        {/* Top Controls: Mode & Category Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b-2 border-larp-ink/10 dark:border-white/10">
          {/* Mode Pills */}
          <div className="flex items-center gap-1.5 bg-larp-sand/70 dark:bg-white/5 p-1 rounded-2xl border-2 border-larp-ink/20">
            <button
              onClick={() => { playClick(); setMode('off_cuff'); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'off_cuff'
                  ? 'bg-larp-yellow text-larp-ink border-2 border-larp-ink shadow-neo-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-larp-ink'
              }`}
            >
              ⚡ Off The Cuff (0s Prep)
            </button>
            <button
              onClick={() => { playClick(); setMode('deep_thinker'); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'deep_thinker'
                  ? 'bg-larp-blue text-white border-2 border-larp-ink shadow-neo-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-larp-ink'
              }`}
            >
              🧠 Deep Thinker (Prep)
            </button>
            <button
              onClick={() => { playClick(); setMode('larp'); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                mode === 'larp'
                  ? 'bg-larp-purple text-white border-2 border-larp-ink shadow-neo-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-larp-ink'
              }`}
            >
              🎭 LARP Persona
            </button>
          </div>

          {/* Duration Selector */}
          <div className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <Clock className="w-3.5 h-3.5 text-larp-coral" />
            <span>Time:</span>
            {[30, 60, 90].map((dur) => (
              <button
                key={dur}
                disabled={status === 'speaking' || status === 'prepping'}
                onClick={() => {
                  playClick();
                  setSelectedDuration(dur);
                  setTimeLeft(dur);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border border-larp-ink transition-all ${
                  selectedDuration === dur
                    ? 'bg-larp-ink text-white dark:bg-white dark:text-larp-ink'
                    : 'bg-white dark:bg-larp-darkCard text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {dur}s
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Horizontal Scroll */}
        <div className="flex items-center gap-2 py-4 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                playClick();
                onCategoryChange(cat.id);
                // spin matching category immediately
                const matching = cat.id === 'all' ? TOPICS : TOPICS.filter(t => t.category === cat.id);
                if (matching.length > 0) {
                  setCurrentTopic(matching[Math.floor(Math.random() * matching.length)]);
                }
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-transform active:scale-95 border-2 border-larp-ink ${
                selectedCategory === cat.id
                  ? `${cat.color} shadow-neo-sm`
                  : 'bg-white dark:bg-larp-darkCard text-slate-700 dark:text-slate-300 hover:bg-larp-sand/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* MAIN PROMPT CARD */}
        <div className="relative my-4">
          <motion.div
            layout
            key={currentTopic.id}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`p-6 sm:p-8 rounded-3xl border-3 border-larp-ink dark:border-white shadow-neo-lg transition-all ${
              currentTopic.category === 'personal_fears'
                ? 'bg-rose-50/70 dark:bg-rose-950/20'
                : currentTopic.category === 'larp_roles'
                ? 'bg-purple-50/70 dark:bg-purple-950/20'
                : currentTopic.category === 'critical_thinking'
                ? 'bg-blue-50/70 dark:bg-blue-950/20'
                : currentTopic.category === 'genz_trending'
                ? 'bg-amber-50/70 dark:bg-amber-950/20'
                : 'bg-emerald-50/70 dark:bg-emerald-950/20'
            }`}
          >
            {/* Topic Badges Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-larp-yellow text-larp-ink text-xs font-bold rounded-full border-2 border-larp-ink uppercase tracking-wider">
                  {currentTopic.difficulty}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Topic #{currentTopic.id}
                </span>
              </div>

              {/* Spin New Prompt Button */}
              <button
                disabled={status === 'speaking' || status === 'prepping' || isSpinning}
                onClick={spinNewPrompt}
                className="flex items-center gap-1.5 bg-white dark:bg-larp-darkCard hover:bg-larp-yellow dark:hover:bg-amber-400 text-larp-ink dark:text-white dark:hover:text-larp-ink font-bold text-xs px-3.5 py-1.5 rounded-full border-2 border-larp-ink shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                <Shuffle className={`w-3.5 h-3.5 ${isSpinning ? 'animate-spin' : ''}`} />
                <span>Shuffle Prompt (Space)</span>
              </button>
            </div>

            {/* Title & Prompt Text */}
            <h3 className="font-display font-bold text-xl sm:text-2xl text-larp-ink dark:text-white mb-3">
              {currentTopic.title}
            </h3>
            <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-6">
              "{currentTopic.prompt}"
            </p>

            {/* Persona / LARP Badge if active */}
            {(mode === 'larp' || currentTopic.roleplayPersona) && (
              <div className="mb-5 p-3.5 bg-white dark:bg-larp-darkCard rounded-2xl border-2 border-larp-purple shadow-neo-sm flex items-start gap-3">
                <div className="text-xl">🎭</div>
                <div>
                  <div className="text-xs font-bold text-larp-purple uppercase tracking-wider">
                    Assigned LARP Persona
                  </div>
                  <div className="text-sm font-semibold text-larp-ink dark:text-white">
                    {currentTopic.roleplayPersona || 'Unhinged Impromptu Specialist'}
                  </div>
                </div>
              </div>
            )}

            {/* Scaffolding Points (Shown during prep or deep thinker mode) */}
            {(mode === 'deep_thinker' || status === 'prepping') && (
              <div className="p-4 bg-white dark:bg-larp-darkCard rounded-2xl border-2 border-larp-ink mb-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-larp-blue uppercase tracking-wider mb-2">
                  <Lightbulb className="w-4 h-4 text-larp-yellow fill-larp-yellow" />
                  3-Point Structure Guide:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  {currentTopic.bulletPoints.map((pt, idx) => (
                    <div key={idx} className="bg-larp-sand/50 dark:bg-white/5 p-2.5 rounded-xl border border-larp-ink/10">
                      <span className="font-bold text-larp-ink dark:text-white block mb-0.5">
                        {idx === 0 ? '1. The Hook' : idx === 1 ? '2. The Core Take' : '3. The Landing'}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LIVE SPEAKING / PREPPING AREA */}
            <div className="mt-6 pt-6 border-t-2 border-larp-ink/10 dark:border-white/10">
              {/* Prep Countdown State */}
              {status === 'prepping' && (
                <div className="text-center py-6">
                  <div className="inline-block p-4 rounded-full bg-larp-blue text-white font-display text-4xl font-bold border-3 border-larp-ink shadow-neo animate-bounce-subtle mb-3">
                    {prepTimeLeft}s
                  </div>
                  <h4 className="text-lg font-bold font-display text-larp-ink dark:text-white">
                    Structure your thoughts!
                  </h4>
                  <p className="text-xs text-slate-500">Speaking begins automatically in {prepTimeLeft}s...</p>
                </div>
              )}

              {/* Active Speaking State */}
              {status === 'speaking' && (
                <div className="space-y-4">
                  {/* Timer & Filler Counters Row */}
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-larp-darkCard p-4 rounded-2xl border-2 border-larp-ink shadow-neo-sm">
                    {/* Big Countdown Timer */}
                    <div className="flex items-center gap-3">
                      <div className={`text-3xl sm:text-4xl font-display font-bold px-3 py-1 rounded-xl border-2 border-larp-ink ${
                        timeLeft <= 10 ? 'bg-red-400 text-white animate-pulse' : 'bg-larp-yellow text-larp-ink'
                      }`}>
                        {formatTime(timeLeft)}
                      </div>
                      <div className="text-xs font-semibold text-slate-500">
                        {timeLeft <= 10 ? '🔥 Final wrap-up!' : 'Speak smoothly & clearly'}
                      </div>
                    </div>

                    {/* Live Filler Word Count Pill */}
                    <div className="flex items-center gap-2">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Fillers Detected:
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-bold border-2 border-larp-ink shadow-neo-sm transition-all ${
                        totalFillers === 0
                          ? 'bg-emerald-400 text-larp-ink'
                          : totalFillers < 4
                          ? 'bg-amber-300 text-larp-ink'
                          : 'bg-rose-400 text-white animate-bounce-subtle'
                      }`}>
                        {totalFillers} fillers
                      </div>
                    </div>
                  </div>

                  {/* Audio Waveform Visualizer */}
                  <div className="h-14 bg-larp-ink dark:bg-black rounded-2xl flex items-center justify-center gap-1.5 px-4 overflow-hidden border-2 border-larp-ink">
                    {waveHeights.map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.1 }}
                        className={`w-2 rounded-full ${
                          i % 3 === 0 ? 'bg-larp-yellow' : i % 3 === 1 ? 'bg-larp-pink' : 'bg-larp-blue'
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-white ml-3 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                      Live Mic Active
                    </span>
                  </div>

                  {/* Live Speech-to-Text Transcript Display */}
                  <div className="p-4 bg-larp-sand/40 dark:bg-white/5 rounded-2xl border border-larp-ink/10 text-sm min-h-[70px] max-h-36 overflow-y-auto">
                    {transcript ? (
                      <p className="font-medium leading-relaxed text-larp-ink dark:text-white">
                        {transcript.split(' ').map((word, idx) => {
                          const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
                          const isFiller = FILLER_WORDS.includes(cleanWord);
                          return isFiller ? (
                            <span
                              key={idx}
                              className="bg-larp-pink text-white px-1.5 py-0.5 rounded font-bold mx-0.5 inline-block shadow-neo-sm animate-pulse"
                              title="Filler detected!"
                            >
                              {word}{' '}
                            </span>
                          ) : (
                            <span key={idx}>{word} </span>
                          );
                        })}
                      </p>
                    ) : (
                      <p className="text-slate-400 italic text-center py-2">
                        Start speaking... Your words and fillers ("like", "um", "literally") will highlight here in real-time!
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons: Start / Stop / Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
                <div className="flex items-center gap-2">
                  {status === 'idle' && (
                    <button
                      onClick={handleStart}
                      className="flex items-center gap-2 bg-larp-green hover:bg-emerald-400 text-larp-ink font-display font-bold text-base sm:text-lg px-6 py-3 rounded-2xl border-3 border-larp-ink shadow-neo transition-all hover:scale-105 active:translate-x-1 active:translate-y-1"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      <span>{mode === 'deep_thinker' ? 'Start 20s Prep' : 'Start Speaking Now'}</span>
                    </button>
                  )}

                  {status === 'speaking' && (
                    <button
                      onClick={() => handleFinishSession(false)}
                      className="flex items-center gap-2 bg-larp-pink hover:bg-rose-400 text-white font-display font-bold text-base sm:text-lg px-6 py-3 rounded-2xl border-3 border-larp-ink shadow-neo transition-all hover:scale-105 active:translate-x-1 active:translate-y-1"
                    >
                      <Square className="w-5 h-5 fill-current" />
                      <span>Finish & Get Vibe Report</span>
                    </button>
                  )}

                  {status !== 'idle' && (
                    <button
                      onClick={handleReset}
                      className="p-3 bg-white dark:bg-larp-darkCard text-slate-700 dark:text-slate-300 hover:text-larp-ink font-bold rounded-2xl border-2 border-larp-ink shadow-neo-sm active:translate-x-0.5 active:translate-y-0.5"
                      title="Reset Session"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Mic Status Indicator / Toggle */}
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <div className={`p-1.5 rounded-full border border-larp-ink ${micSupported ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {micSupported ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                  </div>
                  <span>{micSupported ? 'Web Speech Enabled' : 'Simulated Audio Mode'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

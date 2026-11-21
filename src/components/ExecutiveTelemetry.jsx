import React from 'react';
import { Activity, ShieldCheck, AlertOctagon, Terminal, Flame, Zap } from 'lucide-react';
import { FILLER_WORDS } from '../data/topics';

export default function ExecutiveTelemetry({
  transcript = '',
  stats = { words: 0, wpm: 120, fillers: 0, score: 92 },
  completedRounds = 4
}) {
  return (
    <aside className="hidden xl:flex w-80 flex-col justify-between border-l border-white/[0.08] bg-[#0A0C12]/90 backdrop-blur-2xl p-5 select-none overflow-hidden max-h-[calc(100vh-64px)]">
      {/* Telemetry Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-300">
              LIVE TELEMETRY
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
            SYNCED
          </span>
        </div>

        {/* 2 Big Numerical Telemetry Gauges */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {/* Authority Score */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-1">
              AUTHORITY SCORE
            </span>
            <div className="text-3xl font-mono font-bold text-cyan-400">
              {stats.score}
            </div>
            <span className="text-[10px] font-mono text-zinc-500">MAX 100</span>
          </div>

          {/* Cadence WPM */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block mb-1">
              CADENCE WPM
            </span>
            <div className={`text-3xl font-mono font-bold ${
              stats.wpm > 160 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {stats.wpm}
            </div>
            <span className="text-[10px] font-mono text-zinc-500">TARGET 120-145</span>
          </div>
        </div>

        {/* Filler Word Counter Pill */}
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertOctagon className={`w-4 h-4 ${stats.fillers > 0 ? 'text-red-400' : 'text-zinc-500'}`} />
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-300">
                CRUTCH COUNTER
              </div>
              <div className="text-[10px] font-mono text-zinc-500">
                "like", "um", "literally", "actually"
              </div>
            </div>
          </div>
          <div className={`text-lg font-mono font-bold px-2.5 py-0.5 rounded ${
            stats.fillers === 0
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/20 text-red-400 border border-red-500/40'
          }`}>
            {stats.fillers}
          </div>
        </div>

        {/* Live Audio Transcript Terminal */}
        <div className="rounded-xl bg-black/60 border border-white/[0.08] p-3 flex flex-col mb-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 uppercase tracking-widest pb-2 mb-2 border-b border-white/[0.06]">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-cyan-400" />
              LIVE SPEECH TERMINAL
            </span>
            <span>{stats.words} WORDS</span>
          </div>

          <div className="h-32 overflow-y-auto text-xs font-mono leading-relaxed text-zinc-300">
            {transcript ? (
              <p>
                {transcript.split(' ').map((word, idx) => {
                  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
                  const isFiller = FILLER_WORDS.includes(clean);
                  return isFiller ? (
                    <span 
                      key={idx} 
                      className="bg-red-500/20 text-red-400 border border-red-500/40 px-1 py-0.2 rounded font-bold mx-0.5"
                    >
                      {word}{' '}
                    </span>
                  ) : (
                    <span key={idx}>{word} </span>
                  );
                })}
              </p>
            ) : (
              <span className="text-zinc-600 italic">
                Awaiting voice feed... Speak clearly into the microphone. Verbal crutches will highlight red in real-time.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Executive Commandments */}
      <div className="p-3.5 rounded-xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.06]">
        <div className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold mb-2 flex items-center gap-1.5">
          <Zap className="w-3 h-3" />
          EXECUTIVE STANDARD
        </div>
        <ul className="text-[11px] font-mono text-zinc-400 space-y-1.5 leading-tight">
          <li className="flex items-start gap-1.5">
            <span className="text-cyan-400">01.</span>
            <span>Eliminate apologetic prefixes ("I could be wrong, but...")</span>
          </li>
          <li className="flex items-start gap-1.5">
            <span className="text-cyan-400">02.</span>
            <span>Embrace the 2-second pause before countering.</span>
          </li>
          <li className="flex items-start gap-1.5">
            <span className="text-cyan-400">03.</span>
            <span>State conclusion first; provide details only if requested.</span>
          </li>
        </ul>
      </div>
    </aside>
  );
}

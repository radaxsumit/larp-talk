import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import StarControl from './components/StarControl';
import HelpDialog from './components/HelpDialog';
import { ARC, INSTAGRAM_URL, MINUTES, MODES } from './constants';
import { NICHES, TOPICS } from './data/topics';
import { useRound } from './hooks/useRound';
import { getMuted, playClick, playLandingChime, playMechanicalTick, setMuted } from './utils/soundEffects';
import { createWave } from './wave/createWave';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function phaseText({ stage, paused, spoken, total }) {
  if (stage === 'done') return spoken >= total ? 'Full time. Well spoken.' : 'Spoken out loud. Nice rep.';
  if (paused) return 'Paused';
  return stage === 'think' ? 'Plan your three parts' : 'Speak now';
}

export default function App() {
  const [topic, setTopic] = useState(() => pick(TOPICS));
  const [mode, setMode] = useState('off_cuff');
  const [niche, setNiche] = useState('all');
  const [minutes, setMinutes] = useState(1);
  const [muted, setMutedState] = useState(getMuted);
  const [drawing, setDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [ledReady, setLedReady] = useState(false);
  const { round, start: startRound, advance, togglePause, reset } = useRound();

  const canvasRef = useRef(null);
  const waveRef = useRef(null);
  const wordRef = useRef(null);
  const copyRef = useRef(null);
  const sideRef = useRef(null);
  const pauseRef = useRef(null);
  const drawFrame = useRef(0);
  const drawTimeout = useRef(0);

  /* ---- wave ---- */
  useEffect(() => {
    const wave = createWave(canvasRef.current);
    waveRef.current = wave;
    setLedReady(wave.supported);
    wave.layout({ word: wordRef.current, copy: copyRef.current, side: sideRef.current });
    return () => {
      wave.destroy();
      cancelAnimationFrame(drawFrame.current);
      clearTimeout(drawTimeout.current);
    };
  }, []);

  const live = Boolean(round);
  const fill = round?.stage === 'speak' ? round.left / round.total : 1;
  useLayoutEffect(() => { waveRef.current?.set({ drawing, live, fill }); }, [drawing, live, fill]);
  useLayoutEffect(() => { waveRef.current?.layout(); }, [topic, mode, live, round?.stage]);

  /* ---- drawing a topic ---- */
  const draw = useCallback((power = 0.5, from = niche) => {
    if (drawing || live) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pool = TOPICS.filter((t) => (from === 'all' || t.niche === from) && t !== topic);
    const goal = pick(pool);
    const duration = still ? 250 : 1500 + power * 1500;
    const steps = still ? 1 : Math.floor(16 + power * 14);
    const startedAt = performance.now();
    let shown = -1;
    window.scrollTo(0, 0);
    setDrawing(true);
    setHasDrawn(true);

    const step = (now) => {
      const progress = Math.min(Math.max(now - startedAt, 0) / duration, 1);
      if (progress === 1) {
        setTopic(goal);
        playLandingChime();
        // Hold the final word on the LEDs for a beat before the sharp type takes over
        drawTimeout.current = setTimeout(() => {
          setDrawing(false);
          const box = wordRef.current.getBoundingClientRect();
          waveRef.current?.ripple(box.left + box.width * 0.35, box.top + box.height / 2);
        }, still ? 0 : 380);
        return;
      }
      const index = Math.floor((1 - (1 - progress) ** 3) * steps);
      if (index !== shown) {
        shown = index;
        setTopic(pick(pool));
        playMechanicalTick(progress);
      }
      drawFrame.current = requestAnimationFrame(step);
    };
    drawFrame.current = requestAnimationFrame(step);
  }, [drawing, live, niche, topic]);

  const drawNext = useRef(false);
  useEffect(() => {
    if (!live && drawNext.current) {
      drawNext.current = false;
      draw();
    }
  }, [live, draw]);

  /* ---- speaking ---- */
  const start = () => {
    if (drawing || live) return;
    playClick();
    startRound(minutes * 60, mode === 'deep_thinker');
  };
  // Focus lands on Pause, so a stray Space pauses rather than ends the round
  useEffect(() => {
    if (!live) return;
    window.scrollTo(0, 0);
    pauseRef.current?.focus({ preventScroll: true });
  }, [live]);

  const toggleMute = () => {
    setMuted(!muted);
    setMutedState(!muted);
    playClick();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (helpOpen || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('select')) return;
      const key = e.key.toLowerCase();
      if (e.code === 'Space' && !e.target.closest?.('button, a')) {
        e.preventDefault();
        draw();
      } else if (key === 't') start();
      else if (key === 'm') toggleMute();
      else if (key === '?') setHelpOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activePart = round?.stage === 'speak' ? Math.min(2, Math.floor((1 - fill) * 3)) : -1;
  const starLabel = drawing ? 'Drawing…' : hasDrawn ? 'Flick to draw another' : 'Flick to draw a topic';

  return (
    <>
      <canvas ref={canvasRef} className="wave" aria-hidden="true" />
      <div className={`app${drawing ? ' is-drawing' : ''}${ledReady ? ' has-led' : ''}`}>
        <header>
          <div className="brand">
            LarpTalk
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">by @sumit_prajapati_3</a>
          </div>
          <nav>
            <button onClick={() => setHelpOpen(true)}>How it works</button>
            <a className="wide-only" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Suggest</a>
            <button onClick={toggleMute}>{muted ? 'Sound off' : 'Sound on'}</button>
          </nav>
        </header>

        <main>
          <h1 ref={wordRef} aria-live={drawing ? 'off' : 'polite'} aria-label={topic.word} title={topic.tooltip}>
            {topic.word.split(' ').map((word, i) => <span key={i}>{word}</span>)}
          </h1>

          <div className="copy" ref={copyRef}>
            <p className="prompt">{topic.prompt}</p>
            <p className="note">{MODES.find((m) => m.id === mode).note}</p>
            {mode === 'deep_thinker' && (
              <ul className="arc">
                {ARC.map(({ key, label }, i) => (
                  <li key={key} className={i === activePart ? 'on' : undefined}>
                    <b>{label}</b>
                    <span>{topic.arc[key]}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="side" ref={sideRef}>
            {round ? (
              <div className="clock" role="timer">
                <strong>{formatTime(round.stage === 'done' ? round.spoken : round.left)}</strong>
                <span>{phaseText(round)}</span>
              </div>
            ) : (
              <StarControl drawing={drawing} label={starLabel} onDraw={draw} />
            )}
          </div>
        </main>

        {round ? (
          <footer>
            <button className="quiet" onClick={reset}>Back to topics</button>
            <div className="set">
              {round.stage === 'done' ? (
                <button className="go" onClick={() => { drawNext.current = true; reset(); }}>Draw next topic</button>
              ) : (
                <>
                  <button className="quiet" ref={pauseRef} onClick={togglePause}>{round.paused ? 'Resume' : 'Pause'}</button>
                  <button className="go" onClick={advance}>{round.stage === 'think' ? 'Start now' : 'Finish'}</button>
                </>
              )}
            </div>
          </footer>
        ) : (
          <footer>
            <div className="set" role="group" aria-label="Mode">
              {MODES.map((m) => (
                <button key={m.id} aria-pressed={m.id === mode} onClick={() => { playClick(); setMode(m.id); }}>{m.label}</button>
              ))}
            </div>
            <select
              aria-label="Topic category"
              value={niche}
              disabled={drawing}
              onChange={(e) => { setNiche(e.target.value); draw(0.3, e.target.value); }}
            >
              {NICHES.map((n) => <option key={n.id} value={n.id}>{n.label}</option>)}
            </select>
            <div className="set" role="group" aria-label="Speaking time">
              {MINUTES.map((n) => (
                <button key={n} aria-pressed={n === minutes} onClick={() => { playClick(); setMinutes(n); }}>{n} min</button>
              ))}
            </div>
            <button className="go" disabled={drawing} onClick={start}>Start speaking</button>
          </footer>
        )}
      </div>
      <HelpDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  );
}

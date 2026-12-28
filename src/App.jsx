import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import StarControl from './components/StarControl';
import HelpDialog from './components/HelpDialog';
import NichePicker from './components/NichePicker';
import Tabs from './components/Tabs';
import { ARC, INSTAGRAM_URL, MINUTES, MODES } from './constants';
import { NICHES, TOPICS } from './data/topics';
import { useRound } from './hooks/useRound';
import { getMuted, haptic, playClick, playLandingChime, playMechanicalTick, setMuted } from './utils/soundEffects';
import { createWave } from './wave/createWave';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const MODE_TABS = MODES.map(({ id, label }) => ({ id, label }));
const MINUTE_TABS = MINUTES.map((n) => ({ id: n, label: `${n} min` }));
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
  const [picking, setPicking] = useState(false);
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
        haptic([12, 50, 22]);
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
        haptic(5);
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
    haptic(18);
    waveRef.current?.ripple(window.innerWidth / 2, window.innerHeight - 60);
    startRound(minutes * 60, mode === 'deep_thinker');
  };
  // Focus lands on Pause, so a stray Space pauses rather than ends the round
  useEffect(() => {
    if (!live) return;
    window.scrollTo(0, 0);
    pauseRef.current?.focus({ preventScroll: true });
  }, [live]);

  /** Every choice in the control bar sends a ripple up through the wave */
  const choose = (set) => (id, el) => {
    const box = el.getBoundingClientRect();
    playClick();
    haptic(8);
    set(id);
    waveRef.current?.ripple(box.left + box.width / 2, box.top - 20);
  };

  const pickNiche = (id, box) => {
    setNiche(id);
    waveRef.current?.ripple(box.left + box.width / 3, box.top + box.height / 2);
    // Let the chosen category stand alone for a beat, then draw from it
    drawTimeout.current = setTimeout(() => {
      setPicking(false);
      draw(0.3, id);
    }, 240);
  };

  const toggleMute = () => {
    setMuted(!muted);
    setMutedState(!muted);
    playClick();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (helpOpen || picking || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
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
      <div className={`app${drawing ? ' is-drawing' : ''}${ledReady ? ' has-led' : ''}${picking ? ' is-picking' : ''}`}>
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
            <Tabs label="Mode" options={MODE_TABS} value={mode} onChange={choose(setMode)} />
            <button
              className="niche-button"
              aria-haspopup="dialog"
              aria-expanded={picking}
              disabled={drawing}
              onClick={() => { playClick(); haptic(8); window.scrollTo(0, 0); setPicking(true); }}
            >
              <span key={niche}>{niche === 'all' ? NICHES[0].label : NICHES.find((n) => n.id === niche).label.split(' ')[0]}</span>
              <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 6.5 6 1.5l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <Tabs label="Speaking time" options={MINUTE_TABS} value={minutes} onChange={choose(setMinutes)} />
            <button className="go" disabled={drawing} onClick={start}>Start speaking</button>
          </footer>
        )}
      </div>
      <NichePicker
        open={picking}
        value={niche}
        onPick={pickNiche}
        onClose={() => setPicking(false)}
        onReady={(el) => waveRef.current?.focus(el)}
      />
      <HelpDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  );
}

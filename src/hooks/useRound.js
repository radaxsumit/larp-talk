import { useCallback, useEffect, useState } from 'react';
import { playFanfare, playLandingChime, playMechanicalTick } from '../utils/soundEffects';

const THINK_SECONDS = 30;
const stageOf = (stage, total) => ({ stage, total, left: total, paused: false });

/**
 * One speaking round: (think ->) speak -> done. `round` is null between rounds.
 * Time comes from the clock, not from counting ticks, so a background tab stays accurate.
 */
export function useRound() {
  const [round, setRound] = useState(null);
  const stage = round?.stage;
  const left = round?.left;
  const running = Boolean(round) && stage !== 'done' && !round.paused;

  const start = useCallback((seconds, think) => {
    setRound({ ...stageOf(think ? 'think' : 'speak', think ? THINK_SECONDS : seconds), speakSeconds: seconds });
  }, []);

  /** Move on: planning -> speaking -> done */
  const advance = useCallback(() => {
    if (stage === 'think') playLandingChime();
    else if (stage === 'speak') playFanfare();
    setRound((r) => {
      if (r?.stage === 'think') return { ...r, ...stageOf('speak', r.speakSeconds) };
      if (r?.stage === 'speak') return { ...r, stage: 'done', spoken: r.total - r.left };
      return r;
    });
  }, [stage]);

  const togglePause = useCallback(() => setRound((r) => r && { ...r, paused: !r.paused }), []);
  const reset = useCallback(() => setRound(null), []);

  useEffect(() => {
    if (!running) return;
    const endsAt = Date.now() + left * 1000;
    const id = setInterval(() => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRound((r) => (!r || r.left === next ? r : { ...r, left: next }));
    }, 200);
    return () => clearInterval(id);
    // `left` is only the starting point: re-running on each second would drift
  }, [running, stage]);

  useEffect(() => {
    if (!running) return;
    if (left === 0) advance();
    else if (left < 5) playMechanicalTick(0.8);
  }, [left]);

  return { round, start, advance, togglePause, reset };
}

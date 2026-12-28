import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NICHES } from '../data/topics';
import { haptic, playMechanicalTick } from '../utils/soundEffects';

const LEAVE_MS = 260;

/** Categories take over the LED screen. Tap one, or press and slide through them, then let go. */
export default function NichePicker({ open, value, onPick, onClose, onReady }) {
  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const starRef = useRef(null);
  const picked = useRef(false);
  const current = useRef(value); // same as `active`, but readable between renders
  const [active, setActive] = useState(value);
  const [phase, setPhase] = useState('closed'); // closed -> open -> picked | leaving -> closed

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (open) {
      picked.current = false;
      dialog.style.setProperty('--bottom', `${document.querySelector('footer').offsetHeight}px`);
      if (!dialog.open) dialog.showModal();
      listRef.current.querySelector(`[data-id="${value}"]`).focus({ preventScroll: true });
      // Opening moves focus through the first row, so settle on the current choice last
      current.current = value;
      setActive(value);
      setPhase('open');
      onReady(listRef.current);
      return;
    }
    if (!dialog.open) return;
    onReady(null);
    setPhase((p) => (p === 'picked' ? p : 'leaving'));
    const id = setTimeout(() => { dialog.close(); setPhase('closed'); }, LEAVE_MS);
    return () => clearTimeout(id);
  }, [open]);

  // The star glides to whichever row is active
  useLayoutEffect(() => {
    const row = listRef.current.querySelector(`[data-id="${active}"]`);
    if (!row || !open) return;
    starRef.current.style.transform =
      `translate(${row.offsetLeft}px, ${row.offsetTop + row.offsetHeight / 2}px) rotate(${NICHES.findIndex((n) => n.id === active) * 90}deg)`;
  }, [active, open]);

  const highlight = (id) => {
    if (!id || id === current.current || picked.current) return;
    current.current = id;
    setActive(id);
    if (phase !== 'open') return;
    playMechanicalTick(0.5);
    haptic(6);
  };

  const pick = (id) => {
    if (!id || picked.current) return;
    picked.current = true;
    setActive(id);
    if (id === value) return onClose();
    haptic(14);
    setPhase('picked');
    onPick(id, listRef.current.querySelector(`[data-id="${id}"]`).getBoundingClientRect());
  };

  const rowAt = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-id]')?.dataset.id;

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = NICHES.findIndex((n) => n.id === current.current);
    listRef.current.querySelectorAll('[data-id]')[(i + step + NICHES.length) % NICHES.length].focus();
  };

  return (
    <dialog
      ref={dialogRef}
      className={`niches is-${phase}`}
      aria-label="Topic category"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
      onKeyDown={onKeyDown}
    >
      <div
        className="niche-list"
        ref={listRef}
        onPointerDown={(e) => highlight(rowAt(e))}
        onPointerMove={(e) => highlight(rowAt(e))}
        onPointerUp={(e) => pick(rowAt(e))}
      >
        <svg ref={starRef} className="niche-star" viewBox="-12 -12 24 24" aria-hidden="true">
          <path d="M0-12C.4-3 3-.4 12 0 3 .4.4 3 0 12-.4 3-3 .4-12 0-3-.4-.4-3 0-12Z" fill="currentColor" />
        </svg>
        {NICHES.map((n, i) => (
          <button
            key={n.id}
            data-id={n.id}
            className={n.id === active ? 'on' : undefined}
            style={{ '--i': i }}
            aria-pressed={n.id === value}
            onFocus={() => highlight(n.id)}
            onClick={() => pick(n.id)}
          >
            {n.label}
          </button>
        ))}
      </div>
    </dialog>
  );
}

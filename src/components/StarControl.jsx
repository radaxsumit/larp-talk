import React, { useEffect, useRef } from 'react';

const RX = 168;
const RY = 50;
const BEADS = [
  { offset: 0, r: 8, fill: '#4aa8f5' },
  { offset: 1.1, r: 4.5, fill: '#fff' },
  { offset: 3.3, r: 3.5, fill: '#fff' }
];

/** Flick the orbit (or click the star) to draw a topic. A harder flick means a longer draw. */
export default function StarControl({ drawing, label, onDraw }) {
  const buttonRef = useRef(null);
  const beadRefs = useRef([]);
  const orbit = useRef({ angle: 0, spin: 0 });
  const grab = useRef(null);
  const flicked = useRef(false);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id;
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const o = orbit.current;
      o.spin *= Math.exp(-dt * 1.1);
      o.angle += (still ? 0 : 0.35 * dt) + o.spin * dt;
      beadRefs.current.forEach((bead, i) => {
        const a = o.angle + BEADS[i].offset;
        bead?.setAttribute('transform', `translate(${180 + Math.cos(a) * RX} ${130 + Math.sin(a) * RY})`);
        bead?.setAttribute('opacity', 0.6 + 0.4 * Math.sin(a));
      });
      id = requestAnimationFrame(frame);
    };
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (drawing && Math.abs(orbit.current.spin) < 5) orbit.current.spin = 13;
  }, [drawing]);

  // The orbit is an ellipse, so vertical movement counts for more
  const angleOf = (e) => {
    const b = buttonRef.current.getBoundingClientRect();
    return Math.atan2((e.clientY - b.top - b.height * 0.45) * 2.2, e.clientX - b.left - b.width / 2);
  };

  const onPointerDown = (e) => {
    buttonRef.current.setPointerCapture(e.pointerId);
    grab.current = { angle: angleOf(e), travel: 0, speed: 0, time: e.timeStamp };
    flicked.current = false;
  };

  const onPointerMove = (e) => {
    const g = grab.current;
    if (!g || drawing) return;
    let delta = angleOf(e) - g.angle;
    if (delta > Math.PI) delta -= 2 * Math.PI;
    if (delta < -Math.PI) delta += 2 * Math.PI;
    const dt = Math.max(e.timeStamp - g.time, 1) / 1000;
    g.speed = g.speed * 0.6 + (delta / dt) * 0.4;
    g.angle += delta;
    g.time = e.timeStamp;
    g.travel += Math.abs(delta);
    orbit.current.angle += delta;
    orbit.current.spin = 0;
  };

  const onPointerUp = () => {
    const g = grab.current;
    grab.current = null;
    if (!g || drawing || g.travel <= 0.25) return;
    flicked.current = true;
    orbit.current.spin = Math.max(-26, Math.min(26, g.speed * 1.4));
    onDraw(Math.min(Math.abs(g.speed) / 14, 1));
  };

  return (
    <button
      ref={buttonRef}
      className="star"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { grab.current = null; }}
      onClick={() => {
        // The click that ends a flick must not draw twice
        if (!flicked.current) onDraw();
        flicked.current = false;
      }}
    >
      <svg viewBox="0 0 360 260" aria-hidden="true">
        <defs>
          <radialGradient id="star-glow">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <clipPath id="orbit-front"><path d="M0 132H360V260H0Z" /></clipPath>
        </defs>
        <ellipse cx="180" cy="130" rx={RX} ry={RY} transform="rotate(-13 180 130)" fill="none" stroke="#fff" strokeWidth="3" opacity=".55" />
        <g className="star-core">
          <circle cx="180" cy="130" r="62" fill="url(#star-glow)" />
          <path d="M180 8C184 98 192 120 262 130C192 140 184 162 180 252C176 162 168 140 98 130C168 120 176 98 180 8Z" fill="#fff" />
        </g>
        <g transform="rotate(-13 180 130)">
          <ellipse cx="180" cy="130" rx={RX} ry={RY} fill="none" stroke="#fff" strokeWidth="5" clipPath="url(#orbit-front)" />
          {BEADS.map((bead, i) => (
            <circle key={bead.offset} ref={(el) => { beadRefs.current[i] = el; }} r={bead.r} fill={bead.fill} />
          ))}
        </g>
      </svg>
      <span>{label}</span>
    </button>
  );
}

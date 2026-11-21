import React, { useEffect, useRef } from 'react';

/**
 * Interactive Orbital Dots Canvas
 * - Starts scattered and converges into an orbiting ring around the center topic
 * - Replaces empty space with an alive, subtle, unnoticeable background presence
 * - Reacts dynamically to mouse proximity (fluid particle dispersion + center vignette)
 * - Accelerates and rotates fast when isSpinning is active, matching reel physics
 * - Colors tuned to the refined Violet / Cyan / Cool Platinum dark editorial palette
 */
export default function InteractiveOrbitalDots({ isSpinning = false }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    particles: [],
    mouse: { x: -1000, y: -1000, active: false, targetDarken: 0, currentDarken: 0 },
    rotation: 0,
    angularVelocity: 0.004,
    converged: false,
    initTime: performance.now(),
    width: 0,
    height: 0,
    centerX: 0,
    centerY: 0
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);

      const state = stateRef.current;
      state.width = w;
      state.height = h;
      state.centerX = w / 2;
      // Center behind the main topic (slightly above vertical center)
      state.centerY = h / 2 - 25;
    };

    resize();
    window.addEventListener('resize', resize);

    // Initialize Particles (160 particles)
    const PARTICLE_COUNT = 160;
    const particles = [];
    const state = stateRef.current;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Final target orbit radius (3 layered orbital rings)
      const ringLayer = i % 3;
      const targetRadius = ringLayer === 0 ? 190 : ringLayer === 1 ? 230 : 270;
      const targetAngle = (i / PARTICLE_COUNT) * Math.PI * 2 + (Math.random() * 0.15);

      // Start scattered widely across the screen
      const scatterX = (Math.random() - 0.5) * state.width * 1.5;
      const scatterY = (Math.random() - 0.5) * state.height * 1.5;

      // Color variation tuned to our new palette: Violet, Electric Lilac, Cyan, and Cool Platinum
      const colorType = i % 4;
      const color = colorType === 0 ? '#7C6AE8' : colorType === 1 ? '#9B8DF0' : colorType === 2 ? '#6ABED8' : '#E8ECF0';
      const baseAlpha = 0.25 + Math.random() * 0.45;
      const size = 1.2 + Math.random() * 1.8;

      particles.push({
        currentX: scatterX,
        currentY: scatterY,
        targetRadius,
        targetAngle,
        radiusNoise: (Math.random() - 0.5) * 20,
        speedFactor: 0.9 + Math.random() * 0.2,
        color,
        baseAlpha,
        size,
        dispX: 0,
        dispY: 0
      });
    }

    state.particles = particles;
    state.initTime = performance.now();

    // Mouse listeners for interactive fluid reactions
    const handleMouseMove = (e) => {
      const state = stateRef.current;
      state.mouse.x = e.clientX;
      state.mouse.y = e.clientY;
      state.mouse.active = true;

      // Check distance to center orbit
      const dx = e.clientX - state.centerX;
      const dy = e.clientY - state.centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // If cursor is within 320px of the circle, deepen the dark focus tone
      if (dist < 320) {
        state.mouse.targetDarken = Math.max(0, 1 - dist / 320);
      } else {
        state.mouse.targetDarken = 0;
      }
    };

    const handleMouseLeave = () => {
      stateRef.current.mouse.active = false;
      stateRef.current.mouse.targetDarken = 0;
    };

    window.addEventListener('pointermove', handleMouseMove);
    window.addEventListener('pointerleave', handleMouseLeave);

    // Animation Loop
    const render = (time) => {
      const state = stateRef.current;
      const { width, height, centerX, centerY, particles, mouse } = state;

      ctx.clearRect(0, 0, width, height);

      // Calculate convergence progress (scattered -> circle in first 1.8 seconds)
      const elapsed = time - state.initTime;
      const convergeProgress = Math.min(elapsed / 1800, 1);
      // Ease out cubic
      const easedConverge = 1 - Math.pow(1 - convergeProgress, 3);

      // Handle spin acceleration or normal gentle orbit
      if (isSpinning) {
        // Accelerate smoothly
        state.angularVelocity = Math.min(state.angularVelocity + 0.004, 0.09);
      } else {
        // Decelerate smoothly to base gentle speed
        state.angularVelocity += (0.003 - state.angularVelocity) * 0.05;
      }

      state.rotation += state.angularVelocity;

      // Smoothly interpolate center darkening
      mouse.currentDarken += (mouse.targetDarken - mouse.currentDarken) * 0.08;

      // 1. Draw Subtle Interactive Center Darkening & Frosted Radial Halo
      if (mouse.currentDarken > 0.01 || isSpinning) {
        const haloIntensity = Math.max(mouse.currentDarken * 0.65, isSpinning ? 0.4 : 0);
        const gradient = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, 320);
        gradient.addColorStop(0, `rgba(10, 13, 15, ${0.45 * haloIntensity})`);
        gradient.addColorStop(0.6, `rgba(18, 22, 26, ${0.25 * haloIntensity})`);
        gradient.addColorStop(1, 'rgba(10, 13, 15, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 320, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Subtle Outer Orbital Guide Rings (cool platinum, delicate, unnoticeable background presence)
      ctx.save();
      ctx.strokeStyle = 'rgba(232, 236, 240, 0.03)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, 210, 0, Math.PI * 2);
      ctx.arc(centerX, centerY, 250, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Render Each Orbiting Dot
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Current target orbital position
        const currentAngle = p.targetAngle + (state.rotation * p.speedFactor);
        const radius = p.targetRadius + p.radiusNoise;
        const targetX = Math.cos(currentAngle) * radius;
        const targetY = Math.sin(currentAngle) * radius;

        // Converge from scatter to target orbit
        const baseX = p.currentX + (targetX - p.currentX) * easedConverge;
        const baseY = p.currentY + (targetY - p.currentY) * easedConverge;

        const worldX = centerX + baseX;
        const worldY = centerY + baseY;

        // Interactive Mouse Proximity Reaction (Fluid dispersion)
        if (mouse.active && convergeProgress > 0.8) {
          const mdx = worldX - mouse.x;
          const mdy = worldY - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          const maxDist = 110;

          if (mdist < maxDist && mdist > 0) {
            const force = (1 - mdist / maxDist) * 28;
            p.dispX += ((mdx / mdist) * force - p.dispX) * 0.15;
            p.dispY += ((mdy / mdist) * force - p.dispY) * 0.15;
          } else {
            p.dispX *= 0.88;
            p.dispY *= 0.88;
          }
        } else {
          p.dispX *= 0.88;
          p.dispY *= 0.88;
        }

        const finalX = worldX + p.dispX;
        const finalY = worldY + p.dispY;

        // Subtle glow when spinning or near cursor
        const alphaBoost = isSpinning ? 0.35 : (Math.abs(p.dispX) + Math.abs(p.dispY)) > 1 ? 0.25 : 0;
        const finalAlpha = Math.min(p.baseAlpha * easedConverge + alphaBoost, 0.95);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = finalAlpha;

        ctx.beginPath();
        ctx.arc(finalX, finalY, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra twinkle trail for faster dots
        if (isSpinning && i % 3 === 0) {
          ctx.globalAlpha = finalAlpha * 0.35;
          ctx.beginPath();
          ctx.arc(finalX - Math.sin(currentAngle) * 4, finalY + Math.cos(currentAngle) * 4, p.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMouseMove);
      window.removeEventListener('pointerleave', handleMouseLeave);
    };
  }, [isSpinning]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}

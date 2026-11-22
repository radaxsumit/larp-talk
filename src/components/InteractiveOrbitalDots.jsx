import React, { useEffect, useRef } from 'react';

/**
 * Supercharged Interactive Orbital Particle Canvas
 * Features:
 * - Dynamic responsive orbital radii adapted to any screen size
 * - Multi-layered celestial orbits with counter-rotating astrolabe rings
 * - Breathing core nebula glow that intensifies during spin
 * - Varied quantum particles: glowing anchors, twinkling micro-stars, and trailing comets
 * - Magnetic fluid mouse interaction with constellation proximity lines
 * - Hyperspace acceleration during spin + radiant shockwave ring on landing
 */
export default function InteractiveOrbitalDots({ isSpinning = false }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    particles: [],
    mouse: { x: -1000, y: -1000, active: false, targetDarken: 0, currentDarken: 0 },
    rotation: 0,
    counterRotation: 0,
    angularVelocity: 0.0035,
    converged: false,
    initTime: performance.now(),
    width: 0,
    height: 0,
    centerX: 0,
    centerY: 0,
    baseRadius: 220,
    prevSpinning: false,
    landingShockwave: null // { progress, x, y, maxRadius }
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
      // Vertically centered slightly above the middle where topic sits
      state.centerY = h / 2 - 20;

      // Responsive base radius calculation
      const minDim = Math.min(w, h);
      state.baseRadius = Math.max(160, Math.min(minDim * 0.28, 250));

      // Re-assign particle radii dynamically if initialized
      if (state.particles.length > 0) {
        state.particles.forEach((p) => {
          const rBase = state.baseRadius;
          if (p.layer === 0) p.targetRadius = rBase * 0.78;
          else if (p.layer === 1) p.targetRadius = rBase;
          else if (p.layer === 2) p.targetRadius = rBase * 1.26;
          else p.targetRadius = rBase * 1.52;
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Initialize Rich Particle Universe (190 particles)
    const PARTICLE_COUNT = 190;
    const particles = [];
    const state = stateRef.current;
    const rBase = state.baseRadius;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const layer = i % 4;
      let targetRadius;
      if (layer === 0) targetRadius = rBase * 0.78;
      else if (layer === 1) targetRadius = rBase;
      else if (layer === 2) targetRadius = rBase * 1.26;
      else targetRadius = rBase * 1.52;

      const targetAngle = (i / PARTICLE_COUNT) * Math.PI * 2 + (Math.random() * 0.18);
      const scatterDist = (Math.random() * 0.8 + 0.3) * Math.max(state.width, state.height);
      const scatterAngle = Math.random() * Math.PI * 2;
      const scatterX = Math.cos(scatterAngle) * scatterDist;
      const scatterY = Math.sin(scatterAngle) * scatterDist;

      // Color scheme: Violet, Electric Lilac, Glowing Cyan, and Platinum
      const colorType = i % 5;
      let color = '#7C6AE8';
      let isAnchor = false;
      let size = 1.3 + Math.random() * 1.2;

      if (colorType === 0) {
        color = '#9B8DF0'; // Electric Lilac
        if (i % 8 === 0) {
          isAnchor = true;
          size = 2.6 + Math.random() * 0.8;
        }
      } else if (colorType === 1) {
        color = '#7C6AE8'; // Signature Violet
      } else if (colorType === 2) {
        color = '#6ABED8'; // Radiant Cyan
        if (i % 7 === 0) {
          isAnchor = true;
          size = 2.4 + Math.random() * 0.6;
        }
      } else if (colorType === 3) {
        color = '#ADA0F5'; // Light Lilac
      } else {
        color = '#E8ECF0'; // Platinum Starlight
        size = 1.0 + Math.random() * 0.8;
      }

      const baseAlpha = isAnchor ? 0.65 : 0.2 + Math.random() * 0.4;
      const speedFactor = 0.85 + Math.random() * 0.35 * (layer % 2 === 0 ? 1 : 1.15);

      particles.push({
        layer,
        currentX: scatterX,
        currentY: scatterY,
        targetRadius,
        targetAngle,
        radiusNoise: (Math.random() - 0.5) * 22,
        speedFactor,
        color,
        baseAlpha,
        size,
        isAnchor,
        twinklePhase: Math.random() * Math.PI * 2,
        dispX: 0,
        dispY: 0
      });
    }

    state.particles = particles;
    state.initTime = performance.now();

    // Mouse Proximity Listeners
    const handleMouseMove = (e) => {
      const state = stateRef.current;
      state.mouse.x = e.clientX;
      state.mouse.y = e.clientY;
      state.mouse.active = true;

      const dx = e.clientX - state.centerX;
      const dy = e.clientY - state.centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < state.baseRadius * 1.5) {
        state.mouse.targetDarken = Math.max(0, 1 - dist / (state.baseRadius * 1.5));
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

    // Watch for spin finish to trigger shockwave
    const checkSpinLanding = (spinning) => {
      if (state.prevSpinning && !spinning) {
        // Trigger shockwave
        state.landingShockwave = {
          startTime: performance.now(),
          duration: 900,
          maxRadius: state.baseRadius * 1.6
        };
      }
      state.prevSpinning = spinning;
    };

    // Render loop
    const render = (time) => {
      const state = stateRef.current;
      const { width, height, centerX, centerY, particles, mouse, baseRadius } = state;

      checkSpinLanding(isSpinning);

      ctx.clearRect(0, 0, width, height);

      // Convergence from scatter -> orbit in first 1.6s
      const elapsed = time - state.initTime;
      const convergeProgress = Math.min(elapsed / 1600, 1);
      const easedConverge = 1 - Math.pow(1 - convergeProgress, 3);

      // Spin physics: Smooth acceleration & deceleration
      if (isSpinning) {
        state.angularVelocity = Math.min(state.angularVelocity + 0.005, 0.085);
      } else {
        state.angularVelocity += (0.003 - state.angularVelocity) * 0.045;
      }

      state.rotation += state.angularVelocity;
      state.counterRotation -= state.angularVelocity * 0.65;

      mouse.currentDarken += (mouse.targetDarken - mouse.currentDarken) * 0.08;

      // 1. BREATHING CORE NEBULA GLOW (Behind the topic)
      const breathe = Math.sin(time * 0.0016) * 0.12 + 0.88;
      const spinAuraMultiplier = isSpinning ? 1.7 : 1.0;
      const auraRadius = baseRadius * 1.45 * breathe;

      const auraGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        20,
        centerX,
        centerY,
        auraRadius
      );
      const violetOpacity = (0.09 + mouse.currentDarken * 0.06) * spinAuraMultiplier;
      const cyanOpacity = (0.05 + (isSpinning ? 0.08 : 0)) * spinAuraMultiplier;

      auraGradient.addColorStop(0, `rgba(124, 106, 232, ${violetOpacity})`);
      auraGradient.addColorStop(0.45, `rgba(106, 190, 216, ${cyanOpacity})`);
      auraGradient.addColorStop(0.85, 'rgba(10, 13, 15, 0.02)');
      auraGradient.addColorStop(1, 'rgba(10, 13, 15, 0)');

      ctx.fillStyle = auraGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, auraRadius, 0, Math.PI * 2);
      ctx.fill();

      // 2. CELESTIAL ASTROLABE ACCENT RINGS (High-aesthetic mechanical depth)
      ctx.save();
      const ringAlpha = (isSpinning ? 0.12 : 0.05) * easedConverge;

      // Ring 1: Inner delicate dashed ring rotating clockwise
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(state.rotation * 0.5);
      ctx.strokeStyle = `rgba(155, 141, 240, ${ringAlpha})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Ring 2: Primary orbital ring (faint solid with 4 cardinal waypoint marks)
      ctx.strokeStyle = `rgba(232, 236, 240, ${ringAlpha * 0.8})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Cardinal Waypoints on Primary Ring
      for (let w = 0; w < 4; w++) {
        const wAngle = state.rotation * 0.25 + (w * Math.PI) / 2;
        const wx = centerX + Math.cos(wAngle) * baseRadius;
        const wy = centerY + Math.sin(wAngle) * baseRadius;
        ctx.fillStyle = `rgba(106, 190, 216, ${ringAlpha * 2})`;
        ctx.beginPath();
        ctx.arc(wx, wy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ring 3: Outer segmented ring rotating counter-clockwise
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(state.counterRotation);
      ctx.strokeStyle = `rgba(124, 106, 232, ${ringAlpha * 1.1})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([12, 18]);
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 1.26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.restore();

      // 3. LANDING SHOCKWAVE EFFECT (When a spin finishes)
      if (state.landingShockwave) {
        const swElapsed = performance.now() - state.landingShockwave.startTime;
        const swProgress = Math.min(swElapsed / state.landingShockwave.duration, 1);

        if (swProgress < 1) {
          const swEased = 1 - Math.pow(1 - swProgress, 3);
          const currentSwRadius = baseRadius * 0.7 + swEased * (state.landingShockwave.maxRadius - baseRadius * 0.7);
          const swAlpha = (1 - swProgress) * 0.45;

          ctx.save();
          ctx.strokeStyle = `rgba(155, 141, 240, ${swAlpha})`;
          ctx.lineWidth = 2.5 * (1 - swProgress);
          ctx.beginPath();
          ctx.arc(centerX, centerY, currentSwRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else {
          state.landingShockwave = null;
        }
      }

      // 4. RENDER QUANTUM PARTICLES & CONSTELLATION MESH
      const renderedPoints = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Harmonic orbital angle
        const currentAngle = p.targetAngle + state.rotation * p.speedFactor;
        const radius = p.targetRadius + p.radiusNoise;
        const targetX = Math.cos(currentAngle) * radius;
        const targetY = Math.sin(currentAngle) * radius;

        // Converge from scatter to orbit
        const baseX = p.currentX + (targetX - p.currentX) * easedConverge;
        const baseY = p.currentY + (targetY - p.currentY) * easedConverge;

        const worldX = centerX + baseX;
        const worldY = centerY + baseY;

        // Fluid interactive mouse reaction
        if (mouse.active && convergeProgress > 0.7) {
          const mdx = worldX - mouse.x;
          const mdy = worldY - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          const maxDist = 125;

          if (mdist < maxDist && mdist > 0) {
            const force = (1 - mdist / maxDist) * 32;
            p.dispX += ((mdx / mdist) * force - p.dispX) * 0.16;
            p.dispY += ((mdy / mdist) * force - p.dispY) * 0.16;
          } else {
            p.dispX *= 0.86;
            p.dispY *= 0.86;
          }
        } else {
          p.dispX *= 0.86;
          p.dispY *= 0.86;
        }

        const finalX = worldX + p.dispX;
        const finalY = worldY + p.dispY;

        // Twinkle modulation
        const twinkle = Math.sin(time * 0.003 + p.twinklePhase) * 0.18;
        const speedBoost = isSpinning ? 0.35 : 0;
        const mouseBoost = Math.abs(p.dispX) + Math.abs(p.dispY) > 1.2 ? 0.3 : 0;
        const finalAlpha = Math.min(
          Math.max(p.baseAlpha * easedConverge + twinkle + speedBoost + mouseBoost, 0.1),
          0.98
        );

        // Store active points for constellation lines
        if (p.isAnchor && (mouse.active || isSpinning)) {
          renderedPoints.push({ x: finalX, y: finalY, color: p.color });
        }

        // Draw particle
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = finalAlpha;

        // If anchor particle, add a soft luminous glow stamp
        if (p.isAnchor) {
          const glowGrad = ctx.createRadialGradient(finalX, finalY, 0, finalX, finalY, p.size * 3.2);
          glowGrad.addColorStop(0, p.color);
          glowGrad.addColorStop(0.5, p.color);
          glowGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = glowGrad;
          ctx.beginPath();
          ctx.arc(finalX, finalY, p.size * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(finalX, finalY, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Hyperspace comet trails when spinning fast
        if (isSpinning) {
          const trailLength = 7 + (i % 4) * 3;
          const trailAngle = currentAngle - Math.PI / 2;
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = finalAlpha * 0.38;
          ctx.lineWidth = p.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(finalX, finalY);
          ctx.lineTo(
            finalX + Math.cos(trailAngle) * trailLength,
            finalY + Math.sin(trailAngle) * trailLength
          );
          ctx.stroke();
        }

        ctx.restore();
      }

      // 5. CONSTELLATION LINKS (Delicate lines between nearby anchor nodes)
      if (renderedPoints.length > 1 && (mouse.active || isSpinning)) {
        ctx.save();
        ctx.lineWidth = 0.75;
        for (let a = 0; a < renderedPoints.length; a++) {
          for (let b = a + 1; b < renderedPoints.length; b++) {
            const p1 = renderedPoints[a];
            const p2 = renderedPoints[b];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 85) {
              const lineAlpha = (1 - dist / 85) * (isSpinning ? 0.22 : 0.15);
              ctx.strokeStyle = `rgba(155, 141, 240, ${lineAlpha})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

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

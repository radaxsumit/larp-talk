import { VERTEX, WAVE, DOTS } from './shaders';

// The pointer pushes a coarse velocity grid; the shader bends the wave by it
const GX = 40;
const GY = 24;
const TEXT_UNIT = 0;
const PUSH_UNIT = 1;
const COLOUR_UNIT = 2;
const OFFSCREEN = [-999, -999, 0, 0];

const clamp1 = (v) => Math.max(-1, Math.min(1, v));

function boundsOf(elements, shrink = 0) {
  const rects = elements.map((el) => el.getBoundingClientRect()).filter((r) => r.width);
  if (!rects.length) return OFFSCREEN;
  const left = Math.min(...rects.map((r) => r.left));
  const top = Math.min(...rects.map((r) => r.top));
  const right = Math.max(...rects.map((r) => r.right));
  const bottom = Math.max(...rects.map((r) => r.bottom));
  return [(left + right) / 2, (top + bottom) / 2, (right - left) / 2 - shrink, (bottom - top) / 2 - shrink];
}

function createProgram(gl, fragment, uniforms) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'a');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    console.error('Wave shader failed:', gl.getProgramInfoLog(program));
  }
  return { program, ...Object.fromEntries(uniforms.map((n) => [n, gl.getUniformLocation(program, n)])) };
}

/**
 * The LED dot wave behind the whole app.
 * `set({ drawing, live, fill })` steers it; `layout()` fits the headline and keeps type readable.
 */
export function createWave(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { drawing: false, live: false, fill: 1 };
  const now = { time: 20 + Math.random() * 60, energy: 0, word: 0, fill: 1 };
  const ripples = [[0, 0, 9], [0, 0, 9], [0, 0, 9]];
  let rippleIndex = 0;

  let push = new Float32Array(GX * GY * 2);
  let pushNext = new Float32Array(GX * GY * 2);
  const pushBytes = new Uint8Array(GX * GY * 4);

  const textCanvas = document.createElement('canvas');
  const text = textCanvas.getContext('2d');

  let width = 1, height = 1, dpr = 1, cell = 8, cols = 1, rows = 1;
  let wavePass, dotsPass, framebuffer;
  let elements = null;
  let zones = [...OFFSCREEN, ...OFFSCREEN, ...OFFSCREEN];
  let frameId, last = 0, pointer = null, focused = null;
  const tilt = { x: 0, y: 0, toX: 0, toY: 0, rest: null };

  function init() {
    if (!gl) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    wavePass = createProgram(gl, WAVE, ['uSize', 'uTime', 'uCell', 'uWord', 'uFill', 'uZones', 'uDim', 'uRipples', 'uTilt', 'uText', 'uPush']);
    dotsPass = createProgram(gl, DOTS, ['uSize', 'uGrid', 'uDpr', 'uCell', 'uColour']);

    const [, , colour] = [TEXT_UNIT, PUSH_UNIT, COLOUR_UNIT].map((unit) => {
      const texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      return texture;
    });
    framebuffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, colour, 0);

    gl.useProgram(wavePass.program);
    gl.uniform1i(wavePass.uText, TEXT_UNIT);
    gl.uniform1i(wavePass.uPush, PUSH_UNIT);
    gl.useProgram(dotsPass.program);
    gl.uniform1i(dotsPass.uColour, COLOUR_UNIT);
  }

  function resize() {
    width = window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    cell = width < 760 ? 6 : 8;
    cols = Math.ceil(width / cell);
    rows = Math.ceil(height / cell);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    textCanvas.width = width >> 1;
    textCanvas.height = height >> 1;
    if (gl) {
      gl.activeTexture(gl.TEXTURE0 + COLOUR_UNIT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
    layout();
  }

  /** Size the headline to the screen, then paint the same words into the LED texture */
  function layout(next = elements) {
    elements = next;
    if (!elements) return;
    const { word } = elements;
    const words = [...word.children];
    const style = getComputedStyle(word.parentElement);
    const room = word.parentElement.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);

    word.style.fontSize = '100px';
    const widest = Math.max(...words.map((el) => el.offsetWidth));
    let size = Math.min((100 * room * 0.97) / widest, width * 0.115, height * 0.2);
    word.style.fontSize = `${size}px`;
    while (size > 40 && word.offsetHeight > height * 0.37) {
      size *= 0.94;
      word.style.fontSize = `${size}px`;
    }

    if (gl) {
      const scale = textCanvas.width / width;
      text.setTransform(1, 0, 0, 1, 0, 0);
      text.fillStyle = '#000';
      text.fillRect(0, 0, textCanvas.width, textCanvas.height);
      text.setTransform(scale, 0, 0, scale, 0, 0);
      text.font = `800 ${size}px Archivo, sans-serif`;
      if ('fontStretch' in text) text.fontStretch = 'expanded';
      if ('letterSpacing' in text) text.letterSpacing = `${-0.02 * size}px`;
      text.textBaseline = 'middle';
      text.fillStyle = '#fff';
      for (const el of words) {
        const box = el.getBoundingClientRect();
        text.fillText(el.textContent, box.left, box.top + box.height * 0.53, box.width * 1.04);
      }
      gl.activeTexture(gl.TEXTURE0 + TEXT_UNIT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
    }
    measure();
  }

  function measure() {
    if (!elements) return;
    if (focused) {
      zones = [...OFFSCREEN, ...boundsOf([focused], 40), ...OFFSCREEN];
      return;
    }
    zones = [
      ...boundsOf([...elements.word.children]),
      ...boundsOf([elements.copy]),
      ...boundsOf([elements.side], state.live ? 0 : 50)
    ];
  }

  function ripple(x, y) {
    if (still) return;
    ripples[rippleIndex++ % ripples.length] = [x, y, 0];
  }

  function pushTo(e, strength) {
    if (pointer && !still) {
      const dx = (e.clientX - pointer.x) * strength;
      const dy = (e.clientY - pointer.y) * strength;
      const gx = (e.clientX / width) * GX;
      const gy = (e.clientY / height) * GY;
      for (let j = Math.max(0, Math.floor(gy - 6)); j < Math.min(GY, gy + 6); j++) {
        for (let i = Math.max(0, Math.floor(gx - 6)); i < Math.min(GX, gx + 6); i++) {
          const force = Math.exp(-((i - gx) ** 2 + (j - gy) ** 2) / 9) * 0.0045;
          const n = (j * GX + i) * 2;
          push[n] += dx * force;
          push[n + 1] += dy * force;
        }
      }
    }
    pointer = { x: e.clientX, y: e.clientY };
  }

  // Touch events keep coming while the page scrolls; pointer events stop
  const onPointerMove = (e) => { if (e.pointerType !== 'touch') pushTo(e, 1); };
  const onTouchMove = (e) => pushTo(e.touches[0], 2);

  /** Leaning the phone slides the wave. However it is being held becomes the new resting point. */
  function onTilt(e) {
    if (still || e.gamma === null) return;
    tilt.rest ??= { x: e.gamma, y: e.beta };
    const dx = e.gamma - tilt.rest.x;
    const dy = e.beta - tilt.rest.y;
    tilt.rest.x += dx * 0.01;
    tilt.rest.y += dy * 0.01;
    tilt.toX = clamp1(dx / 30) * 0.22;
    tilt.toY = clamp1(dy / 30) * 0.22;
  }

  function onPointerDown(e) {
    pointer = { x: e.clientX, y: e.clientY };
    if (!e.target.closest('footer, nav, dialog')) ripple(e.clientX, e.clientY);
  }

  /** The push spreads like water, then settles */
  function flow(dt) {
    const keep = Math.exp(-dt * 1.5);
    for (let j = 0; j < GY; j++) {
      for (let i = 0; i < GX; i++) {
        const n = (j * GX + i) * 2;
        const left = i ? n - 2 : n;
        const right = i < GX - 1 ? n + 2 : n;
        const up = j ? n - GX * 2 : n;
        const down = j < GY - 1 ? n + GX * 2 : n;
        for (let c = 0; c < 2; c++) {
          const around = push[left + c] + push[right + c] + push[up + c] + push[down + c];
          pushNext[n + c] = (push[n + c] * 0.6 + around * 0.1) * keep;
        }
        const b = n * 2;
        pushBytes[b] = 128 + clamp1(pushNext[n]) * 127;
        pushBytes[b + 1] = 128 + clamp1(pushNext[n + 1]) * 127;
      }
    }
    [push, pushNext] = [pushNext, push];
  }

  function frame(time) {
    const dt = Math.min((time - last) / 1000, 0.05);
    last = time;
    const ease = (speed) => 1 - Math.exp(-dt * speed);

    if (!still) now.time += dt * (1 + now.energy * 7);
    now.energy += ((state.drawing ? 1 : 0) - now.energy) * ease(state.drawing ? 6 : 1.6);
    now.word += ((state.drawing ? 1 : 0) - now.word) * ease(state.drawing ? 14 : 7);
    now.fill += (state.fill - now.fill) * ease(2.5);
    tilt.x += (tilt.toX - tilt.x) * ease(5);
    tilt.y += (tilt.toY - tilt.y) * ease(5);
    for (const r of ripples) r[2] = Math.min(r[2] + dt, 9);
    flow(dt);

    gl.activeTexture(gl.TEXTURE0 + PUSH_UNIT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, GX, GY, 0, gl.RGBA, gl.UNSIGNED_BYTE, pushBytes);

    gl.useProgram(wavePass.program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, cols, rows);
    gl.uniform2f(wavePass.uSize, width, height);
    gl.uniform1f(wavePass.uTime, now.time);
    gl.uniform1f(wavePass.uCell, cell);
    gl.uniform1f(wavePass.uWord, now.word);
    gl.uniform1f(wavePass.uFill, now.fill);
    gl.uniform4fv(wavePass.uZones, zones);
    gl.uniform3f(wavePass.uDim, 0.2, focused ? 0.2 : 0.1, state.live ? 0.12 : 0.3);
    gl.uniform2f(wavePass.uTilt, tilt.x, tilt.y);
    gl.uniform3fv(wavePass.uRipples, ripples.flat());
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.useProgram(dotsPass.program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(dotsPass.uSize, width, height);
    gl.uniform2f(dotsPass.uGrid, cols, rows);
    gl.uniform1f(dotsPass.uDpr, dpr);
    gl.uniform1f(dotsPass.uCell, cell);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    frameId = requestAnimationFrame(frame);
  }

  function start() {
    init();
    resize();
    if (gl) frameId = requestAnimationFrame((time) => { last = time; frame(time); });
  }

  // Phones drop the graphics context when memory is short: stop, then rebuild when it returns
  const onLost = (e) => { e.preventDefault(); cancelAnimationFrame(frameId); };
  const onScroll = () => measure();
  // A phone's address bar fires resize while scrolling, but the canvas keeps its size
  const onResize = () => {
    if (window.innerWidth !== width || canvas.clientHeight !== height) resize();
    else measure();
  };
  const listeners = [
    [window, 'resize', onResize],
    [window, 'scroll', onScroll, { passive: true }],
    [window, 'pointermove', onPointerMove, { passive: true }],
    [window, 'pointerdown', onPointerDown, { passive: true }],
    [window, 'touchmove', onTouchMove, { passive: true }],
    [window, 'deviceorientation', onTilt],
    [canvas, 'webglcontextlost', onLost],
    [canvas, 'webglcontextrestored', start]
  ];
  listeners.forEach(([target, ...args]) => target.addEventListener(...args));
  start();
  document.fonts.load('800 80px Archivo').then(() => layout()).catch(() => {});

  return {
    supported: Boolean(gl),
    layout,
    ripple,
    /** Keep the wave dark behind one element instead of the topic; null goes back */
    focus(element) { focused = element; measure(); },
    set: (next) => Object.assign(state, next),
    destroy() {
      cancelAnimationFrame(frameId);
      elements = null;
      listeners.forEach(([target, ...args]) => target.removeEventListener(...args));
    }
  };
}

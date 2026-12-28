const BOX = `float box(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.);
}`;

export const VERTEX = `attribute vec2 a;
void main() { gl_Position = vec4(a, 0., 1.); }`;

// Pass 1: works out one colour per dot, into a tiny texture (one texel = one dot)
export const WAVE = `precision highp float;
uniform vec2 uSize;        // screen, css px
uniform float uTime, uCell, uWord, uFill;
uniform vec4 uZones[3];    // areas kept dark for type: centre xy, half size
uniform vec3 uDim;         // how bright the wave may be inside each zone
uniform vec3 uRipples[3];  // x, y, age in seconds
uniform vec2 uTilt;        // how far the phone leans
uniform sampler2D uText, uPush;
${BOX}
float band(float x) { float v = .5 + .5 * cos(x); return v * v * v; }

void main() {
  vec2 c = gl_FragCoord.xy * uCell, p = c / 900. - uTilt;

  // Pointer push, then click ripples
  p -= (texture2D(uPush, c / uSize).rg - .502) * .9;
  for (int i = 0; i < 3; i++) {
    vec2 v = c - uRipples[i].xy;
    float age = uRipples[i].z, r = length(v) / 900., w = r - age * .7;
    p += v / (length(v) + 1.) * sin(w * 20.) * exp(-w * w * 45.) * exp(-age * 1.5) * .09;
  }

  // Two warps bend straight bands into slow, folding waves
  float t = uTime;
  vec2 q = p + vec2(
    .24 * sin(p.y * 2.3 + t * .31) + .08 * sin(p.y * 4.3 - t * .2),
    .27 * sin(p.x * 1.9 - t * .27) + .07 * sin(p.x * 3.7 + t * .23)
  );
  float h = (q.x * .62 - q.y * 1.2) * 5.4 + .9 * sin(q.x * 1.5 + t * .17) - t * .42;

  // Offsetting the channels gives a cream edge on one side and blue on the other
  float r = band(h), g = band(h + .2), b = band(h + .62);
  vec3 k = vec3(r, mix(r, g, .35) * .86 + b * .13, max(r * .6, g * .46) + b * .42);
  k += vec3(0., .1, .24) * band(h + 1.15);

  float dim = 1.;
  for (int i = 0; i < 3; i++) {
    float d = box(c - uZones[i].xy, uZones[i].zw);
    float level = i == 0 ? uDim.x : i == 1 ? uDim.y : uDim.z;
    dim *= mix(level, 1., smoothstep(-10., 150., d));
  }

  // While speaking, light drains from the right as uFill goes 1 -> 0
  float lit = smoothstep(-.05, .05, uFill * 1.16 - .08 - c.x / uSize.x + .035 * sin(c.y * .011 + t * 1.3));
  k *= dim * mix(.05, 1., lit);

  // Topic text, shown as lit dots while drawing
  k = mix(k, k * .35, uWord);
  k = max(k, texture2D(uText, c / uSize).r * uWord * vec3(1., .95, .87));
  gl_FragColor = vec4(sqrt(clamp(k, 0., 1.)), 1.);
}`;

// Pass 2: only draws the dots, so it stays cheap at any screen size
export const DOTS = `precision highp float;
uniform vec2 uSize, uGrid;
uniform float uDpr, uCell;
uniform sampler2D uColour;
${BOX}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr / uCell;
  vec2 id = floor(px), local = px - id - .5;
  vec3 k = texture2D(uColour, (id + .5) / uGrid).rgb;
  k *= k;
  float lum = max(k.r, max(k.g, k.b));
  float size = mix(.05, .43, pow(clamp(lum, 0., 1.), .55));
  float a = 1. - smoothstep(-.06, .06, box(local, vec2(max(size - .07, 0.))) - .05);
  gl_FragColor = vec4(k / max(lum, .001) * (.035 + .965 * pow(lum, .75)) * a, 1.);
}`;

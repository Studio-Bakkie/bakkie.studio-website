// Tekent de kleurvelden en een brekende glazen bol die de orb-knop volgt (WebGL).
// Zonder WebGL blijft de CSS-variant van de bol zichtbaar.

const VERTEX = `attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

// De kleurvelden volgen het merkpalet; de bol breekt ze als een glazen bol.
const FRAGMENT = `precision highp float;
uniform vec2 uRes;
uniform vec3 uOrb;
uniform float uTime;

const vec3 PEACH = vec3(1.0, 0.88, 0.82);
const vec3 ORANGE = vec3(1.0, 0.58, 0.24);
const vec3 CORAL = vec3(0.99, 0.625, 0.57);
const vec3 PLUM = vec3(0.56, 0.14, 0.43);
const vec3 LAVENDER = vec3(0.786, 0.692, 0.848);
const vec3 BG = vec3(0.871, 0.776, 0.898);

// Een heldere bol met een lichte tint, een fresnel-rand en een zachte highlight.
vec4 glassDisc(vec2 p, vec2 c, float r, vec3 tint) {
  vec2 q = (p - c) / r;
  float l = length(q);
  float aa = 1.5 / (uRes.x * r);
  float cover = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, l);
  float z = sqrt(max(1.0 - l * l, 0.0));
  float fres = pow(1.0 - z, 3.0);
  float ring = smoothstep(0.9, 0.985, l) * (1.0 - smoothstep(0.985, 1.0, l));
  float body = 0.2 + 0.16 * smoothstep(-0.3, 1.0, q.y) + 0.18 * fres;
  float hi = 1.0 - smoothstep(0.0, 0.42, length((q - vec2(-0.36, -0.42)) * vec2(1.0, 1.5)));
  float top = smoothstep(0.0, 1.0, -q.y) * smoothstep(0.7, 0.97, l);
  float light = fres * 0.3 + ring * 0.3 + hi * 0.22 + top * 0.18;
  float alpha = clamp(body + light, 0.0, 1.0);
  vec3 rgb = min(tint * body + vec3(light), vec3(alpha));
  return vec4(rgb, alpha) * cover;
}

vec4 over(vec4 src, vec4 dst) { return src + dst * (1.0 - src.a); }

// Langzame drift per bol: vooral verticaal, een beetje zijwaarts, met een zachte
// schaalverandering die leest als naar de kijker toe of ervan af bewegen.
vec4 drifting(vec2 p, vec2 c, float r, vec3 tint, vec3 amp, vec3 speed, float phase) {
  float t = uTime + phase;
  vec2 offset = vec2(sin(t * speed.x) * amp.x, sin(t * speed.y) * amp.y);
  float depth = 1.0 + sin(t * speed.z) * amp.z;
  return glassDisc(p, c + offset, r * depth, tint);
}

vec4 scene(vec2 p) {
  vec4 s = drifting(p, vec2(0.33, 0.27), 0.24, PLUM, vec3(0.010, 0.030, 0.035), vec3(0.45, 0.5, 0.35), 0.0);
  s = over(drifting(p, vec2(0.86, 0.14), 0.13, LAVENDER, vec3(0.008, 0.024, 0.04), vec3(0.5, 0.58, 0.4), 2.1), s);
  s = over(drifting(p, vec2(0.80, 0.66), 0.34, ORANGE, vec3(0.012, 0.034, 0.03), vec3(0.38, 0.44, 0.3), 4.2), s);
  return s;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes.x;
  vec4 base = scene(p);
  vec2 d = (p - uOrb.xy) / uOrb.z;
  float r = length(d);
  float aa = 1.5 / (uRes.x * uOrb.z);
  if (r > 1.0 + aa) { gl_FragColor = base; return; }

  float z = sqrt(max(1.0 - r * r, 0.0));
  vec3 n = normalize(vec3(d, max(z, 0.001)));
  vec3 I = vec3(0.0, 0.0, -1.0);
  float thick = uOrb.z * 0.38;

  vec3 etas = vec3(1.0 / 1.45, 1.0 / 1.47, 1.0 / 1.49);
  vec3 rf = refract(I, n, etas.x);
  vec4 sr = scene(p + rf.xy / max(abs(rf.z), 0.35) * thick);
  rf = refract(I, n, etas.y);
  vec4 sg = scene(p + rf.xy / max(abs(rf.z), 0.35) * thick);
  rf = refract(I, n, etas.z);
  vec4 sb = scene(p + rf.xy / max(abs(rf.z), 0.35) * thick);

  vec3 refracted = vec3(
    sr.r + BG.r * (1.0 - sr.a),
    sg.g + BG.g * (1.0 - sg.a),
    sb.b + BG.b * (1.0 - sb.a)
  );
  // Dun glas kleurt wat het buigt licht naar de eigen kleur.
  refracted = mix(refracted, refracted * vec3(0.96, 0.95, 1.0), 0.6);

  float fres = pow(1.0 - z, 4.0);
  float rimLine = smoothstep(0.9, 0.985, r) * (1.0 - smoothstep(0.985, 1.0, r));
  float topLight = smoothstep(0.0, 1.0, -d.y) * smoothstep(0.7, 0.97, r);
  vec3 light = vec3(1.0) * (fres * 0.35 + rimLine * 0.35 + topLight * 0.25)
    + vec3(0.9, 0.85, 1.0) * smoothstep(0.3, 1.0, d.y) * smoothstep(0.75, 1.0, r) * 0.12;

  vec3 col = min(refracted + light, vec3(1.0));
  vec4 glass = vec4(col, 1.0);
  float edge = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
  gl_FragColor = mix(base, glass, edge);
}`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function initGlassOrb(stage: HTMLElement, canvas: HTMLCanvasElement, orb: HTMLElement) {
  const ready = (value: boolean) => {
    stage.dataset.webgl = String(value);
  };
  ready(false);

  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true });
  const vertex = gl && compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl?.createProgram();
  if (!gl || !vertex || !fragment || !program) return;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, "uRes");
  const orbUniform = gl.getUniformLocation(program, "uOrb");
  const time = gl.getUniformLocation(program, "uTime");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const float = stage.querySelector<HTMLElement>(".studio-coming-soon__orb-float");

  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const size = Math.max(1, Math.round(stage.clientWidth * scale));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  let elapsed = 0;
  let last = performance.now();
  const draw = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.1);
    last = now;
    const paused = float?.dataset.paused === "true";
    if (!paused && !reduceMotion.matches) elapsed += delta;
    const bounds = stage.getBoundingClientRect();
    if (bounds.width > 0) {
      const box = orb.getBoundingClientRect();
      gl.uniform1f(time, elapsed);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform3f(
        orbUniform,
        (box.left + box.width / 2 - bounds.left) / bounds.width,
        (box.top + box.height / 2 - bounds.top) / bounds.width,
        box.width / 2 / bounds.width,
      );
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
  ready(true);
}

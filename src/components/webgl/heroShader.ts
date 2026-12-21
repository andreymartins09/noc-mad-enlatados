/* ============================================================================
   SHADER ASSINATURA — "TINTA VIVA"
   ----------------------------------------------------------------------------
   Uma composição de impressão riso em tempo real:
   · anéis concêntricos distorcidos (referência à estampa de órbita)
   · separação de cor (azul / rosa) com desregistro
   · meio-tom procedural
   · ondulação que segue o ponteiro
   · zoom e deriva controlados pelo scroll

   Escrito à mão, sem dependências. Otimizado: sem laços longos, sem texturas.
   ========================================================================== */

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2  uMouse;      // -1 .. 1
  uniform vec2  uRes;
  uniform float uScroll;     // 0 .. 1
  uniform float uIntensity;  // 0 .. 1 (reduzido em dispositivos fracos)
  uniform vec3  uPaper;
  uniform vec3  uInk;
  uniform vec3  uBlue;
  uniform vec3  uPink;
  uniform vec3  uOrange;

  /* ---------- ruído ---------- */
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p *= 2.07;
      a *= 0.5;
    }
    return v;
  }

  /* ---------- composição multiplicativa (papel × tinta) ---------- */
  vec3 mul(vec3 base, vec3 ink, float a) {
    return mix(base, base * ink, clamp(a, 0.0, 1.0));
  }

  void main() {
    vec2 uv = vUv;
    vec2 asp = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * asp;

    vec2 mouse = uMouse * asp * 0.5;

    /* distância ao ponteiro -> ondulação local */
    float dM = length(p - mouse);
    float ripple = smoothstep(0.75, 0.0, dM) * uIntensity;

    /* campo de fluxo orgânico */
    vec2 flow = p * (1.35 + uScroll * 0.55);
    float n1 = fbm(flow + vec2(uTime * 0.045, -uTime * 0.032));
    float n2 = fbm(flow * 1.8 + n1 * 1.6 - vec2(uTime * 0.03, 0.0));

    /* deformação: ruído + ondulação do ponteiro */
    vec2 warp = vec2(n1 - 0.5, n2 - 0.5) * (0.085 + ripple * 0.18);
    vec2 wuv = uv + warp;

    /* zoom pelo scroll, mantendo o centro */
    float zoom = 1.0 + uScroll * 0.42;
    vec2 zp = (wuv - 0.5) / zoom + 0.5;

    vec3 col = uPaper;

    /* ---------- base: lavagem de cor ---------- */
    float washA = smoothstep(0.30, 0.95, n1 + uScroll * 0.15);
    col = mul(col, mix(uPink, uBlue, smoothstep(0.35, 0.8, n2)), washA * 0.30);

    /* ---------- anéis concêntricos (desregistrados) ---------- */
    vec2 cCenter = vec2(0.5) + vec2(
      (uMouse.x * 0.055),
      (uMouse.y * 0.045) - uScroll * 0.06
    );
    vec2 cp = (zp - cCenter) * asp;
    cp += vec2(n1 - 0.5, n2 - 0.5) * 0.10;

    float ang = atan(cp.y, cp.x);
    float rad = length(cp);
    float wobble = sin(ang * 5.0 + uTime * 0.35 + n2 * 3.0) * 0.022;
    float ringsA = sin((rad + wobble) * 138.0 - uTime * 0.55);
    float ringsB = sin((rad + wobble) * 138.0 - uTime * 0.55 + 0.035);
    float ringsC = sin((rad + wobble) * 138.0 - uTime * 0.55 + 0.068);

    /* máscara radial: anéis aparecem longe do centro */
    float ringMask = smoothstep(0.10, 0.55, rad) * (1.0 - smoothstep(0.62, 0.95, rad));
    float ringA = smoothstep(0.55, 0.95, ringsA) * ringMask;
    float ringB = smoothstep(0.55, 0.95, ringsB) * ringMask;
    float ringC = smoothstep(0.55, 0.95, ringsC) * ringMask;

    col = mul(col, uBlue,  ringA * (0.85 * uIntensity));
    col = mul(col, uPink,  ringB * (0.55 * uIntensity));
    col = mul(col, uOrange, ringC * (0.22 * uIntensity));

    /* ---------- meio-tom ---------- */
    vec2 hgrid = zp * uRes / 3.2;
    vec2 cell = fract(hgrid) - 0.5;
    float dens = fbm(zp * 4.2 + vec2(0.0, uScroll * 1.8));
    dens = smoothstep(0.42, 0.86, dens);
    float hr = 0.46 * dens;
    float dots = smoothstep(hr, hr - 0.10, length(cell));
    col = mul(col, uInk, dots * 0.34 * uIntensity);

    /* ---------- bloco tipográfico abstrato ---------- */
    float bars = step(0.72, fract(zp.x * 7.0 + n1 * 0.55));
    float barMask = smoothstep(0.16, 0.09, abs(zp.y - 0.5 - (uMouse.y * 0.06)));
    col = mul(col, uInk, bars * barMask * 0.55 * uIntensity);

    /* ---------- granulação / fibra de papel ---------- */
    float grain = hash(uv * uRes + fract(uTime) * 61.0);
    col += (grain - 0.5) * 0.035;

    /* ---------- vinheta suave ---------- */
    float vig = smoothstep(1.25, 0.35, length(p));
    col *= mix(0.93, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { pointer, sceneTarget } from "@/lib/scene";

/* ────────────────────────── Shape samplers ──────────────────────────
 * Ogni forma restituisce N punti (xyz). Lo shader interpola tra le forme
 * con un ritardo casuale per particella, per una metamorfosi organica.
 */

type Rand = () => number;

function mulberry32(seed: number): Rand {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sphere(n: number, r: Rand) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const R = 1.65 * (r() < 0.82 ? 1 : 0.55 + r() * 0.4);
    out[i * 3] = Math.cos(th) * rad * R;
    out[i * 3 + 1] = y * R;
    out[i * 3 + 2] = Math.sin(th) * rad * R;
  }
  return out;
}

/** Shopping bag: corpo + spigoli marcati + manico ad arco. */
function bag(n: number, r: Rand) {
  const out = new Float32Array(n * 3);
  const W = 2.1, H = 2.0, D = 0.85, Y0 = -0.45;
  const hw = W / 2, hh = H / 2, hd = D / 2;
  const edges: [number[], number[]][] = [];
  const corners = [-1, 1];
  // 12 spigoli del parallelepipedo
  for (const sy of corners) for (const sz of corners) edges.push([[-hw, sy * hh, sz * hd], [hw, sy * hh, sz * hd]]);
  for (const sx of corners) for (const sz of corners) edges.push([[sx * hw, -hh, sz * hd], [sx * hw, hh, sz * hd]]);
  for (const sx of corners) for (const sy of corners) edges.push([[sx * hw, sy * hh, -hd], [sx * hw, sy * hh, hd]]);

  for (let i = 0; i < n; i++) {
    const k = r();
    let x = 0, y = 0, z = 0;
    if (k < 0.34) {
      const e = edges[Math.floor(r() * edges.length)];
      const t = r();
      x = e[0][0] + (e[1][0] - e[0][0]) * t;
      y = e[0][1] + (e[1][1] - e[0][1]) * t;
      z = e[0][2] + (e[1][2] - e[0][2]) * t;
    } else if (k < 0.84) {
      // facce (front/back più dense)
      const f = r();
      if (f < 0.7) {
        x = (r() - 0.5) * W; y = (r() - 0.5) * H; z = (r() < 0.5 ? -1 : 1) * hd;
      } else {
        x = (r() < 0.5 ? -1 : 1) * hw; y = (r() - 0.5) * H; z = (r() - 0.5) * D;
      }
    } else {
      // manico: semi-toro sul lato frontale e posteriore
      const a = r() * Math.PI;
      const tube = 0.07;
      const ra = r() * Math.PI * 2;
      const R = 0.6;
      const side = r() < 0.5 ? -1 : 1;
      x = Math.cos(a) * R + Math.cos(ra) * tube;
      y = hh + Math.sin(a) * R * 1.15 + Math.sin(ra) * tube;
      z = side * hd * 0.6;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y + Y0 + 0.2;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** Vetrina: griglia 3×2 di "schede prodotto" (immagine + testo). */
function grid(n: number, r: Rand) {
  const out = new Float32Array(n * 3);
  const cols = 3, rows = 2;
  const cw = 1.25, ch = 1.6, gap = 0.28;
  const totalW = cols * cw + (cols - 1) * gap;
  const totalH = rows * ch + (rows - 1) * gap;
  for (let i = 0; i < n; i++) {
    const c = Math.floor(r() * cols);
    const rw = Math.floor(r() * rows);
    const ox = -totalW / 2 + c * (cw + gap);
    const oy = totalH / 2 - rw * (ch + gap);
    const k = r();
    let x: number, y: number;
    if (k < 0.62) {
      // area immagine
      x = ox + r() * cw;
      y = oy - r() * ch * 0.68;
    } else if (k < 0.8) {
      // bordo scheda
      const t = r() * 2 * (cw + ch);
      if (t < cw) { x = ox + t; y = oy; }
      else if (t < cw + ch) { x = ox + cw; y = oy - (t - cw); }
      else if (t < 2 * cw + ch) { x = ox + (t - cw - ch); y = oy - ch; }
      else { x = ox; y = oy - (t - 2 * cw - ch); }
    } else {
      // righe di testo (titolo + prezzo)
      const line = r() < 0.6 ? 0 : 1;
      x = ox + 0.1 + r() * (line === 0 ? cw * 0.7 : cw * 0.35);
      y = oy - ch * 0.78 - line * 0.16 + (r() - 0.5) * 0.04;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.08;
  }
  return out;
}

/** Nodo toroidale: crescita continua. */
function knot(n: number, r: Rand) {
  const out = new Float32Array(n * 3);
  const p = 2, q = 3, R = 1.25, tube = 0.36;
  const v = new THREE.Vector3(), v2 = new THREE.Vector3();
  const T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3();
  const curve = (u: number, target: THREE.Vector3) => {
    const cu = Math.cos(u), su = Math.sin(u), quOverP = (q / p) * u;
    const cs = Math.cos(quOverP);
    target.set(R * (2 + cs) * 0.5 * cu, R * (2 + cs) * su * 0.5, R * Math.sin(quOverP) * 0.5);
  };
  for (let i = 0; i < n; i++) {
    const u = r() * p * Math.PI * 2;
    curve(u, v);
    curve(u + 0.01, v2);
    T.subVectors(v2, v).normalize();
    N.addVectors(v2, v).normalize();
    B.crossVectors(T, N).normalize();
    N.crossVectors(B, T).normalize();
    const a = r() * Math.PI * 2;
    const rr = tube * (r() < 0.75 ? 1 : Math.sqrt(r()));
    out[i * 3] = v.x + (N.x * Math.cos(a) + B.x * Math.sin(a)) * rr;
    out[i * 3 + 1] = v.y + (N.y * Math.cos(a) + B.y * Math.sin(a)) * rr;
    out[i * 3 + 2] = v.z + (N.z * Math.cos(a) + B.z * Math.sin(a)) * rr;
  }
  return out;
}

/* ────────────────────────── Shaders ────────────────────────── */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aBag;
  attribute vec3 aGrid;
  attribute vec3 aKnot;
  attribute float aRandom;
  varying float vRandom;
  varying float vDepth;
  varying float vTrans;

  float stage(float m, float k) {
    float t = clamp((m - k) * 1.6 - aRandom * 0.6, 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vec3 p = position;
    p = mix(p, aGrid, stage(uMorph, 0.0));
    p = mix(p, aBag,  stage(uMorph, 1.0));
    p = mix(p, aKnot, stage(uMorph, 2.0));

    // turbolenza: più forte durante la transizione
    float trans = sin(fract(clamp(uMorph, 0.0, 2.999)) * 3.14159);
    vTrans = trans;
    float t = uTime * 0.35 + aRandom * 6.2831;
    vec3 drift = vec3(
      sin(t + p.y * 1.7),
      cos(t * 0.9 + p.z * 1.3),
      sin(t * 1.1 + p.x * 1.5)
    );
    p += drift * (0.018 + trans * 0.42 * aRandom);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vDepth = clamp((-mv.z - 3.0) / 6.0, 0.0, 1.0);
    vRandom = aRandom;
    float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + aRandom * 40.0);
    gl_PointSize = uSize * (0.45 + aRandom * 0.9) * twinkle * uPixelRatio * (1.0 / -mv.z);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vRandom;
  varying float vDepth;
  varying float vTrans;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d);
    alpha *= alpha;
    vec3 col = mix(uColorA, uColorB, step(0.86, vRandom) + vTrans * 0.25);
    alpha *= mix(1.0, 0.35, vDepth) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ────────────────────────── Scene ────────────────────────── */

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { viewport, size } = useThree();
  const isNarrow = size.width < 1024;

  const geometry = useMemo(() => {
    const r = mulberry32(829);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(sphere(count, r), 3));
    g.setAttribute("aBag", new THREE.BufferAttribute(bag(count, r), 3));
    g.setAttribute("aGrid", new THREE.BufferAttribute(grid(count, r), 3));
    g.setAttribute("aKnot", new THREE.BufferAttribute(knot(count, r), 3));
    const rnd = new Float32Array(count);
    for (let i = 0; i < count; i++) rnd[i] = r();
    g.setAttribute("aRandom", new THREE.BufferAttribute(rnd, 1));
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: 58 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: 0 },
      uColorA: { value: new THREE.Color("#f8f8f8") },
      uColorB: { value: new THREE.Color("#ff2743") },
    }),
    [],
  );

  const state = useRef({ morph: 0, x: 0, y: 0, scale: 1, opacity: 0, rx: 0, ry: 0 });

  useFrame((s, dt) => {
    const d = Math.min(dt, 1 / 30);
    const st = state.current;
    const k = 1 - Math.pow(0.0025, d); // smorzamento indipendente dal frame-rate
    const ks = 1 - Math.pow(0.04, d);

    st.morph += (sceneTarget.morph - st.morph) * ks;
    const tx = isNarrow ? sceneTarget.mx ?? 0 : sceneTarget.x * (viewport.width / 10);
    const ty = isNarrow ? sceneTarget.my ?? sceneTarget.y : sceneTarget.y;
    st.x += (tx - st.x) * k;
    st.y += (ty - st.y) * k;
    st.scale += (sceneTarget.scale * (isNarrow ? 0.72 : 1) - st.scale) * k;
    const to = isNarrow ? sceneTarget.mopacity ?? sceneTarget.opacity * 0.55 : sceneTarget.opacity;
    st.opacity += (to - st.opacity) * k;

    if (mat.current) {
      const u = mat.current.uniforms;
      if (!reduced) u.uTime.value += d;
      u.uMorph.value = st.morph;
      u.uOpacity.value = st.opacity;
      u.uPixelRatio.value = s.gl.getPixelRatio();
    }
    if (group.current) {
      const g = group.current;
      g.position.set(st.x, st.y, 0);
      g.scale.setScalar(st.scale);
      // rotazione lenta + parallasse verso il puntatore
      const flat = Math.max(0, 1 - Math.abs(st.morph - 1)); // la griglia resta frontale
      st.ry += (pointer.x * 0.35 - st.ry) * k;
      st.rx += (-pointer.y * 0.25 - st.rx) * k;
      if (!reduced) g.rotation.y += d * 0.12 * (1 - flat);
      // normalizza in [-π, π] così, tornando frontale, non "riavvolge" più giri
      g.rotation.y = THREE.MathUtils.euclideanModulo(g.rotation.y + Math.PI, Math.PI * 2) - Math.PI;
      g.rotation.y *= 1 - flat * 0.06;
      g.rotation.x = st.rx * (1 - flat * 0.6) + flat * -0.12;
      g.rotation.z = st.ry * 0.15;
      g.position.x += st.ry * 0.4;
    }
  });

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function ParticleCore({ reduced }: { reduced: boolean }) {
  const count = useMemo(() => {
    if (typeof window === "undefined") return 9000;
    const w = window.innerWidth;
    const cores = navigator.hardwareConcurrency ?? 4;
    if (w < 768 || cores <= 4) return 7000;
    return 15000;
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Particles count={count} reduced={reduced} />
      </Canvas>
    </div>
  );
}

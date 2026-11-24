"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Apple-inspired luxury dark studio optical shader:
// - Anisotropic titanium/sapphire light sweep that rotates gracefully with scroll
// - Domain-warped organic silk caustics with zero polygonal seams
// - Dual-tone optical prism dispersion on the curved studio horizon rim
// - Fine triangular dithering grain to guarantee silky 10-bit-like gradients
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uRouteBias;
  uniform vec3 uAccentOverride;
  uniform float uAccentMix;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.92;
      a *= 0.5;
    }
    return v;
  }

  vec3 getScrollPalettePrimary(float s) {
    vec3 c0 = vec3(0.04, 0.20, 0.39); // Hero: Apple Studio Sapphire
    vec3 c1 = vec3(0.04, 0.27, 0.48); // Stats & Ecosystem: Electric Ice Cyan
    vec3 c2 = vec3(0.04, 0.29, 0.32); // Services & Accelerators: Emerald Teal
    vec3 c3 = vec3(0.22, 0.16, 0.11); // Case Studies & Voices: Warm Titanium Champagne
    vec3 c4 = vec3(0.06, 0.18, 0.37); // Process & Insights: Deep Indigo
    vec3 c5 = vec3(0.07, 0.33, 0.37); // Final CTA & Footer: Horizon Aquamarine

    if (s < 0.20) return mix(c0, c1, smoothstep(0.0, 0.20, s));
    if (s < 0.40) return mix(c1, c2, smoothstep(0.20, 0.40, s));
    if (s < 0.60) return mix(c2, c3, smoothstep(0.40, 0.60, s));
    if (s < 0.82) return mix(c3, c4, smoothstep(0.60, 0.82, s));
    return mix(c4, c5, smoothstep(0.82, 1.0, s));
  }

  vec3 getScrollPaletteSecondary(float s) {
    vec3 s0 = vec3(0.11, 0.43, 0.46); // Hero: subtle optical teal rim
    vec3 s1 = vec3(0.17, 0.50, 0.70); // Ecosystem: crisp studio cyan
    vec3 s2 = vec3(0.12, 0.48, 0.44); // Services: luminous mint-teal
    vec3 s3 = vec3(0.44, 0.32, 0.20); // Case Studies: champagne specular
    vec3 s4 = vec3(0.15, 0.38, 0.60); // Process: sapphire sheen
    vec3 s5 = vec3(0.54, 0.84, 0.80); // Footer: pearlescent silver-teal horizon

    if (s < 0.20) return mix(s0, s1, smoothstep(0.0, 0.20, s));
    if (s < 0.40) return mix(s1, s2, smoothstep(0.20, 0.40, s));
    if (s < 0.60) return mix(s2, s3, smoothstep(0.40, 0.60, s));
    if (s < 0.82) return mix(s3, s4, smoothstep(0.60, 0.82, s));
    return mix(s4, s5, smoothstep(0.82, 1.0, s));
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 ptr = uPointer * 0.10;
    float scrollT = clamp(uScroll + uRouteBias * 0.22, 0.0, 1.0);
    float t = uTime * 0.22;

    // Deep velvet obsidian base
    vec3 baseObsidian = vec3(0.011, 0.015, 0.028);
    vec3 deepMidnight = vec3(0.019, 0.032, 0.062);
    vec3 col = mix(baseObsidian, deepMidnight, smoothstep(-0.65, 0.65, p.y + sin(scrollT * 3.14159 + t * 0.35) * 0.25));

    // Rotating anisotropic studio light sweep (like tilting brushed titanium)
    float sweepAngle = scrollT * 2.4 + t * 0.32 + ptr.x * 0.42;
    vec2 dir = vec2(cos(sweepAngle), sin(sweepAngle));
    float sweepBand = exp(-pow(dot(p - vec2(ptr.x * 0.6 + sin(t * 0.4) * 0.16, 0.1 - scrollT * 0.2 + cos(t * 0.3) * 0.1), dir) * 1.4, 2.0));

    // Secondary drifting volumetric light shaft
    float shaftAngle = -0.65 + sin(t * 0.24) * 0.28 + scrollT * 1.1;
    vec2 shaftDir = vec2(cos(shaftAngle), sin(shaftAngle));
    float lightShaft = exp(-pow(dot(p - vec2(cos(t * 0.28) * 0.38, sin(t * 0.22) * 0.22), shaftDir) * 1.85, 2.0));

    // Layer 1: Primary domain-warped organic silk fog currents
    vec2 q = vec2(
      fbm(p * 1.15 + vec2(t * 0.58, -scrollT * 1.35 + t * 0.18) + ptr),
      fbm(p * 1.15 + vec2(-t * 0.46 + 3.1, scrollT * 1.05 - t * 0.22) - ptr * 0.55)
    );
    float f = fbm(p * 1.32 + q * 1.58 + vec2(t * 0.24, -t * 0.19));

    // Layer 2: Counter-drifting near-field volumetric mist plumes
    vec2 qNear = vec2(
      fbm(p * 0.82 + vec2(-t * 0.52 + 5.2, t * 0.34 - scrollT * 0.95) + ptr * 1.25),
      fbm(p * 0.88 + vec2(t * 0.41, -t * 0.31 + 1.7) - ptr * 0.8)
    );
    float mistNear = fbm(p * 0.95 + qNear * 1.35 + vec2(-t * 0.32, t * 0.26));

    float ribbon = smoothstep(0.28, 0.84, f);
    float mistVeil = smoothstep(0.36, 0.88, mistNear);
    float specularFold = pow(max(0.0, 1.0 - abs(f - 0.54) * 4.2), 2.4);

    vec3 primaryTone = getScrollPalettePrimary(scrollT);
    vec3 secondaryTone = getScrollPaletteSecondary(scrollT);

    primaryTone = mix(primaryTone, uAccentOverride * 0.48, uAccentMix * 0.62);
    secondaryTone = mix(secondaryTone, uAccentOverride * 0.78, uAccentMix * 0.62);

    col += primaryTone * ribbon * 0.42;
    col += mix(primaryTone, secondaryTone, 0.35) * mistVeil * 0.24;
    col += secondaryTone * specularFold * 0.30;
    col += mix(primaryTone, secondaryTone, 0.55) * sweepBand * 0.16;
    col += secondaryTone * lightShaft * 0.11;

    // Soft breathing studio key spotlight behind focal zone
    vec2 lightCenter = vec2(
      0.24 * aspect + ptr.x * 0.55 + sin(t * 0.42) * 0.14,
      0.20 - scrollT * 0.22 + ptr.y * 0.35 + cos(t * 0.34) * 0.10
    );
    float studioGlow = exp(-dot(p - lightCenter, p - lightCenter) * 1.42);
    col += secondaryTone * studioGlow * (0.20 + 0.04 * sin(t * 0.7));

    // Curved optical studio horizon with subtle chromatic prism rim near footer
    float horizonStrength = mix(0.24, 0.94, smoothstep(0.70, 1.0, uScroll));
    float heroHorizon = (1.0 - smoothstep(0.0, 0.24, uScroll)) * 0.38;
    float arcPower = max(heroHorizon, horizonStrength);

    vec2 arcCenter = vec2(0.0, -2.04 + smoothstep(0.72, 1.0, uScroll) * 0.32);
    float distToArc = length((p - arcCenter) * vec2(0.66, 1.0));
    float arcRimC = exp(-pow((distToArc - 1.565) * 10.5, 2.0));
    float arcRimB = exp(-pow((distToArc - 1.555) * 9.5, 2.0));
    float arcHalo = exp(-pow((distToArc - 1.54) * 3.3, 2.0));

    vec3 prismRim = vec3(
      arcRimC * 0.72,
      arcRimB * 0.94,
      arcRimB * 0.96
    );
    col += mix(primaryTone, prismRim, 0.65) * arcPower * 0.44;
    col += secondaryTone * arcHalo * arcPower * 0.20;

    // Studio edge vignette
    float vig = smoothstep(1.34, 0.18, length(p * vec2(0.74, 0.92)));
    col *= mix(0.50, 1.0, vig);

    // Fine triangular film grain dithering
    float g1 = hash(gl_FragCoord.xy + fract(uTime * 19.1));
    float g2 = hash(gl_FragCoord.xy + vec2(17.0, 31.0) + fract(uTime * 13.7));
    col += (g1 - g2) * 0.010;

    gl_FragColor = vec4(max(col, 0.0), 1.0);
  }
`;

const PILLAR_COLORS: Record<string, [number, number, number]> = {
  "Customer Experience": [0.13, 0.83, 0.93],
  "Enterprise Management": [0.38, 0.65, 0.98],
  "People and Workforce": [0.37, 0.92, 0.83],
  "Procurement and Supply Chain": [0.20, 0.83, 0.60],
  "Data, AI and Integration": [0.22, 0.74, 0.97],
};

function createMicroDustTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.32, "rgba(220,242,255,0.45)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export function StudioShaderBackground({
  scrollProgressRef,
  pointerRef,
  routeTone,
  hoveredPillar,
  highQuality,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  routeTone: string;
  hoveredPillar: string | null;
  highQuality: boolean;
}) {
  const { size } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const dustFarRef = useRef<THREE.Points>(null);
  const dustMidRef = useRef<THREE.Points>(null);
  const dustNearRef = useRef<THREE.Points>(null);

  const smoothScroll = useRef(0);
  const smoothPtr = useRef(new THREE.Vector2(0, 0));
  const smoothAccent = useRef(new THREE.Color(0.22, 0.74, 0.97));
  const smoothAccentMix = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1440, 900) },
      uRouteBias: { value: 0 },
      uAccentOverride: { value: new THREE.Color(0.22, 0.74, 0.97) },
      uAccentMix: { value: 0 },
    }),
    []
  );

  const dustTex = useMemo(() => createMicroDustTexture(), []);

  const farPositions = useMemo(() => {
    const count = highQuality ? 160 : 75;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 19;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 13;
      arr[i * 3 + 2] = -5 - (s3 - Math.floor(s3)) * 8;
    }
    return arr;
  }, [highQuality]);

  const midPositions = useMemo(() => {
    const count = highQuality ? 80 : 32;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 21.17 + 3) * 43758.5453;
      const s2 = Math.sin(i * 54.81 + 7) * 43758.5453;
      const s3 = Math.sin(i * 33.91 + 1) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 16;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 11;
      arr[i * 3 + 2] = -1.5 - (s3 - Math.floor(s3)) * 3.5;
    }
    return arr;
  }, [highQuality]);

  const nearPositions = useMemo(() => {
    const count = highQuality ? 44 : 18;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 31.41 + 9) * 43758.5453;
      const s2 = Math.sin(i * 63.17 + 4) * 43758.5453;
      const s3 = Math.sin(i * 19.73 + 2) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 14;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 10;
      arr[i * 3 + 2] = 0.8 - (s3 - Math.floor(s3)) * 2.5;
    }
    return arr;
  }, [highQuality]);

  const routeBiasTarget =
    routeTone === "services"
      ? 1.5
      : routeTone === "solutions"
        ? 0.9
        : routeTone === "case-study"
          ? 2.4
          : routeTone === "about"
            ? 3.1
            : routeTone === "enquiry"
              ? 0.6
              : 0;

  useFrame(({ clock }) => {
    const targetScroll = scrollProgressRef.current;
    smoothScroll.current = THREE.MathUtils.lerp(smoothScroll.current, targetScroll, 0.085);
    smoothPtr.current.x = THREE.MathUtils.lerp(smoothPtr.current.x, pointerRef.current.x, 0.055);
    smoothPtr.current.y = THREE.MathUtils.lerp(smoothPtr.current.y, pointerRef.current.y, 0.055);

    const targetMix = hoveredPillar ? 1 : 0;
    smoothAccentMix.current = THREE.MathUtils.lerp(smoothAccentMix.current, targetMix, 0.08);
    if (hoveredPillar && PILLAR_COLORS[hoveredPillar]) {
      const [r, g, b] = PILLAR_COLORS[hoveredPillar];
      smoothAccent.current.lerp(new THREE.Color(r, g, b), 0.1);
    }

    const elapsed = clock.getElapsedTime();

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = elapsed;
      matRef.current.uniforms.uScroll.value = smoothScroll.current;
      matRef.current.uniforms.uPointer.value.copy(smoothPtr.current);
      matRef.current.uniforms.uResolution.value.set(size.width, size.height);
      matRef.current.uniforms.uRouteBias.value = routeBiasTarget;
      matRef.current.uniforms.uAccentOverride.value.copy(smoothAccent.current);
      matRef.current.uniforms.uAccentMix.value = smoothAccentMix.current;
    }

    if (dustFarRef.current) {
      dustFarRef.current.position.y =
        smoothScroll.current * 1.6 + Math.sin(elapsed * 0.14) * 0.22;
      dustFarRef.current.position.x =
        -smoothPtr.current.x * 0.16 + Math.cos(elapsed * 0.11) * 0.28;
      dustFarRef.current.rotation.z = elapsed * 0.012;
    }
    if (dustMidRef.current) {
      dustMidRef.current.position.y =
        smoothScroll.current * 2.9 + Math.cos(elapsed * 0.2) * 0.32;
      dustMidRef.current.position.x =
        -smoothPtr.current.x * 0.28 + Math.sin(elapsed * 0.17) * 0.42;
      dustMidRef.current.rotation.z = -elapsed * 0.02;
    }
    if (dustNearRef.current) {
      dustNearRef.current.position.y =
        smoothScroll.current * 4.6 + Math.sin(elapsed * 0.28 + 1.2) * 0.44;
      dustNearRef.current.position.x =
        -smoothPtr.current.x * 0.48 + Math.cos(elapsed * 0.24 + 0.6) * 0.58;
      dustNearRef.current.rotation.z = elapsed * 0.032;
    }
  });

  return (
    <>
      <mesh frustumCulled={false} renderOrder={-10}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      <points ref={dustFarRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[farPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={dustTex}
          color="#dbeafe"
          size={0.036}
          transparent
          opacity={0.25}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <points ref={dustMidRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[midPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={dustTex}
          color="#99f6e4"
          size={0.055}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <points ref={dustNearRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nearPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={dustTex}
          color="#bae6fd"
          size={0.082}
          transparent
          opacity={0.13}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  );
}

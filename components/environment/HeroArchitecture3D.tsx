"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PILLAR_SPECS = [
  {
    category: "Customer Experience",
    pos: [-1.18, 0.05, 0.35] as [number, number, number],
    size: [0.34, 1.55, 0.34] as [number, number, number],
    color: "#22d3ee",
  },
  {
    category: "Enterprise Management",
    pos: [-0.54, 0.32, -0.18] as [number, number, number],
    size: [0.42, 2.25, 0.42] as [number, number, number],
    color: "#60a5fa",
  },
  {
    category: "Data, AI and Integration",
    pos: [0.18, 0.52, 0.05] as [number, number, number],
    size: [0.46, 2.72, 0.46] as [number, number, number],
    color: "#38bdf8",
  },
  {
    category: "People and Workforce",
    pos: [0.88, 0.2, 0.32] as [number, number, number],
    size: [0.36, 1.88, 0.36] as [number, number, number],
    color: "#5eead4",
  },
  {
    category: "Procurement and Supply Chain",
    pos: [1.46, -0.04, -0.22] as [number, number, number],
    size: [0.32, 1.38, 0.32] as [number, number, number],
    color: "#34d399",
  },
];

export function HeroArchitecture3D({
  scrollProgressRef,
  pointerRef,
  hoveredPillar,
  visible,
  highQuality,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  hoveredPillar: string | null;
  visible: boolean;
  highQuality: boolean;
}) {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const monolithRefs = useRef<(THREE.Group | null)[]>([]);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const smoothScroll = useRef(0);
  const smoothPtr = useRef(new THREE.Vector2(0, 0));

  // Build glowing architectural curves connecting the 5 monoliths
  const conduitCurves = useMemo(() => {
    const pairs = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 2],
      [1, 3],
    ];
    return pairs.map(([a, b]) => {
      const pA = new THREE.Vector3(...PILLAR_SPECS[a].pos);
      const pB = new THREE.Vector3(...PILLAR_SPECS[b].pos);
      pA.y += PILLAR_SPECS[a].size[1] * 0.18;
      pB.y += PILLAR_SPECS[b].size[1] * 0.18;
      const mid = pA.clone().lerp(pB, 0.5);
      mid.y += 0.38;
      mid.z += 0.16;
      return new THREE.CatmullRomCurve3([pA, mid, pB]);
    });
  }, []);

  const tubeGeometries = useMemo(
    () =>
      conduitCurves.map(
        (curve) => new THREE.TubeGeometry(curve, highQuality ? 32 : 18, 0.0085, 8, false)
      ),
    [conduitCurves, highQuality]
  );

  // Responsive placement: on desktop bias toward right spatial zone; on mobile center gently & subtly recede
  const isCompact = viewport.width < 6.2;
  const baseX = isCompact ? 0.35 : viewport.width * 0.21;
  const baseY = isCompact ? -0.55 : -0.22;
  const baseScale = isCompact ? 0.68 : 0.92;

  useFrame(({ clock }) => {
    if (!rootRef.current) return;
    if (!visible) {
      rootRef.current.visible = false;
      return;
    }

    const s = THREE.MathUtils.lerp(smoothScroll.current, scrollProgressRef.current, 0.09);
    smoothScroll.current = s;
    smoothPtr.current.x = THREE.MathUtils.lerp(smoothPtr.current.x, pointerRef.current.x, 0.06);
    smoothPtr.current.y = THREE.MathUtils.lerp(smoothPtr.current.y, pointerRef.current.y, 0.06);

    // Hero departure window: 0 -> 0.19
    const heroOut = THREE.MathUtils.smoothstep(s, 0.0, 0.19);
    rootRef.current.visible = heroOut < 0.995;
    if (!rootRef.current.visible) return;

    const t = clock.getElapsedTime();
    const fadeScale = 1 - heroOut * 0.36;

    rootRef.current.position.set(
      baseX - smoothPtr.current.x * 0.24 - heroOut * 0.7,
      baseY - smoothPtr.current.y * 0.14 + heroOut * 1.45,
      -1.15 - heroOut * 4.5
    );
    rootRef.current.rotation.set(
      0.14 + smoothPtr.current.y * 0.06 - heroOut * 0.18,
      -0.38 + smoothPtr.current.x * 0.14 + heroOut * 0.55 + Math.sin(t * 0.18) * 0.04,
      0.02
    );
    rootRef.current.scale.setScalar(baseScale * fadeScale);

    // Individual pillar hover elevation & subtle organic breathing
    PILLAR_SPECS.forEach((spec, idx) => {
      const grp = monolithRefs.current[idx];
      if (!grp) return;
      const isHovered = hoveredPillar === spec.category;
      const targetY =
        spec.pos[1] +
        (isHovered ? 0.24 : 0) +
        Math.sin(t * 0.9 + idx * 1.1) * 0.025;
      grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetY, 0.1);
    });

    // Orbital precision rings
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.08;
      ring1Ref.current.rotation.x = Math.PI * 0.42 + Math.sin(t * 0.22) * 0.04;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.06;
      ring2Ref.current.rotation.y = t * 0.04;
    }

    // Animated light pulses travelling along optical conduits
    conduitCurves.forEach((curve, idx) => {
      const pulse = pulseRefs.current[idx];
      if (!pulse) return;
      const u = (t * (0.24 + idx * 0.03) + idx * 0.27) % 1;
      const pt = curve.getPointAt(u);
      pulse.position.copy(pt);
    });
  });

  return (
    <group ref={rootRef} visible={visible}>
      {/* Studio key + cyan/teal rim lighting */}
      <ambientLight intensity={0.35} color="#b7d2f2" />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#e6f2ff" />
      <pointLight position={[-3, 2.5, 2.5]} intensity={2.4} distance={9} color="#38bdf8" />
      <pointLight position={[3, -1.5, 2]} intensity={1.8} distance={8} color="#2dd4bf" />

      {/* Base architectural plinth & subtle horizon ring */}
      <mesh position={[0.1, -0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.35, 2.55, 64]} />
        <meshStandardMaterial
          color="#0a1220"
          metalness={0.85}
          roughness={0.28}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh position={[0.1, -0.94, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.92, 1.945, 72]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.32} />
      </mesh>

      {/* 5 Brushed Titanium & Frosted Optical Glass Enterprise Monoliths */}
      {PILLAR_SPECS.map((spec, idx) => {
        const isHovered = hoveredPillar === spec.category;
        const [w, h, d] = spec.size;
        return (
          <group
            key={spec.category}
            ref={(el) => {
              monolithRefs.current[idx] = el;
            }}
            position={spec.pos}
          >
            {/* Stepped architectural terrace base */}
            <mesh position={[0, -h * 0.5 - 0.06, 0]}>
              <boxGeometry args={[w * 1.24, 0.1, d * 1.24]} />
              <meshStandardMaterial color="#0b1322" metalness={0.88} roughness={0.28} />
            </mesh>

            {/* Primary brushed-titanium monolith body */}
            <mesh>
              <boxGeometry args={[w, h, d]} />
              <meshPhysicalMaterial
                color={isHovered ? "#13243e" : "#0b1424"}
                metalness={0.78}
                roughness={0.22}
                clearcoat={0.8}
                clearcoatRoughness={0.18}
              />
            </mesh>

            {/* Inner translucent optical core terrace */}
            <mesh position={[0, h * 0.18, d * 0.36]}>
              <boxGeometry args={[w * 0.68, h * 0.56, 0.04]} />
              <meshPhysicalMaterial
                color={spec.color}
                emissive={spec.color}
                emissiveIntensity={isHovered ? 0.55 : 0.14}
                metalness={0.2}
                roughness={0.15}
                transparent
                opacity={isHovered ? 0.55 : 0.25}
              />
            </mesh>

            {/* Top precision luminous rim bevel */}
            <mesh position={[0, h * 0.5 + 0.014, 0]}>
              <boxGeometry args={[w * 0.94, 0.022, d * 0.94]} />
              <meshBasicMaterial
                color={spec.color}
                transparent
                opacity={isHovered ? 0.95 : 0.55}
              />
            </mesh>

            {/* Vertical optical edge filament */}
            <mesh position={[w * 0.5 + 0.008, 0, d * 0.5]}>
              <boxGeometry args={[0.012, h * 0.88, 0.012]} />
              <meshBasicMaterial
                color={spec.color}
                transparent
                opacity={isHovered ? 0.95 : 0.42}
              />
            </mesh>
          </group>
        );
      })}

      {/* Optical Data-Flow Conduits & Travelling Light Pulses */}
      {tubeGeometries.map((geo, idx) => (
        <group key={idx}>
          <mesh geometry={geo}>
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
          </mesh>
          <mesh
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial color="#a5f3fc" />
          </mesh>
        </group>
      ))}

      {/* Orbital Precision Hardware Rings */}
      <mesh ref={ring1Ref} position={[0.15, 0.22, 0]} rotation={[Math.PI * 0.42, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.008, 12, highQuality ? 110 : 64]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.34} />
      </mesh>
      <mesh ref={ring2Ref} position={[0.15, 0.28, 0]} rotation={[Math.PI * 0.56, -0.35, 0]}>
        <torusGeometry args={[2.55, 0.006, 12, highQuality ? 110 : 64]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

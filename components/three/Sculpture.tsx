"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";

/**
 * "Orbit" sculpture: two interlocked chrome rings guard a glass crystal
 * with a small electric-blue core. Low-poly enough to stay fast.
 */
export function Sculpture({ animate }: { animate: boolean }) {
  const root = useRef<Group>(null);
  const ringA = useRef<Group>(null);
  const ringB = useRef<Group>(null);

  useFrame((state, dt) => {
    if (!animate || !root.current) return;
    const px = MathUtils.clamp(state.pointer.x, -1, 1);
    const py = MathUtils.clamp(state.pointer.y, -1, 1);
    // Mouse-responsive tilt with damping (parallax feel)
    root.current.rotation.y = MathUtils.damp(root.current.rotation.y, px * 0.55, 3, dt);
    root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -py * 0.3, 3, dt);
    root.current.position.x = MathUtils.damp(root.current.position.x, px * 0.18, 3, dt);
    // Scroll-linked spin: the sculpture turns as the page moves
    root.current.rotation.z = MathUtils.damp(root.current.rotation.z, window.scrollY * 0.0012, 4, dt);
    if (ringA.current) ringA.current.rotation.z += dt * 0.18;
    if (ringB.current) ringB.current.rotation.x += dt * 0.24;
  });

  return (
    <group ref={root} rotation={[0.35, -0.45, 0]}>
      <group ref={ringA}>
        <mesh>
          <torusGeometry args={[1.35, 0.3, 64, 128]} />
          <meshStandardMaterial color="#eceef2" metalness={1} roughness={0.06} envMapIntensity={1.4} />
        </mesh>
      </group>
      <group ref={ringB} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.98, 0.2, 48, 96]} />
          <meshStandardMaterial color="#bfc4cc" metalness={1} roughness={0.12} envMapIntensity={1.3} />
        </mesh>
      </group>
      <mesh>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshPhysicalMaterial color="#e3ebff" transmission={1} thickness={0.8} roughness={0.05} ior={1.45} envMapIntensity={1.2} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshBasicMaterial color="#dfe3ea" toneMapped={false} />
      </mesh>
    </group>
  );
}

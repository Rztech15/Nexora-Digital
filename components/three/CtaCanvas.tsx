"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import type { Mesh } from "three";

function Knot() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => { if (ref.current) { ref.current.rotation.x += dt * 0.25; ref.current.rotation.y += dt * 0.35; } });
  return (
    <Float speed={1.2} floatIntensity={0.7} rotationIntensity={0.2}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[0.8, 0.26, 160, 20]} />
        <meshStandardMaterial color="#eceef2" metalness={1} roughness={0.08} envMapIntensity={1.5} />
      </mesh>
    </Float>
  );
}

/** Chrome torus knot for the closing call-to-action. Only mounted on larger screens. */
export default function CtaCanvas({ animate }: { animate: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.2], fov: 35 }} gl={{ alpha: true, antialias: true }} frameloop={animate ? "always" : "demand"}>
      <pointLight position={[2, 1, 3]} color="#dfe3ea" intensity={20} distance={8} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -4]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-4, 0, 0]} scale={[3, 5, 1]} />
        <Lightformer form="circle" color="#dfe3ea" intensity={3} position={[3, -2, 2]} scale={3} />
      </Environment>
      <Knot />
    </Canvas>
  );
}

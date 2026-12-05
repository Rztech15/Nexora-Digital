"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { Sculpture } from "./Sculpture";

/** Default export so it can be loaded with next/dynamic. */
export default function HeroCanvas({ animate }: { animate: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.4], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      frameloop={animate ? "always" : "demand"}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[-2.5, -1.5, 2.5]} color="#dfe3ea" intensity={14} distance={9} />
      {/* Procedural studio lighting: no external HDR download */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -5]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, -1]} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={2} position={[5, -1, -2]} scale={[4, 6, 1]} />
        <Lightformer form="circle" color="#dfe3ea" intensity={2} position={[0, -3, 2]} scale={4} />
      </Environment>
      <Float speed={animate ? 1.1 : 0} rotationIntensity={0.15} floatIntensity={0.6}>
        <Sculpture animate={animate} />
      </Float>
      <ContactShadows position={[0, -2.1, 0]} opacity={0.22} scale={9} blur={2.8} far={4} />
    </Canvas>
  );
}

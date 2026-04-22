"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sphere, Stars } from "@react-three/drei";

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight intensity={2.2} position={[5, 3, 5]} />
        <Stars radius={120} depth={40} count={3500} factor={4} saturation={0} fade />
        <Float speed={1.3} rotationIntensity={0.5} floatIntensity={1.2}>
          <group>
            <Sphere args={[1.2, 64, 64]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#1d4ed8" metalness={0.4} roughness={0.2} />
            </Sphere>
            <mesh position={[0, 0, 0]}>
              <coneGeometry args={[0.2, 4, 12]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
          </group>
        </Float>
        <OrbitControls autoRotate autoRotateSpeed={0.6} enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  );
}

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function CyberDevMascot() {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Head follows cursor smoothly
    if (headRef.current) {
      const targetY = state.pointer.x * 0.5;
      const targetX = -state.pointer.y * 0.3;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetX, 0.08);
    }
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, state.pointer.x * 0.18, 0.05);
    }
    // Periodic cute blink
    const blink = Math.sin(t * 1.9) > 0.96 ? 0.15 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, blink, 0.35);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, blink, 0.35);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.35;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.05, 0]} scale={1.15}>
      <Float speed={2.2} rotationIntensity={0.15} floatIntensity={0.45}>
        {/* Backlit Orbital Ring */}
        <mesh ref={ringRef} position={[0, 0.2, -0.8]}>
          <torusGeometry args={[1.45, 0.022, 16, 100]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.5} toneMapped={false} />
        </mesh>

        {/* HEAD GROUP */}
        <group ref={headRef} position={[0, 0.65, 0]}>
          {/* Outer Helmet */}
          <RoundedBox args={[1.22, 0.96, 1.05]} radius={0.28} smoothness={4}>
            <meshPhysicalMaterial
              color="#0f172a"
              metalness={0.65}
              roughness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </RoundedBox>

          {/* Dark Glossy Visor */}
          <RoundedBox args={[0.98, 0.56, 0.16]} radius={0.14} smoothness={4} position={[0, 0.02, 0.48]}>
            <meshPhysicalMaterial color="#020617" metalness={0.9} roughness={0.08} clearcoat={1} />
          </RoundedBox>

          {/* Glowing Cyan Eyes */}
          <mesh ref={leftEyeRef} position={[-0.22, 0.04, 0.57]}>
            <capsuleGeometry args={[0.075, 0.1, 8, 16]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.2} toneMapped={false} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.22, 0.04, 0.57]}>
            <capsuleGeometry args={[0.075, 0.1, 8, 16]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.2} toneMapped={false} />
          </mesh>

          {/* Headphones / Ear Pods */}
          <mesh position={[-0.66, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
            <meshStandardMaterial color="#6366f1" emissive="#4f46e5" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.66, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
            <meshStandardMaterial color="#6366f1" emissive="#4f46e5" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Top Antenna */}
          <mesh position={[0, 0.58, 0]}>
            <cylinderGeometry args={[0.03, 0.04, 0.24, 12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2} toneMapped={false} />
          </mesh>
        </group>

        {/* BODY / TORSO */}
        <group position={[0, -0.25, 0]}>
          <RoundedBox args={[0.88, 0.78, 0.66]} radius={0.22} smoothness={4}>
            <meshPhysicalMaterial color="#1e293b" metalness={0.5} roughness={0.3} clearcoat={0.6} />
          </RoundedBox>
          {/* Glowing Chest Core */}
          <mesh position={[0, 0.06, 0.34]}>
            <octahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.8} toneMapped={false} />
          </mesh>
        </group>

        {/* FLOATING HANDS + HOLOGRAM LAPTOP */}
        <mesh position={[-0.56, -0.22, 0.36]}>
          <sphereGeometry args={[0.14, 20, 20]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.7} metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0.56, -0.22, 0.36]}>
          <sphereGeometry args={[0.14, 20, 20]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.7} metalness={0.6} roughness={0.25} />
        </mesh>

        {/* Mini Holographic Laptop Base + Screen */}
        <group position={[0, -0.45, 0.58]} rotation={[0.15, 0, 0]}>
          <RoundedBox args={[0.72, 0.05, 0.45]} radius={0.02} smoothness={2}>
            <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.44, 0.03]} radius={0.02} smoothness={2} position={[0, 0.22, -0.2]} rotation={[-0.25, 0, 0]}>
            <meshStandardMaterial color="#0f172a" emissive="#0284c7" emissiveIntensity={0.7} metalness={0.8} roughness={0.15} />
          </RoundedBox>
        </group>
      </Float>
    </group>
  );
}

export default function Mascot3DStage() {
  return (
    <div className="w-full h-64 sm:h-80 lg:h-full min-h-[256px] relative bg-gradient-to-br from-slate-100 via-sky-50 to-indigo-50 dark:bg-none dark:bg-[#050812] overflow-hidden transition-colors">
      <div
        className="absolute inset-0 opacity-25 dark:opacity-30 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle at center, #22d3ee, transparent 70%)' }}
      />
      <Canvas camera={{ position: [0, 0.05, 4.35], fov: 46 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#38bdf8" />
        <directionalLight position={[-5, -2, 3]} intensity={1.6} color="#818cf8" />
        <pointLight position={[0, 0.5, 2.5]} intensity={1.8} color="#22d3ee" distance={8} />
        <Sparkles count={40} scale={[5, 4, 3]} size={2} speed={0.45} color="#38bdf8" />
        <CyberDevMascot />
      </Canvas>
    </div>
  );
}

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function NeuralCore() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Smooth mouse parallax
      const targetX = state.pointer.x * 0.45;
      const targetY = state.pointer.y * 0.3;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.05);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x += delta * 0.2;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.22;
      wireRef.current.rotation.z += delta * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.5;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.6) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.42;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.5) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.38;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, 0, 0]}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Inner glowing iridescent core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshPhysicalMaterial
            color="#0ea5e9"
            emissive="#1e1b4b"
            emissiveIntensity={0.6}
            roughness={0.12}
            metalness={0.85}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={1}
            iridescenceIOR={1.6}
            flatShading
          />
        </mesh>

        {/* Outer wireframe cage */}
        <mesh ref={wireRef} scale={1.48}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Orbital Ring 1 - Software Engineer (Cyan) */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.025, 16, 120]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        {/* Orbital Ring 2 - Graphic & Broadcast Designer (Violet) */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.75, 0.022, 16, 120]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>

        {/* Orbital Ring 3 - Video & Motion Editor (Rose) */}
        <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -0.4, 0]}>
          <torusGeometry args={[3.15, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#f43f5e"
            emissive="#f43f5e"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>

        {/* Satellite 1: Code Cube */}
        <Float speed={3} floatIntensity={1.2}>
          <mesh position={[2.35, 0.8, 0.6]} rotation={[0.5, 0.5, 0]}>
            <boxGeometry args={[0.36, 0.36, 0.36]} />
            <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={1.2} metalness={0.8} roughness={0.2} />
          </mesh>
        </Float>

        {/* Satellite 2: Design Crystal */}
        <Float speed={2.6} floatIntensity={1.4}>
          <mesh position={[-2.2, -0.9, 1.1]}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color="#c084fc" emissive="#9333ea" emissiveIntensity={1.2} metalness={0.8} roughness={0.15} />
          </mesh>
        </Float>

        {/* Satellite 3: Editor Knot */}
        <Float speed={2.2} floatIntensity={1}>
          <mesh position={[0.4, 2.3, -0.8]}>
            <torusKnotGeometry args={[0.22, 0.07, 64, 16]} />
            <meshStandardMaterial color="#fb7185" emissive="#e11d48" emissiveIntensity={1.2} metalness={0.7} roughness={0.2} />
          </mesh>
        </Float>
      </Float>
    </group>
  );
}

function CyberStarfield() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 18 - 3;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.08,
        0.04,
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#7dd3fc" transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

export default function HeroCanvas3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 48 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={2.2} color="#38bdf8" />
        <directionalLight position={[-6, -4, 3]} intensity={1.8} color="#a855f7" />
        <pointLight position={[2, 0, 4]} intensity={2.5} color="#f43f5e" distance={12} />

        <CyberStarfield />
        <Sparkles count={70} scale={[12, 8, 6]} size={2.2} speed={0.4} color="#38bdf8" opacity={0.55} />
        <NeuralCore />
      </Canvas>
    </div>
  );
}

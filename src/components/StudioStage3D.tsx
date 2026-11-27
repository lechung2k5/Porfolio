import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type DisciplineMode = 'engineer' | 'designer' | 'editor';

interface StageMeshProps {
  mode: DisciplineMode;
}

const MODE_COLORS: Record<DisciplineMode, { primary: string; secondary: string }> = {
  engineer: { primary: '#22d3ee', secondary: '#0284c7' },
  designer: { primary: '#a855f7', secondary: '#ec4899' },
  editor: { primary: '#f43f5e', secondary: '#f59e0b' },
};

function DisciplineArtifact({ mode }: StageMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const colors = MODE_COLORS[mode];

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.55;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.4,
      0.06,
    );
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.9}>
        {mode === 'engineer' && (
          <group>
            <mesh>
              <boxGeometry args={[1.65, 1.65, 1.65]} />
              <meshPhysicalMaterial
                color={colors.primary}
                emissive={colors.secondary}
                emissiveIntensity={0.45}
                metalness={0.85}
                roughness={0.15}
                clearcoat={1}
              />
            </mesh>
            <mesh scale={1.28}>
              <boxGeometry args={[1.65, 1.65, 1.65]} />
              <meshBasicMaterial color={colors.primary} wireframe transparent opacity={0.35} />
            </mesh>
          </group>
        )}

        {mode === 'designer' && (
          <group>
            <mesh>
              <torusKnotGeometry args={[1.05, 0.34, 140, 24]} />
              <meshPhysicalMaterial
                color={colors.primary}
                emissive={colors.secondary}
                emissiveIntensity={0.5}
                metalness={0.8}
                roughness={0.1}
                iridescence={1}
                clearcoat={1}
              />
            </mesh>
          </group>
        )}

        {mode === 'editor' && (
          <group>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[1.25, 1.25, 0.55, 6]} />
              <meshPhysicalMaterial
                color={colors.primary}
                emissive={colors.secondary}
                emissiveIntensity={0.55}
                metalness={0.85}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[1.85, 0.04, 16, 96]} />
              <meshStandardMaterial color={colors.secondary} emissive={colors.secondary} emissiveIntensity={1.6} />
            </mesh>
          </group>
        )}
      </Float>
    </group>
  );
}

export default function StudioStage3D({ mode }: StageMeshProps) {
  const colors = MODE_COLORS[mode];
  return (
    <div className="w-full h-72 md:h-96 rounded-2xl overflow-hidden relative bg-slate-950/60 border border-white/10">
      <div
        className="absolute inset-0 opacity-30 blur-3xl transition-colors duration-700 pointer-events-none"
        style={{ background: `radial-gradient(circle at center, ${colors.primary}, transparent 70%)` }}
      />
      <Canvas camera={{ position: [0, 0, 4.8], fov: 45 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 4]} intensity={2} color={colors.primary} />
        <directionalLight position={[-4, -3, 2]} intensity={1.5} color={colors.secondary} />
        <Sparkles count={40} scale={[5, 4, 4]} size={2} speed={0.5} color={colors.primary} />
        <DisciplineArtifact mode={mode} />
      </Canvas>
    </div>
  );
}

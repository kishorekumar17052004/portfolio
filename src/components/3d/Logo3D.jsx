import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial } from '@react-three/drei';

function AbstractLogoScene() {
  const groupRef = useRef(null);
  const innerHexRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const nodesGroupRef = useRef(null);
  const shieldRef = useRef(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const mouseX = state.pointer.x * 0.5;
    const mouseY = state.pointer.y * 0.5;

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.25 + mouseX;
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.15 - mouseY;
    }

    if (innerHexRef.current) {
      innerHexRef.current.rotation.z = -time * 0.4;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.6;
      ring1Ref.current.rotation.y = time * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -time * 0.4;
      ring2Ref.current.rotation.z = time * 0.5;
    }

    if (nodesGroupRef.current) {
      nodesGroupRef.current.rotation.y = -time * 0.3;
    }
  });

  return (
    <group ref={groupRef} scale={1.1}>
      {/* Central Glowing 3D Hexagon Core */}
      <mesh ref={innerHexRef}>
        <cylinderGeometry args={[1, 1, 0.3, 6]} />
        <MeshWobbleMaterial
          color="#6366F1"
          emissive="#4338CA"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
          factor={0.1}
          speed={1.5}
          wireframe={false}
        />
      </mesh>

      {/* Hexagon Wireframe Border (Developer Workflow) */}
      <mesh scale={1.15}>
        <cylinderGeometry args={[1, 1, 0.35, 6]} />
        <meshStandardMaterial
          color="#38BDF8"
          wireframe
          emissive="#38BDF8"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Cyber Shield Outer Prism */}
      <mesh ref={shieldRef} scale={1.6}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#818CF8"
          transparent
          opacity={0.25}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
          wireframe
        />
      </mesh>

      {/* Orbit Ring 1 (Sky Blue) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.0, 0.04, 16, 100]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Orbit Ring 2 (Indigo) */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.3, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#818CF8"
          emissive="#6366F1"
          emissiveIntensity={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Neural Nodes Orbiting around the core */}
      <group ref={nodesGroupRef}>
        {[0, 60, 120, 180, 240, 300].map((angle, idx) => {
          const rad = (angle * Math.PI) / 180;
          const r = 2.0;
          const x = Math.cos(rad) * r;
          const z = Math.sin(rad) * r;
          return (
            <mesh key={idx} position={[x, (idx % 2 === 0 ? 0.4 : -0.4), z]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#38BDF8" : "#818CF8"}
                emissive={idx % 2 === 0 ? "#0284C7" : "#6366F1"}
                emissiveIntensity={1.2}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export function Logo3D({ className = "w-48 h-48" }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsReady(!mediaQuery.matches);
    update();

    mediaQuery.addEventListener?.('change', update);
    return () => mediaQuery.removeEventListener?.('change', update);
  }, []);

  const pixelRatio = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;

  return (
    <div className={`relative ${className}`}>
      {isReady ? (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={pixelRatio}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#7C3AED" />
          <pointLight position={[-10, -10, -5]} intensity={1.2} color="#06B6D4" />
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <AbstractLogoScene />
          </Float>
        </Canvas>
      ) : (
        <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500/10 to-sky-500/10" />
      )}
    </div>
  );
}

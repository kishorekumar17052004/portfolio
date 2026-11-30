import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_COUNT = 1600;
const SHARD_COUNT = 26;

function StarfieldConstellation({ pointerRef, scrollProgress, reducedMotion }) {
  const pointsRef = useRef(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    const indigo = new THREE.Color('#6366F1');
    const sky = new THREE.Color('#38BDF8');
    const slate = new THREE.Color('#CBD5E1');

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const radius = 5 + Math.random() * 19;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 28;

      positions[i3] = Math.cos(theta) * radius;
      positions[i3 + 1] = y;
      positions[i3 + 2] = Math.sin(theta) * radius - 6;

      const pick = i % 10;
      const col = pick < 4 ? indigo : pick < 7 ? sky : slate;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    const clampedDelta = Math.min(delta, 0.05);
    const scroll = scrollProgress ? scrollProgress.get() : 0;

    pointsRef.current.rotation.y += clampedDelta * 0.025;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointerRef.current.y * 0.12 + scroll * 0.35,
      0.04
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      scroll * 4.5,
      0.06
    );
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function InstancedGeometricShards({ scrollProgress, reducedMotion }) {
  const meshRef = useRef(null);

  const { geometry, material, transforms } = useMemo(() => {
    const geo = new THREE.OctahedronGeometry(0.14, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: '#818CF8',
      emissive: '#312E81',
      emissiveIntensity: 0.5,
      roughness: 0.25,
      metalness: 0.85,
      wireframe: true,
    });

    const data = Array.from({ length: SHARD_COUNT }, (_, idx) => {
      const angle = (idx / SHARD_COUNT) * Math.PI * 2;
      const dist = 3.4 + (idx % 5) * 1.15;
      return {
        x: Math.cos(angle) * dist,
        y: ((idx % 7) - 3) * 1.45,
        z: Math.sin(angle) * dist - 4,
        scale: 0.65 + (idx % 4) * 0.35,
        speed: 0.3 + (idx % 5) * 0.15,
      };
    });

    return { geometry: geo, material: mat, transforms: data };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!meshRef.current) return;
    transforms.forEach((item, i) => {
      dummy.position.set(item.x, item.y, item.z);
      dummy.scale.setScalar(item.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;

    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [dummy, geometry, material, transforms]);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgress ? scrollProgress.get() : 0;

    for (let i = 0; i < SHARD_COUNT; i++) {
      const item = transforms[i];
      dummy.position.set(
        item.x,
        item.y + Math.sin(t * item.speed + i) * 0.28 + scroll * 2.2,
        item.z
      );
      dummy.rotation.set(t * 0.3 * item.speed, t * 0.45 * item.speed + scroll * 2, 0);
      dummy.scale.setScalar(item.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, SHARD_COUNT]} />;
}

function OrbitalCoreAssembly({ pointerRef, scrollProgress, wireframeMode, speedBoost, reducedMotion }) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const innerRingRef = useRef(null);
  const outerRingRef = useRef(null);
  const nodesRef = useRef(null);

  const nodeGeo = useMemo(() => new THREE.OctahedronGeometry(0.09, 0), []);
  const nodeMatPrimary = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#38BDF8',
        emissive: '#0284C7',
        emissiveIntensity: 1.1,
        roughness: 0.2,
        metalness: 0.8,
      }),
    []
  );
  const nodeMatSecondary = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#818CF8',
        emissive: '#4F46E5',
        emissiveIntensity: 1.0,
        roughness: 0.2,
        metalness: 0.8,
      }),
    []
  );

  useEffect(() => {
    return () => {
      nodeGeo.dispose();
      nodeMatPrimary.dispose();
      nodeMatSecondary.dispose();
    };
  }, [nodeGeo, nodeMatPrimary, nodeMatSecondary]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgress ? scrollProgress.get() : 0;
    const mult = reducedMotion ? 0 : speedBoost ? 2.1 : 1;

    // Choreographed camera-relative drift across scroll sections
    const targetX = THREE.MathUtils.lerp(2.15, -1.6, Math.sin(scroll * Math.PI));
    const targetY = THREE.MathUtils.lerp(0.15, -0.35, scroll) + pointerRef.current.y * 0.25;
    const targetZ = THREE.MathUtils.lerp(0.4, -2.6, Math.min(scroll * 1.4, 1));
    const targetScale = THREE.MathUtils.lerp(1.05, 0.82, Math.min(scroll * 1.2, 1));

    rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX + pointerRef.current.x * 0.35, 0.05);
    rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.05);
    rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, 0.05);
    rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.05));

    if (!reducedMotion) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        t * 0.16 * mult + pointerRef.current.x * 0.55 + scroll * Math.PI * 1.5,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        Math.sin(t * 0.25) * 0.14 - pointerRef.current.y * 0.35,
        0.05
      );

      if (coreRef.current) {
        coreRef.current.rotation.z -= dt * 0.32 * mult;
        coreRef.current.rotation.x += dt * 0.18 * mult;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.x += dt * 0.42 * mult;
        innerRingRef.current.rotation.y += dt * 0.25 * mult;
      }
      if (outerRingRef.current) {
        outerRingRef.current.rotation.x -= dt * 0.28 * mult;
        outerRingRef.current.rotation.z += dt * 0.36 * mult;
      }
      if (nodesRef.current) {
        nodesRef.current.rotation.y -= dt * 0.38 * mult;
      }
    }
  });

  const nodePositions = useMemo(() => {
    return [0, 60, 120, 180, 240, 300].map((angle, idx) => {
      const rad = (angle * Math.PI) / 180;
      const r = 1.95;
      return {
        pos: [Math.cos(rad) * r, idx % 2 === 0 ? 0.32 : -0.32, Math.sin(rad) * r],
        isPrimary: idx % 2 === 0,
      };
    });
  }, []);

  return (
    <group ref={rootRef} position={[2.15, 0.15, 0.4]}>
      {/* Central Faceted Polyhedral Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial
          color="#4F46E5"
          emissive="#3730A3"
          emissiveIntensity={0.65}
          roughness={0.22}
          metalness={0.85}
          wireframe={wireframeMode}
          flatShading
        />
      </mesh>

      {/* Outer Wireframe Geodesic Cage */}
      <mesh scale={1.28}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0EA5E9"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Precision Orbital Ring 1 */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.65, 0.022, 16, 96]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={0.85}
          roughness={0.15}
          metalness={0.8}
        />
      </mesh>

      {/* Precision Orbital Ring 2 */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.05, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#818CF8"
          emissive="#6366F1"
          emissiveIntensity={0.8}
          roughness={0.15}
          metalness={0.8}
        />
      </mesh>

      {/* Orbiting Data Nodes */}
      <group ref={nodesRef}>
        {nodePositions.map((node, idx) => (
          <mesh
            key={idx}
            geometry={nodeGeo}
            material={node.isPrimary ? nodeMatPrimary : nodeMatSecondary}
            position={node.pos}
          />
        ))}
      </group>
    </group>
  );
}

export function PortfolioScene3D({
  scrollProgress,
  wireframeMode = false,
  speedBoost = false,
}) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener?.('change', syncMotion);

    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      pointerRef.current.x = (touch.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(touch.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      mq.removeEventListener?.('change', syncMotion);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 48 }}
        dpr={[1, 2]}
        frameloop={isTabHidden ? 'never' : 'always'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <fogExp2 attach="fog" args={['#070A12', 0.045]} />
        <ambientLight intensity={0.45} />
        <directionalLight position={[6, 8, 6]} intensity={1.6} color="#6366F1" />
        <pointLight position={[-6, -4, 4]} intensity={1.4} color="#38BDF8" />

        <StarfieldConstellation
          pointerRef={pointerRef}
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />

        <InstancedGeometricShards
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />

        {reducedMotion ? (
          <OrbitalCoreAssembly
            pointerRef={pointerRef}
            scrollProgress={scrollProgress}
            wireframeMode={wireframeMode}
            speedBoost={speedBoost}
            reducedMotion={reducedMotion}
          />
        ) : (
          <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.35}>
            <OrbitalCoreAssembly
              pointerRef={pointerRef}
              scrollProgress={scrollProgress}
              wireframeMode={wireframeMode}
              speedBoost={speedBoost}
              reducedMotion={reducedMotion}
            />
          </Float>
        )}
      </Canvas>
    </div>
  );
}

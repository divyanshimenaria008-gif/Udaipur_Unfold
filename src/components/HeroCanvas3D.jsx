import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function LanternBoats() {
  const groupRef = useRef(null);
  const boats = useMemo(
    () => [
      { x: -2.4, y: -1.15, z: 0.6, speed: 0.12, phase: 0.2, scale: 1.0 },
      { x: 1.6, y: -1.28, z: -0.4, speed: 0.08, phase: 2.1, scale: 0.78 },
      { x: 0.25, y: -1.02, z: 1.2, speed: 0.1, phase: 4.3, scale: 0.65 },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const b = boats[i];
      child.position.x = b.x + Math.sin(t * b.speed + b.phase) * 0.65;
      child.position.y = b.y + Math.sin(t * 0.9 + b.phase) * 0.04;
      child.rotation.z = Math.sin(t * 0.7 + b.phase) * 0.03;
    });
  });

  return (
    <group ref={groupRef}>
      {boats.map((b, i) => (
        <group key={i} position={[b.x, b.y, b.z]} scale={b.scale}>
          {/* Hull silhouette */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.72, 0.08, 0.22]} />
            <meshBasicMaterial color="#121e1c" transparent opacity={0.85} />
          </mesh>
          {/* Canopy */}
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[0.38, 0.03, 0.18]} />
            <meshBasicMaterial color="#1b2b28" transparent opacity={0.85} />
          </mesh>
          {/* Warm glowing lantern */}
          <mesh position={[0, 0.08, 0.08]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color="#f5cf86" />
          </mesh>
          {/* Water reflection streak */}
          <mesh position={[0, -0.16, 0]}>
            <planeGeometry args={[0.14, 0.34]} />
            <meshBasicMaterial color="#c5a36a" transparent opacity={0.28} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function AtmosphericParticles() {
  const pointsRef = useRef(null);
  const count = 90; // Kept low for smooth performance on 8GB RAM laptops

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.3) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = Math.sin(t * 0.04) * 0.08;
    pointsRef.current.position.y = Math.sin(t * 0.18) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#e6c88d"
        size={0.045}
        transparent
        opacity={0.55}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function WaterShimmer() {
  const meshRef = useRef(null);

  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#c5a36a') },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          float wave1 = sin(vUv.y * 42.0 - uTime * 0.9 + sin(vUv.x * 9.0) * 1.6);
          float wave2 = sin(vUv.y * 78.0 + uTime * 0.5 + vUv.x * 14.0);
          float shimmer = smoothstep(0.55, 1.0, (wave1 + wave2) * 0.5);
          float fade = (1.0 - vUv.y) * smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
          gl_FragColor = vec4(uColor, shimmer * fade * 0.18);
        }
      `,
    });
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -1.9, 0]} rotation={[-Math.PI / 2.25, 0, 0]} material={shaderMat}>
      <planeGeometry args={[18, 6.2, 1, 1]} />
    </mesh>
  );
}

function CameraRig({ pointerRef }) {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const targetX = px * 0.45 + Math.sin(t * 0.16) * 0.22;
    const targetY = py * 0.18 + Math.cos(t * 0.12) * 0.08;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, -0.25, 0);
  });
  return null;
}

export default function HeroCanvas3D({ pointerRef }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <CameraRig pointerRef={pointerRef} />
      <WaterShimmer />
      <LanternBoats />
      <AtmosphericParticles />
    </Canvas>
  );
}

import React, { Component, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

class RingsErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function InterlockingRings() {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
  });

  return (
    <group ref={groupRef} rotation={[0.25, 0, 0]}>
      {/* Groom's Royal Gold Band */}
      <mesh position={[-0.42, 0, 0]} rotation={[0.45, 0.35, 0]}>
        <torusGeometry args={[0.72, 0.11, 20, 48]} />
        <meshStandardMaterial
          color="#E6BF4B"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Bride's Rose-Gold Band */}
      <mesh position={[0.42, 0, 0]} rotation={[-0.45, -0.35, 0]}>
        <torusGeometry args={[0.72, 0.1, 20, 48]} />
        <meshStandardMaterial
          color="#F4D37D"
          metalness={0.88}
          roughness={0.18}
        />
      </mesh>

      {/* Solitaire Diamond Crown */}
      <mesh position={[0.42, 0.78, 0.25]} rotation={[0.3, 0.5, 0]}>
        <octahedronGeometry args={[0.17, 0]} />
        <meshStandardMaterial
          color="#FFFDF5"
          emissive="#F5E29C"
          emissiveIntensity={0.4}
          metalness={0.35}
          roughness={0.05}
        />
      </mesh>

      {/* Central Ruby Heart Gem */}
      <mesh position={[0, -0.05, 0.15]} rotation={[0, 0.4, 0]}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color="#B91C1C"
          emissive="#7F1D1D"
          emissiveIntensity={0.35}
          metalness={0.5}
          roughness={0.12}
        />
      </mesh>
    </group>
  );
}

/**
 * Lightweight interactive 3D golden rings centerpiece (4 low-poly meshes, 60fps).
 * Guests can touch/drag on mobile or mouse-drag on desktop to rotate in 3D.
 */
export default function Couple3DCrest() {
  return (
    <div className="relative mx-auto w-44 h-36 md:w-52 md:h-40 select-none">
      {/* Radial golden halo behind rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-royal-gold/15 blur-xl"
      />
      <RingsErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
          camera={{ position: [0, 0, 4.2], fov: 40 }}
        >
          <ambientLight intensity={1.35} color="#FFF8E7" />
          <directionalLight position={[4, 5, 5]} intensity={2.1} color="#FFE08A" />
          <pointLight position={[-4, -2, 3]} intensity={1.1} color="#F472B6" />

          <InterlockingRings />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1.8}
          />
        </Canvas>
      </RingsErrorBoundary>
      <p className="pointer-events-none -mt-3 text-[9px] font-display uppercase tracking-[0.22em] text-royal-goldLight/65">
        Drag to Rotate 3D Rings
      </p>
    </div>
  );
}

import React, { Component, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

/**
 * Error boundary so WebGL-disabled environments degrade gracefully
 * without breaking the rest of the wedding invitation.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const PETAL_COUNT = 28; // + 12 Sparkles = 40 total lightweight 3D particles (60fps mobile)

function FloatingPetalsMesh({ boostUntil = 0 }) {
  const meshRef = useRef(null);
  const { viewport } = useThree();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Responsive horizontal & vertical bounds so petals cover both mobile and wide desktop seamlessly
  const halfWidth = Math.max(3.8, viewport.width * 0.58);
  const halfHeight = Math.max(5.5, viewport.height * 0.65);

  // Curved organic petal geometry
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.18, 0.25, 2, 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = (x * x * 1.4 + y * y * 0.9) * -0.45;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Precomputed normalized particle coordinates — zero GC allocations inside useFrame
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < PETAL_COUNT; i += 1) {
      arr.push({
        normX: (Math.random() - 0.5) * 2,
        normY: (Math.random() - 0.5) * 2,
        z: (Math.random() - 0.5) * 3.5,
        fallSpeed: 0.065 + Math.random() * 0.075,
        swayAmp: 0.28 + Math.random() * 0.42,
        swayFreq: 0.55 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 1.05,
        rotSpeedY: (Math.random() - 0.5) * 1.25,
        rotSpeedZ: (Math.random() - 0.5) * 0.8,
        scale: 0.78 + Math.random() * 0.65,
        isGold: i % 2 === 0,
      });
    }
    return arr;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    const gold = new THREE.Color("#E8C458");
    const rose = new THREE.Color("#C93B52");
    particles.forEach((p, idx) => {
      meshRef.current.setColorAt(idx, p.isGold ? gold : rose);
    });
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [particles]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const isBoosted = Date.now() < boostUntil;
    const speedMultiplier = isBoosted ? 2.6 : 1;

    for (let i = 0; i < PETAL_COUNT; i += 1) {
      const p = particles[i];
      p.normY -= p.fallSpeed * speedMultiplier * clampedDelta;

      if (p.normY < -1.05) {
        p.normY = 1.05;
        p.normX = (Math.random() - 0.5) * 2;
      }

      const x =
        p.normX * halfWidth +
        Math.sin(t * p.swayFreq * (isBoosted ? 1.5 : 1) + p.phase) * p.swayAmp;
      const y = p.normY * halfHeight;

      dummy.position.set(x, y, p.z);
      dummy.rotation.set(
        t * p.rotSpeedX * speedMultiplier + p.phase,
        t * p.rotSpeedY * speedMultiplier + p.phase,
        t * p.rotSpeedZ * speedMultiplier
      );
      dummy.scale.setScalar(isBoosted ? p.scale * 1.15 : p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, PETAL_COUNT]}>
      <meshStandardMaterial
        side={THREE.DoubleSide}
        roughness={0.38}
        metalness={0.45}
        transparent
        opacity={0.9}
      />
    </instancedMesh>
  );
}

function ResponsiveSparkles() {
  const { viewport } = useThree();
  const spreadX = Math.max(7, viewport.width * 1.05);
  const spreadY = Math.max(10, viewport.height * 1.1);

  return (
    <Sparkles
      count={12}
      scale={[spreadX, spreadY, 4]}
      size={2.3}
      speed={0.35}
      opacity={0.75}
      color="#F5E29C"
    />
  );
}

/**
 * Always-active, responsive 60fps 3D floating petal & sparkle background:
 * - Adapts spread seamlessly between mobile portrait and wide desktop screens
 * - dpr={[1, 1.5]}
 * - antialias: false, powerPreference: "high-performance"
 * - 28 instanced petals + 12 sparkles = 40 total particles
 */
export default function Petals3D({ boostUntil = 0 }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle GPU-composited rotating royal mandala watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.07]">
        <svg
          viewBox="0 0 400 400"
          className="w-[115vmin] max-w-[780px] h-auto text-royal-gold animate-[spin_90s_linear_infinite] transform-gpu"
          fill="none"
        >
          <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 8" />
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="110" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="200,22 248,152 378,200 248,248 200,378 152,248 22,200 152,152" stroke="currentColor" strokeWidth="1" />
          <polygon points="74,74 200,132 326,74 268,200 326,326 200,268 74,326 132,200" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </div>

      {/* Soft breathing ambient radial shimmer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.12),transparent_60%)] animate-pulse" />

      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
          camera={{ position: [0, 0, 8], fov: 45 }}
        >
          <ambientLight intensity={1.15} color="#FFF4D6" />
          <directionalLight position={[4, 6, 5]} intensity={1.5} color="#FFE599" />
          <pointLight position={[-4, -2, 3]} intensity={0.85} color="#FF7B8E" />

          <FloatingPetalsMesh boostUntil={boostUntil} />
          <ResponsiveSparkles />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

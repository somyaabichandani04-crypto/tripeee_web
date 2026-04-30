"use client";

import React, { useRef, useMemo, useCallback, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Trail } from "@react-three/drei";
import * as THREE from "three";

// ─── Brand Colors ──────────────────────────────────────────────
const COLORS = {
  coral: "#FF6B4A",
  golden: "#FFBE0B",
  mint: "#06D6A0",
  sky: "#48CAE4",
  lilac: "#C77DFF",
  rose: "#FF6EB4",
};
const COLOR_ARRAY = Object.values(COLORS);

// ─── Destinations (lat/lng -> spherical) ───────────────────────
const DESTINATIONS = [
  { name: "Goa", lat: 15.2993, lng: 74.124, color: COLORS.coral },
  { name: "Manali", lat: 32.2396, lng: 77.1887, color: COLORS.sky },
  { name: "Dubai", lat: 25.2048, lng: 55.2708, color: COLORS.golden },
  { name: "Kerala", lat: 10.8505, lng: 76.2711, color: COLORS.mint },
  { name: "Rajasthan", lat: 27.0238, lng: 74.2179, color: COLORS.lilac },
  { name: "Bali", lat: -8.3405, lng: 115.092, color: COLORS.rose },
];

const ARCS = [
  [0, 2], // Goa -> Dubai
  [1, 5], // Manali -> Bali
  [3, 2], // Kerala -> Dubai
  [4, 0], // Rajasthan -> Goa
  [2, 5], // Dubai -> Bali
];

const GLOBE_RADIUS = 2;

// ─── Helpers ───────────────────────────────────────────────────
function latLngToVec3(lat, lng, radius = GLOBE_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createArcPoints(start, end, segments = 64, heightScale = 0.35) {
  const points = [];
  const startVec = latLngToVec3(start.lat, start.lng);
  const endVec = latLngToVec3(end.lat, end.lng);
  const mid = new THREE.Vector3()
    .addVectors(startVec, endVec)
    .multiplyScalar(0.5);
  const dist = startVec.distanceTo(endVec);
  mid.normalize().multiplyScalar(GLOBE_RADIUS + dist * heightScale);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const point = new THREE.Vector3();
    // Quadratic bezier
    point.x =
      (1 - t) * (1 - t) * startVec.x +
      2 * (1 - t) * t * mid.x +
      t * t * endVec.x;
    point.y =
      (1 - t) * (1 - t) * startVec.y +
      2 * (1 - t) * t * mid.y +
      t * t * endVec.y;
    point.z =
      (1 - t) * (1 - t) * startVec.z +
      2 * (1 - t) * t * mid.z +
      t * t * endVec.z;
    points.push(point);
  }
  return points;
}

// ─── Dotted Globe Sphere ───────────────────────────────────────
const DottedGlobe = React.memo(function DottedGlobe() {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = [];
    const col = [];
    const dotDensity = 80;

    for (let lat = -90; lat <= 90; lat += 180 / dotDensity) {
      const circumferenceDots = Math.floor(
        Math.cos((lat * Math.PI) / 180) * dotDensity * 2
      );
      for (let j = 0; j < circumferenceDots; j++) {
        const lng = (j / circumferenceDots) * 360 - 180;
        const vec = latLngToVec3(lat, lng, GLOBE_RADIUS);
        pos.push(vec.x, vec.y, vec.z);
        // Subtle color variation
        const t = (lat + 90) / 180;
        col.push(0.3 + t * 0.15, 0.35 + t * 0.1, 0.5 + (1 - t) * 0.15);
      }
    }
    return {
      positions: new Float32Array(pos),
      colors: new Float32Array(col),
    };
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={colors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
});

// ─── Wireframe Rings ───────────────────────────────────────────
const WireframeRings = React.memo(function WireframeRings() {
  const ringsData = useMemo(() => {
    const rings = [];
    // Latitude rings
    for (let lat = -60; lat <= 60; lat += 30) {
      const points = [];
      for (let lng = 0; lng <= 360; lng += 4) {
        points.push(latLngToVec3(lat, lng, GLOBE_RADIUS * 1.001));
      }
      rings.push(points);
    }
    // Longitude rings
    for (let lng = 0; lng < 180; lng += 30) {
      const points = [];
      for (let lat = -90; lat <= 90; lat += 4) {
        points.push(latLngToVec3(lat, lng, GLOBE_RADIUS * 1.001));
      }
      rings.push(points);
    }
    return rings;
  }, []);

  return (
    <group>
      {ringsData.map((pts, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]))}
              count={pts.length}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#48CAE4"
            transparent
            opacity={0.07}
            depthWrite={false}
          />
        </line>
      ))}
    </group>
  );
});

// ─── Atmosphere Glow ───────────────────────────────────────────
const Atmosphere = React.memo(function Atmosphere() {
  const shaderRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh scale={[1.18, 1.18, 1.18]}>
      <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      <shaderMaterial
        ref={shaderRef}
        transparent
        depthWrite={false}
        side={THREE.BackSide}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            vec3 color1 = vec3(0.282, 0.792, 0.894); // sky
            vec3 color2 = vec3(0.78, 0.49, 1.0);     // lilac
            float mix_t = sin(uTime * 0.3) * 0.5 + 0.5;
            vec3 color = mix(color1, color2, mix_t);
            gl_FragColor = vec4(color, intensity * 0.4);
          }
        `}
      />
    </mesh>
  );
});

// ─── Inner Glow ────────────────────────────────────────────────
const InnerGlow = React.memo(function InnerGlow() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 0.98, 32, 32]} />
      <meshBasicMaterial
        color="#0a1628"
        transparent
        opacity={0.85}
        side={THREE.FrontSide}
      />
    </mesh>
  );
});

// ─── Destination Marker (glowing dot) ──────────────────────────
function DestinationMarker({ destination, index }) {
  const meshRef = useRef();
  const glowRef = useRef();
  const pos = useMemo(
    () => latLngToVec3(destination.lat, destination.lng, GLOBE_RADIUS * 1.005),
    [destination]
  );

  useFrame((state) => {
    if (meshRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2 + index * 1.2) * 0.3 + 1;
      meshRef.current.scale.setScalar(pulse);
    }
    if (glowRef.current) {
      const glowPulse =
        Math.sin(state.clock.elapsedTime * 1.5 + index * 1.2) * 0.2 + 0.5;
      glowRef.current.material.opacity = glowPulse;
    }
  });

  return (
    <group position={pos}>
      {/* Core dot */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={destination.color} />
      </mesh>
      {/* Glow ring */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial
          color={destination.color}
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── Arc with animated dash ────────────────────────────────────
function AnimatedArc({ fromDest, toDest, colorHex, index }) {
  const lineRef = useRef();
  const particleRef = useRef();

  const { curve, color } = useMemo(() => {
    const pts = createArcPoints(fromDest, toDest, 64);
    const c = new THREE.CatmullRomCurve3(pts);
    return { curve: c, color: new THREE.Color(colorHex) };
  }, [fromDest, toDest, colorHex]);

  const tubeGeometry = useMemo(
    () => new THREE.TubeGeometry(curve, 64, 0.008, 8, false),
    [curve]
  );

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.material.dashOffset -= 0.005;
    }
    if (particleRef.current) {
      const t =
        ((state.clock.elapsedTime * 0.15 + index * 0.2) % 1);
      const point = curve.getPoint(t);
      particleRef.current.position.copy(point);
    }
  });

  return (
    <group>
      <mesh ref={lineRef} geometry={tubeGeometry}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>
      {/* Traveling particle */}
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color={colorHex} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

// ─── Floating Card ─────────────────────────────────────────────
function FloatingCard({ destination, index }) {
  const groupRef = useRef();
  const basePos = useMemo(
    () => latLngToVec3(destination.lat, destination.lng, GLOBE_RADIUS * 1.4),
    [destination]
  );

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      // Gentle floating motion outward and bobbing
      const breathe = Math.sin(t * 0.8 + index * 1.5) * 0.12;
      const dir = basePos.clone().normalize();
      groupRef.current.position.copy(
        basePos.clone().add(dir.multiplyScalar(breathe))
      );
      // Always face camera
      groupRef.current.quaternion.copy(state.camera.quaternion);
      // Subtle scale pulse
      const s = 1 + Math.sin(t * 1.2 + index) * 0.08;
      groupRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={groupRef} position={basePos}>
      {/* Card background */}
      <mesh>
        <planeGeometry args={[0.55, 0.2]} />
        <meshBasicMaterial
          color="#0f1a2e"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Card border glow */}
      <mesh position={[0, 0, -0.001]}>
        <planeGeometry args={[0.58, 0.23]} />
        <meshBasicMaterial
          color={destination.color}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Destination dot */}
      <mesh position={[-0.2, 0, 0.001]}>
        <circleGeometry args={[0.035, 16]} />
        <meshBasicMaterial
          color={destination.color}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Destination name — sprite text */}
      <sprite position={[0.05, 0, 0.002]} scale={[0.45, 0.12, 1]}>
        <spriteMaterial
          color={destination.color}
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </sprite>
      {/* Small connecting line to globe surface */}
      <ConnectingLine destination={destination} cardPos={basePos} />
    </group>
  );
}

// ─── Connecting Line from globe to card ────────────────────────
function ConnectingLine({ destination, cardPos }) {
  const surfacePos = useMemo(
    () => latLngToVec3(destination.lat, destination.lng, GLOBE_RADIUS * 1.01),
    [destination]
  );

  const positions = useMemo(() => {
    return new Float32Array([
      surfacePos.x,
      surfacePos.y,
      surfacePos.z,
      cardPos.x,
      cardPos.y,
      cardPos.z,
    ]);
  }, [surfacePos, cardPos]);

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={2}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color={destination.color}
        transparent
        opacity={0.2}
        depthWrite={false}
      />
    </line>
  );
}

// ─── Particle Field (ambient floating particles) ───────────────
const ParticleField = React.memo(function ParticleField() {
  const ref = useRef();

  const { positions, colors, count } = useMemo(() => {
    const n = 200;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = GLOBE_RADIUS * (1.6 + Math.random() * 2.5);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = new THREE.Color(
        COLOR_ARRAY[Math.floor(Math.random() * COLOR_ARRAY.length)]
      );
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col, count: n };
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
});

// ─── Mouse-tracking Rotation Wrapper ───────────────────────────
function GlobeGroup({ children }) {
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const handlePointerMove = useCallback(
    (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    []
  );

  useEffect(() => {
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [handlePointerMove]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Slow auto-rotation
      groupRef.current.rotation.y += delta * 0.08;
      // Mouse-follow rotation (subtle)
      const targetX = mouse.current.y * 0.15;
      const targetZ = -mouse.current.x * 0.1;
      groupRef.current.rotation.x +=
        (targetX - groupRef.current.rotation.x) * 0.02;
      groupRef.current.rotation.z +=
        (targetZ - groupRef.current.rotation.z) * 0.02;
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

// ─── Scene ─────────────────────────────────────────────────────
function GlobeScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.6} color="#48CAE4" />
      <pointLight position={[-10, -5, -10]} intensity={0.3} color="#C77DFF" />

      {/* Particle field (outside globe rotation) */}
      <ParticleField />

      {/* Globe group with mouse tracking */}
      <GlobeGroup>
        {/* Inner dark sphere */}
        <InnerGlow />

        {/* Dotted sphere surface */}
        <DottedGlobe />

        {/* Wireframe overlay */}
        <WireframeRings />

        {/* Atmosphere glow */}
        <Atmosphere />

        {/* Destination markers */}
        {DESTINATIONS.map((dest, i) => (
          <DestinationMarker key={dest.name} destination={dest} index={i} />
        ))}

        {/* Animated arcs */}
        {ARCS.map(([fromIdx, toIdx], i) => (
          <AnimatedArc
            key={`arc-${i}`}
            fromDest={DESTINATIONS[fromIdx]}
            toDest={DESTINATIONS[toIdx]}
            colorHex={DESTINATIONS[fromIdx].color}
            index={i}
          />
        ))}

        {/* Floating cards */}
        {DESTINATIONS.map((dest, i) => (
          <FloatingCard key={`card-${dest.name}`} destination={dest} index={i} />
        ))}
      </GlobeGroup>
    </>
  );
}

// ─── Main Component ────────────────────────────────────────────
const Globe3D = React.memo(function Globe3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          minHeight: "500px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: "500px",
        position: "relative",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <GlobeScene />
      </Canvas>
    </div>
  );
});

export default Globe3D;

/*
  THIRD EYE SCENICS — Hero 3D scene.
  Procedural cinematic drone + atmosphere + scroll-driven TAKE OFF flight.
  The temporary procedural drone can later be swapped for a GLTF model.
*/
import React, { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";

function makeSoftCloudTexture(size = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(148,163,184,0.55)");
  g.addColorStop(0.4, "rgba(100,116,139,0.25)");
  g.addColorStop(1, "rgba(15,23,42,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/* ---------- Procedural Drone ---------- */
function Drone({ droneRef, propSpeed = 55 }) {
  const props = useRef([]);
  const bodyMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#2b3442", metalness: 0.5, roughness: 0.4 }),
    []
  );
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#151a22", metalness: 0.4, roughness: 0.55 }),
    []
  );
  const propMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#94a3b8",
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      }),
    []
  );

  useFrame((_, delta) => {
    props.current.forEach((p, i) => {
      if (p) p.rotation.y += delta * propSpeed * (i % 2 === 0 ? 1 : -1);
    });
  });

  const armPositions = [
    [0.62, 0.05, 0.62],
    [-0.62, 0.05, 0.62],
    [0.62, 0.05, -0.62],
    [-0.62, 0.05, -0.62],
  ];

  return (
    <group ref={droneRef}>
      <mesh material={bodyMat} castShadow>
        <boxGeometry args={[0.85, 0.24, 1.05]} />
      </mesh>
      <mesh material={darkMat} position={[0, 0.15, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.8]} />
      </mesh>
      {/* gimbal + camera */}
      <group position={[0, -0.2, 0.5]}>
        <mesh material={darkMat}>
          <sphereGeometry args={[0.13, 20, 20]} />
        </mesh>
        <mesh position={[0, 0, 0.11]}>
          <cylinderGeometry args={[0.055, 0.07, 0.1, 16]} />
          <meshStandardMaterial color="#05070a" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0, 0.165]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.045, 16]} />
          <meshStandardMaterial
            color="#0b1e33"
            emissive="#1d4ed8"
            emissiveIntensity={0.4}
            metalness={1}
            roughness={0}
          />
        </mesh>
      </group>
      {/* rear status LED — restrained cinematic red */}
      <mesh position={[0, 0.02, -0.56]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#7f1d1d" emissive="#dc2626" emissiveIntensity={3} />
      </mesh>
      {armPositions.map((pos, i) => {
        const angle = Math.atan2(pos[0], pos[2]);
        return (
          <group key={i}>
            <mesh
              material={bodyMat}
              position={[pos[0] * 0.55, pos[1], pos[2] * 0.55]}
              rotation={[0, angle, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.035, 0.045, 0.95, 10]} />
            </mesh>
            <mesh material={darkMat} position={[pos[0], pos[1] + 0.06, pos[2]]}>
              <cylinderGeometry args={[0.08, 0.09, 0.12, 14]} />
            </mesh>
            <mesh ref={(el) => (props.current[i] = el)} position={[pos[0], pos[1] + 0.14, pos[2]]}>
              <group>
                <mesh material={propMat} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.08, 0.42, 24]} />
                </mesh>
                <mesh material={darkMat}>
                  <boxGeometry args={[0.8, 0.015, 0.05]} />
                </mesh>
              </group>
            </mesh>
            <mesh material={darkMat} position={[pos[0] * 0.8, -0.18, pos[2] * 0.8]}>
              <cylinderGeometry args={[0.02, 0.025, 0.16, 8]} />
            </mesh>
          </group>
        );
      })}
      {/* nav lights */}
      <mesh position={[0.42, -0.05, 0.5]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#052e16" emissive="#22c55e" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.42, -0.05, 0.5]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#450a0a" emissive="#ef4444" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

/* ---------- Terrain ---------- */
function Terrain() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(700, 700, 90, 90);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const h =
        Math.sin(x * 0.02) * Math.cos(y * 0.03) * 9 +
        Math.sin(x * 0.07 + 2) * Math.cos(y * 0.05) * 3.5 +
        Math.sin(x * 0.15) * 1.2;
      pos.setZ(i, h);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -26, -60]} receiveShadow>
      <meshStandardMaterial color="#0b1220" metalness={0.1} roughness={0.95} flatShading />
    </mesh>
  );
}

/* ---------- Cloud layers ---------- */
function Clouds({ count = 10 }) {
  const tex = useMemo(() => makeSoftCloudTexture(), []);
  const clouds = useMemo(
    () =>
      new Array(count).fill(0).map(() => ({
        pos: [(Math.random() - 0.5) * 120, -8 + Math.random() * 26, -20 - Math.random() * 120],
        scale: 22 + Math.random() * 40,
        opacity: 0.12 + Math.random() * 0.2,
      })),
    [count]
  );
  return (
    <group>
      {clouds.map((c, i) => (
        <sprite key={i} position={c.pos} scale={[c.scale, c.scale * 0.45, 1]}>
          <spriteMaterial map={tex} transparent opacity={c.opacity} depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

/* ---------- Atmospheric dust ---------- */
function Particles({ count = 350 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 60;
      arr[i * 3 + 1] = -6 + Math.random() * 30;
      arr[i * 3 + 2] = 10 - Math.random() * 90;
    }
    return arr;
  }, [count]);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.008;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#7d8ba1"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Camera + flight choreography ---------- */
function FlightRig({ progressRef, droneRef, introRef }) {
  const { camera } = useThree();
  const lookAt = useRef(new THREE.Vector3());

  const camCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.5, 6.5),
        new THREE.Vector3(1.6, 1.6, 5.6),
        new THREE.Vector3(3.2, 4.6, 1.5),
        new THREE.Vector3(1.8, 9.5, -7),
        new THREE.Vector3(-2.5, 14, -18),
        new THREE.Vector3(-1, 18, -34),
      ]),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const intro = THREE.MathUtils.clamp(t / 3, 0, 1);
    introRef.current = intro;

    const ease = p * p * (3 - 2 * p);
    const dx = Math.sin(p * Math.PI * 2) * 1.6;
    const dy = ease * 11;
    const dz = -ease * 26;

    if (droneRef.current) {
      const bobY = Math.sin(t * 1.8) * 0.08;
      const bobX = Math.sin(t * 1.1) * 0.04;
      droneRef.current.position.set(dx + bobX, dy + bobY, dz);
      droneRef.current.rotation.x = -0.12 - ease * 0.18 + Math.sin(t * 1.4) * 0.015;
      droneRef.current.rotation.z = Math.sin(t * 0.9) * 0.03 - dx * 0.04;
      droneRef.current.rotation.y = dx * 0.08;
    }

    const camPos = camCurve.getPoint(ease);
    camPos.x += Math.sin(t * 0.4) * 0.12;
    camPos.y += Math.cos(t * 0.33) * 0.08;
    camera.position.lerp(camPos, 0.08);

    lookAt.current.set(dx, dy + 0.3, dz - 2);
    camera.lookAt(lookAt.current);
    camera.fov = 50 + ease * 8;
    camera.updateProjectionMatrix();
  });
  return null;
}

/* ---------- Lights ---------- */
function CinematicLights({ introRef, droneRef }) {
  const key = useRef();
  const rim = useRef();
  const red = useRef();
  const amb = useRef();
  const spot = useRef();
  useFrame(() => {
    const k = introRef.current || 0;
    if (key.current) key.current.intensity = 5.5 * k;
    if (rim.current) rim.current.intensity = 8 * k;
    if (red.current) red.current.intensity = 4 * k;
    if (amb.current) amb.current.intensity = 0.45 * k;
    if (spot.current) {
      spot.current.intensity = 60 * k;
      if (droneRef.current) {
        const dp = droneRef.current.position;
        spot.current.position.set(dp.x + 3, dp.y + 6, dp.z + 4);
        spot.current.target.position.copy(dp);
        spot.current.target.updateMatrixWorld();
      }
    }
  });
  return (
    <>
      <ambientLight ref={amb} intensity={0} color="#475569" />
      <directionalLight ref={key} position={[6, 12, 4]} intensity={0} color="#cdd9ec" castShadow />
      <directionalLight ref={rim} position={[-8, 6, -10]} intensity={0} color="#8fb0d8" />
      <pointLight ref={red} position={[2, -3, 2]} intensity={0} color="#b91c1c" distance={18} decay={2} />
      <spotLight ref={spot} intensity={0} color="#dbe6f5" angle={0.5} penumbra={0.8} distance={40} decay={1.6} />
    </>
  );
}

/* ---------- Scene ---------- */
function Scene({ progressRef, quality }) {
  const droneRef = useRef();
  const introRef = useRef(0);
  return (
    <>
      <color attach="background" args={["#05080d"]} />
      <fogExp2 attach="fog" args={["#0a1018", 0.022]} />
      <CinematicLights introRef={introRef} droneRef={droneRef} />
      <FlightRig progressRef={progressRef} droneRef={droneRef} introRef={introRef} />
      <Drone droneRef={droneRef} propSpeed={quality === "low" ? 35 : 55} />
      <Terrain />
      <Clouds count={quality === "low" ? 6 : 12} />
      <Particles count={quality === "low" ? 150 : 400} />
      {quality !== "low" && (
        <EffectComposer>
          <Bloom intensity={0.55} luminanceThreshold={0.25} luminanceSmoothing={0.85} mipmapBlur />
          <Vignette eskil={false} offset={0.25} darkness={0.85} />
          <Noise opacity={0.045} />
        </EffectComposer>
      )}
    </>
  );
}

export default function HeroCanvas({ progressRef, quality = "high", active = true }) {
  return (
    <Canvas
      shadows
      dpr={[1, quality === "low" ? 1.5 : 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 50, position: [0, 0.5, 6.5], near: 0.1, far: 400 }}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <Scene progressRef={progressRef} quality={quality} />
      </Suspense>
    </Canvas>
  );
}

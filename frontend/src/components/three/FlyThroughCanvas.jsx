/*
  THIRD EYE SCENICS — FLY THROUGH THE SCENICS.
  A dark atmospheric 3D corridor of floating cinematic media frames.
  Scroll moves the camera through the space; frames open category galleries.
*/
import React, { useRef, useMemo, useState, useEffect, Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Vignette, Noise } from "@react-three/postprocessing";
import { img } from "@/config/media";

const SPACING = 7;

function useFrameTextures(frames) {
  const [textures, setTextures] = useState(null);
  useEffect(() => {
    let disposed = false;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    Promise.all(
      frames.map(
        (f) =>
          new Promise((resolve) => {
            loader.load(
              img(f.image, 900),
              (t) => {
                t.colorSpace = THREE.SRGBColorSpace;
                resolve(t);
              },
              undefined,
              () => resolve(null)
            );
          })
      )
    ).then((list) => {
      if (disposed) {
        list.forEach((t) => t && t.dispose());
      } else {
        setTextures(list);
      }
    });
    return () => {
      disposed = true;
      setTextures((prev) => {
        if (prev) prev.forEach((t) => t && t.dispose());
        return null;
      });
    };
  }, [frames]);
  return textures;
}

function FloatingFrames({ frames, textures, progressRef, onOpen }) {
  const groupRefs = useRef([]);
  useFrame((state) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const active = p * (frames.length - 1);
    groupRefs.current.forEach((g, i) => {
      if (!g) return;
      const d = Math.abs(active - i);
      const target = THREE.MathUtils.lerp(1.16, 0.9, Math.min(d, 1));
      const s = THREE.MathUtils.lerp(g.scale.x, target, 0.07);
      g.scale.setScalar(s);
      g.position.y = g.userData.baseY + Math.sin(state.clock.elapsedTime * 0.6 + i * 1.7) * 0.09;
    });
  });

  return (
    <group>
      {frames.map((f, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * 2.7;
        const z = -i * SPACING;
        const baseY = 0.7 + (i % 3) * 0.4;
        return (
          <group
            key={f.id}
            ref={(el) => (groupRefs.current[i] = el)}
            position={[x, baseY, z]}
            rotation={[0, side * -0.38, 0]}
            userData={{ baseY }}
          >
            {/* frame backing */}
            <mesh position={[0, 0, -0.03]}>
              <planeGeometry args={[3.6, 2.18]} />
              <meshBasicMaterial color="#10141c" />
            </mesh>
            {/* media plane */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onOpen(f.categoryId);
              }}
              onPointerOver={() => (document.body.style.cursor = "pointer")}
              onPointerOut={() => (document.body.style.cursor = "auto")}
            >
              <planeGeometry args={[3.44, 2.02]} />
              {textures && textures[i] ? (
                <meshBasicMaterial map={textures[i]} toneMapped={false} />
              ) : (
                <meshBasicMaterial color="#1a212e" />
              )}
            </mesh>
            {/* red cine tick */}
            <mesh position={[-1.62, -1.16, 0.01]}>
              <planeGeometry args={[0.32, 0.025]} />
              <meshBasicMaterial color="#dc2626" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function CorridorRig({ progressRef, count }) {
  const { camera } = useThree();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const totalZ = (count - 1) * SPACING;
    const z = 5.5 - p * (totalZ + 9);
    camera.position.set(
      Math.sin(p * Math.PI * 2.2) * 0.7 + Math.sin(t * 0.3) * 0.1,
      1.15 + Math.sin(t * 0.24) * 0.07,
      z
    );
    camera.lookAt(camera.position.x * 0.35, 1.0, z - 7);
  });
  return null;
}

function Dust({ count = 250, depth = 70 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = Math.random() * 6 - 1;
      arr[i * 3 + 2] = 8 - Math.random() * depth;
    }
    return arr;
  }, [count, depth]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#6b7a93"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  );
}

function CorridorScene({ frames, progressRef, onOpen, quality }) {
  const textures = useFrameTextures(frames);
  const depth = (frames.length - 1) * SPACING + 20;
  return (
    <>
      <color attach="background" args={["#05070c"]} />
      <fogExp2 attach="fog" args={["#070a10", 0.055]} />
      <ambientLight intensity={0.5} color="#42506b" />
      <pointLight position={[0, 6, -20]} intensity={14} color="#b91c1c" distance={26} decay={2} />
      <CorridorRig progressRef={progressRef} count={frames.length} />
      <FloatingFrames frames={frames} textures={textures} progressRef={progressRef} onOpen={onOpen} />
      <Dust count={quality === "low" ? 120 : 280} depth={depth} />
      {/* faint floor reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, -depth / 2]}>
        <planeGeometry args={[40, depth + 30]} />
        <meshStandardMaterial color="#070a10" metalness={0.6} roughness={0.35} />
      </mesh>
      {quality !== "low" && (
        <EffectComposer>
          <Vignette eskil={false} offset={0.28} darkness={0.9} />
          <Noise opacity={0.04} />
        </EffectComposer>
      )}
    </>
  );
}

export default function FlyThroughCanvas({ frames, progressRef, onOpen, quality = "high", active = true }) {
  return (
    <Canvas
      dpr={[1, quality === "low" ? 1.5 : 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 55, position: [0, 1.15, 5.5], near: 0.1, far: 200 }}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <CorridorScene frames={frames} progressRef={progressRef} onOpen={onOpen} quality={quality} />
      </Suspense>
    </Canvas>
  );
}

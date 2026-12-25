"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BOTANICAL_ASSETS } from "@/data/bloomData";
import {
  createCurvedFloralPlane,
  createPetalGeometry,
  createRibbonStripGeometry,
} from "@/components/three/floralGeometry";

interface HeroSceneV2Props {
  isMobile: boolean;
  inViewport: boolean;
  onReady: () => void;
}

interface ExplodedLayerSpec {
  id: string;
  textureIndex: number;
  // 0: dustyRose, 1: blushPeony, 2: ivoryTulip, 3: eucalyptusSprig, 4: paperIvory, 5: paperPink, 6: satinBow
  pos: [number, number, number];
  mobilePos: [number, number, number];
  rot: [number, number, number];
  width: number;
  height: number;
  arch: number;
  depthParallax: number;
  floatSpeed: number;
  floatAmp: number;
  enterDelay: number;
  renderOrder: number;
  mobileScale: number;
  mobileVisible: boolean;
}

/**
 * Authentic Exploded Bouquet Installation:
 * Every individual flower, foliage sprig, folded paper wing, and satin bow
 * radiates from a shared binding origin (x ~ 0.92, y ~ -0.78) across 3 distinct depth planes.
 */
const EXPLODED_INSTALLATION: ExplodedLayerSpec[] = [
  // --- BACKGROUND PLANE (z: -1.45 to -0.75) — Open Couture Wrapping & Airy Foliage ---
  {
    id: "bg-paper-ivory-left",
    textureIndex: 4,
    pos: [0.18, -0.15, -1.32],
    mobilePos: [-0.32, 0.25, -1.2],
    rot: [0.06, 0.24, 0.22],
    width: 2.95,
    height: 3.92,
    arch: 0.22,
    depthParallax: 0.26,
    floatSpeed: 0.45,
    floatAmp: 0.055,
    enterDelay: 0.04,
    renderOrder: 1,
    mobileScale: 0.72,
    mobileVisible: true,
  },
  {
    id: "bg-paper-pink-right",
    textureIndex: 5,
    pos: [1.92, -0.28, -1.16],
    mobilePos: [0.46, 0.12, -1.05],
    rot: [0.08, -0.26, -0.25],
    width: 3.05,
    height: 4.05,
    arch: 0.24,
    depthParallax: 0.3,
    floatSpeed: 0.48,
    floatAmp: 0.06,
    enterDelay: 0.08,
    renderOrder: 2,
    mobileScale: 0.72,
    mobileVisible: true,
  },
  {
    id: "bg-eucalyptus-upper-left",
    textureIndex: 3,
    pos: [-0.15, 1.08, -0.82],
    mobilePos: [-0.88, 1.05, -0.75],
    rot: [0.04, 0.12, 0.44],
    width: 2.35,
    height: 3.12,
    arch: 0.1,
    depthParallax: 0.38,
    floatSpeed: 0.62,
    floatAmp: 0.075,
    enterDelay: 0.12,
    renderOrder: 3,
    mobileScale: 0.66,
    mobileVisible: true,
  },
  {
    id: "bg-eucalyptus-upper-right",
    textureIndex: 3,
    pos: [2.42, 0.92, -0.72],
    mobilePos: [0.95, 0.98, -0.68],
    rot: [-0.03, -0.14, -0.48],
    width: 2.4,
    height: 3.18,
    arch: 0.1,
    depthParallax: 0.42,
    floatSpeed: 0.58,
    floatAmp: 0.07,
    enterDelay: 0.16,
    renderOrder: 4,
    mobileScale: 0.66,
    mobileVisible: true,
  },

  // --- MIDDLE-GROUND PLANE (z: -0.35 to +0.35) — Monumental Exploded Focal Blooms ---
  {
    id: "mid-tulip-crown-left",
    textureIndex: 2,
    pos: [0.38, 1.18, -0.32],
    mobilePos: [-0.45, 1.38, -0.28],
    rot: [-0.04, 0.08, 0.22],
    width: 1.66,
    height: 2.2,
    arch: 0.09,
    depthParallax: 0.52,
    floatSpeed: 0.72,
    floatAmp: 0.075,
    enterDelay: 0.18,
    renderOrder: 5,
    mobileScale: 0.72,
    mobileVisible: true,
  },
  {
    id: "mid-tulip-crown-right",
    textureIndex: 2,
    pos: [1.72, 1.14, -0.22],
    mobilePos: [0.55, 1.32, -0.2],
    rot: [-0.03, -0.1, -0.25],
    width: 1.7,
    height: 2.26,
    arch: 0.09,
    depthParallax: 0.55,
    floatSpeed: 0.68,
    floatAmp: 0.08,
    enterDelay: 0.22,
    renderOrder: 6,
    mobileScale: 0.72,
    mobileVisible: true,
  },
  {
    id: "mid-peony-hero-left",
    textureIndex: 1,
    pos: [0.18, 0.34, 0.04],
    mobilePos: [-0.56, 0.46, 0.02],
    rot: [0.05, 0.12, 0.28],
    width: 2.28,
    height: 3.04,
    arch: 0.12,
    depthParallax: 0.65,
    floatSpeed: 0.75,
    floatAmp: 0.085,
    enterDelay: 0.24,
    renderOrder: 7,
    mobileScale: 0.74,
    mobileVisible: true,
  },
  {
    id: "mid-peony-hero-right",
    textureIndex: 1,
    pos: [2.05, 0.22, 0.14],
    mobilePos: [0.64, 0.38, 0.12],
    rot: [0.04, -0.14, -0.24],
    width: 2.34,
    height: 3.12,
    arch: 0.12,
    depthParallax: 0.68,
    floatSpeed: 0.7,
    floatAmp: 0.08,
    enterDelay: 0.26,
    renderOrder: 8,
    mobileScale: 0.74,
    mobileVisible: true,
  },
  {
    id: "mid-rose-heart-center",
    textureIndex: 0,
    pos: [1.05, 0.62, 0.28],
    mobilePos: [0.02, 0.74, 0.24],
    rot: [0.02, 0.02, -0.04],
    width: 2.15,
    height: 2.86,
    arch: 0.13,
    depthParallax: 0.74,
    floatSpeed: 0.66,
    floatAmp: 0.075,
    enterDelay: 0.1,
    renderOrder: 9,
    mobileScale: 0.78,
    mobileVisible: true,
  },
  {
    id: "mid-rose-lower-left",
    textureIndex: 0,
    pos: [0.62, -0.24, 0.42],
    mobilePos: [-0.34, -0.02, 0.34],
    rot: [0.06, 0.1, 0.16],
    width: 1.88,
    height: 2.5,
    arch: 0.11,
    depthParallax: 0.8,
    floatSpeed: 0.8,
    floatAmp: 0.08,
    enterDelay: 0.28,
    renderOrder: 10,
    mobileScale: 0.7,
    mobileVisible: true,
  },

  // --- FOREGROUND PLANE (z: +0.62 to +1.25) — Photorealistic Satin Bow & Dramatic Depth Rose ---
  {
    id: "fg-satin-bow-waist",
    textureIndex: 6,
    pos: [1.1, -1.22, 0.74],
    mobilePos: [0.04, -0.68, 0.64],
    rot: [0.04, -0.06, -0.03],
    width: 1.98,
    height: 1.96,
    arch: 0.14,
    depthParallax: 0.95,
    floatSpeed: 0.85,
    floatAmp: 0.065,
    enterDelay: 0.3,
    renderOrder: 12,
    mobileScale: 0.76,
    mobileVisible: true,
  },
  {
    id: "fg-rose-dramatic-edge",
    textureIndex: 0,
    pos: [2.98, -1.18, 1.12],
    mobilePos: [1.18, -0.78, 0.95],
    rot: [0.08, -0.18, -0.3],
    width: 1.95,
    height: 2.6,
    arch: 0.12,
    depthParallax: 1.15,
    floatSpeed: 0.9,
    floatAmp: 0.095,
    enterDelay: 0.34,
    renderOrder: 13,
    mobileScale: 0.62,
    mobileVisible: false,
  },
];

const HERO_PETALS_V2 = [
  { pos: [-0.85, 0.92, 1.25] as [number, number, number], rot: [0.6, 0.3, 0.8] as [number, number, number], color: "#F2CCD9", scale: 0.82, speed: 0.86 },
  { pos: [1.85, 1.38, 1.18] as [number, number, number], rot: [-0.4, 0.6, -0.6] as [number, number, number], color: "#FAF0DF", scale: 0.7, speed: 1.0 },
  { pos: [-0.25, -1.35, 1.28] as [number, number, number], rot: [0.5, -0.4, 0.5] as [number, number, number], color: "#E6B6C7", scale: 0.76, speed: 0.78 },
  { pos: [2.75, 0.32, 1.05] as [number, number, number], rot: [0.3, 0.5, -0.7] as [number, number, number], color: "#F5DCE5", scale: 0.68, speed: 1.08 },
  { pos: [0.55, 1.85, 0.85] as [number, number, number], rot: [-0.5, 0.2, 0.4] as [number, number, number], color: "#F7E6A9", scale: 0.62, speed: 0.82 },
  { pos: [1.55, -1.68, 1.15] as [number, number, number], rot: [0.4, -0.3, -0.8] as [number, number, number], color: "#DFB0C1", scale: 0.74, speed: 0.92 },
];

function ExplodedBouquetInstallation({
  isMobile,
  pointerRef,
  onReady,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onReady: () => void;
}) {
  const textures = useLoader(THREE.TextureLoader, [
    BOTANICAL_ASSETS.dustyRose.texturePath,
    BOTANICAL_ASSETS.blushPeony.texturePath,
    BOTANICAL_ASSETS.ivoryTulip.texturePath,
    BOTANICAL_ASSETS.eucalyptusSprig.texturePath,
    "/assets/cutouts/paper-sheet-ivory.png",
    "/assets/cutouts/paper-sheet-pink.png",
    "/assets/cutouts/satin-bow-blue.png",
    "/assets/cutouts/satin-ribbon-texture.png",
  ]);

  useEffect(() => {
    textures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
    });
    const silkTex = textures[7];
    if (silkTex) {
      silkTex.wrapS = THREE.RepeatWrapping;
      silkTex.wrapT = THREE.ClampToEdgeWrapping;
      silkTex.repeat.set(3.5, 1);
    }
    onReady();
  }, [textures, onReady]);

  const { camera } = useThree();
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const petalRefs = useRef<(THREE.Mesh | null)[]>([]);
  const silkStreamerRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number | null>(null);
  const smoothPtr = useRef({ x: 0, y: 0 });

  const visibleSpecs = useMemo(
    () => (isMobile ? EXPLODED_INSTALLATION.filter((e) => e.mobileVisible) : EXPLODED_INSTALLATION),
    [isMobile]
  );

  const geometries = useMemo(
    () => visibleSpecs.map((s) => createCurvedFloralPlane(s.width, s.height, s.arch)),
    [visibleSpecs]
  );

  // Volumetric silk satin streamer threading organically behind/around the exploded waist
  const silkStreamerGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -1.65, -0.42),
      new THREE.Vector3(-0.1, -1.02, 0.35),
      new THREE.Vector3(1.12, -1.16, 0.62),
      new THREE.Vector3(2.25, -0.68, 0.18),
      new THREE.Vector3(3.45, -1.35, -0.35),
    ]);
    return createRibbonStripGeometry(curve, 108, 0.14, 0.62);
  }, []);

  const petalGeo = useMemo(() => createPetalGeometry(0.95), []);

  useEffect(() => {
    return () => {
      geometries.forEach((g) => g.dispose());
      silkStreamerGeo.dispose();
      petalGeo.dispose();
    };
  }, [geometries, silkStreamerGeo, petalGeo]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (startTimeRef.current === null) startTimeRef.current = elapsed;
    const localTime = elapsed - startTimeRef.current;

    const tx = isMobile ? 0 : pointerRef.current.x;
    const ty = isMobile ? 0 : pointerRef.current.y;
    smoothPtr.current.x += (tx - smoothPtr.current.x) * 0.05;
    smoothPtr.current.y += (ty - smoothPtr.current.y) * 0.05;

    const px = smoothPtr.current.x;
    const py = smoothPtr.current.y;

    // Restrained cinematic camera parallax (~5 deg max so photo assets stay photorealistic)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px * 0.42, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, (isMobile ? 0.25 : 0.08) + py * 0.26, 0.06);
    camera.lookAt(isMobile ? 0 : 0.22, isMobile ? 0.15 : -0.02, 0);

    visibleSpecs.forEach((item, idx) => {
      const mesh = meshRefs.current[idx];
      if (!mesh) return;

      const t = Math.min(1, Math.max(0, (localTime - item.enterDelay) / 1.25));
      const easeOut = 1 - Math.pow(1 - t, 3);

      const base = isMobile ? item.mobilePos : item.pos;
      const enterLift = (1 - easeOut) * -0.55;
      const floatY = Math.sin(elapsed * item.floatSpeed + idx * 1.15) * item.floatAmp;
      const floatX = Math.cos(elapsed * item.floatSpeed * 0.72 + idx) * item.floatAmp * 0.45;

      mesh.position.x = base[0] + floatX + px * 0.32 * item.depthParallax;
      mesh.position.y = base[1] + floatY + enterLift + py * 0.22 * item.depthParallax;
      mesh.position.z = base[2];

      const s = (isMobile ? item.mobileScale : 1) * (0.93 + easeOut * 0.07);
      mesh.scale.setScalar(s);

      mesh.rotation.x = item.rot[0] - py * 0.055 * item.depthParallax;
      mesh.rotation.y = item.rot[1] + px * 0.08 * item.depthParallax;
      mesh.rotation.z =
        item.rot[2] +
        Math.sin(elapsed * item.floatSpeed * 0.55 + idx) * 0.024 -
        px * 0.032 * item.depthParallax;
    });

    if (silkStreamerRef.current) {
      silkStreamerRef.current.position.y =
        (isMobile ? 0.42 : 0) + Math.sin(elapsed * 0.75) * 0.05 + py * 0.15;
      silkStreamerRef.current.position.x = (isMobile ? -0.95 : 0) + px * 0.24;
      silkStreamerRef.current.rotation.z = Math.sin(elapsed * 0.48) * 0.02;
    }

    petalRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = HERO_PETALS_V2[idx];
      if (!spec) return;
      mesh.position.x =
        spec.pos[0] * (isMobile ? 0.55 : 1) +
        Math.sin(elapsed * spec.speed * 0.55 + idx * 1.9) * 0.16 +
        px * 0.48;
      mesh.position.y =
        spec.pos[1] +
        Math.cos(elapsed * spec.speed * 0.6 + idx) * 0.18 +
        py * 0.3;
      mesh.rotation.x = spec.rot[0] + Math.sin(elapsed * spec.speed * 0.5 + idx) * 0.28;
      mesh.rotation.y = spec.rot[1] + elapsed * 0.22 * (idx % 2 === 0 ? 1 : -1);
      mesh.rotation.z = spec.rot[2] + Math.cos(elapsed * spec.speed * 0.4 + idx) * 0.22;
    });
  });

  return (
    <group>
      {/* Warm directional atelier lighting */}
      <ambientLight intensity={1.48} color="#FFFBF5" />
      <directionalLight position={[4, 6, 6]} intensity={0.98} color="#FFF3E4" />
      <directionalLight position={[-5, 2, 4]} intensity={0.58} color="#F7E4EC" />
      <pointLight position={[1.2, -1.5, 3.5]} intensity={0.42} color="#E6F1FA" />

      {/* Photorealistic exploded botanical & paper installation */}
      {visibleSpecs.map((item, idx) => (
        <mesh
          key={item.id}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          geometry={geometries[idx]}
          position={isMobile ? item.mobilePos : item.pos}
          rotation={item.rot}
          renderOrder={item.renderOrder}
        >
          <meshStandardMaterial
            map={textures[item.textureIndex]}
            transparent
            alphaTest={0.06}
            roughness={item.textureIndex === 6 ? 0.36 : 0.86}
            metalness={item.textureIndex === 6 ? 0.04 : 0.0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Volumetric photographic silk satin streamer */}
      <mesh
        ref={silkStreamerRef}
        geometry={silkStreamerGeo}
        scale={isMobile ? 0.68 : 1}
        renderOrder={11}
      >
        <meshPhysicalMaterial
          map={textures[7]}
          roughness={0.26}
          metalness={0.05}
          clearcoat={0.55}
          clearcoatRoughness={0.25}
          sheen={0.95}
          sheenColor="#F4F9FD"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Cupped 3D drifting foreground petals */}
      {(isMobile ? HERO_PETALS_V2.slice(0, 3) : HERO_PETALS_V2).map((petal, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            petalRefs.current[idx] = el;
          }}
          geometry={petalGeo}
          position={petal.pos}
          rotation={petal.rot}
          scale={petal.scale}
          renderOrder={15}
        >
          <meshPhysicalMaterial
            color={petal.color}
            roughness={0.58}
            sheen={0.55}
            sheenColor="#FFFCF6"
            side={THREE.DoubleSide}
            transparent
            opacity={0.92}
          />
        </mesh>
      ))}
    </group>
  );
}

export function HeroSceneV2({ isMobile, inViewport, onReady }: HeroSceneV2Props) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isMobile]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{
          position: [0, isMobile ? 0.25 : 0.08, isMobile ? 7.2 : 6.1],
          fov: isMobile ? 43 : 38,
          near: 0.1,
          far: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <Suspense fallback={null}>
          <ExplodedBouquetInstallation
            isMobile={isMobile}
            pointerRef={pointerRef}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

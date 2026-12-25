"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BOTANICAL_ASSETS } from "@/data/bloomData";
import {
  createCurvedFloralPlane,
  createPetalGeometry,
  createRibbonStripGeometry,
  createWrappingSheetGeometry,
} from "@/components/three/floralGeometry";

interface HeroSceneProps {
  isMobile: boolean;
  inViewport: boolean;
  onReady: () => void;
}

interface FloatingElementSpec {
  id: string;
  textureIndex: number;
  basePos: [number, number, number];
  baseRot: [number, number, number];
  scale: number;
  width: number;
  height: number;
  depthFactor: number;
  floatSpeed: number;
  floatAmp: number;
  enterDelay: number;
  mobileVisible: boolean;
}

const HERO_ELEMENTS: FloatingElementSpec[] = [
  // Main suspended bouquet centerpiece
  {
    id: "center-bouquet",
    textureIndex: 0,
    basePos: [0.05, -0.18, 0.1],
    baseRot: [0, 0, -0.02],
    scale: 1,
    width: 3.35,
    height: 4.46,
    depthFactor: 0.28,
    floatSpeed: 0.65,
    floatAmp: 0.065,
    enterDelay: 0.0,
    mobileVisible: true,
  },
  // Foreground left dusty rose framing lower-left edge below headline
  {
    id: "fg-rose-left",
    textureIndex: 1,
    basePos: [-3.25, -0.35, 0.72],
    baseRot: [0.05, 0.14, 0.3],
    scale: 0.86,
    width: 1.5,
    height: 2.0,
    depthFactor: 0.78,
    floatSpeed: 0.92,
    floatAmp: 0.085,
    enterDelay: 0.12,
    mobileVisible: true,
  },
  // Mid-right ivory tulip below right editorial text
  {
    id: "mid-tulip-right",
    textureIndex: 3,
    basePos: [3.22, -0.18, 0.36],
    baseRot: [-0.04, -0.12, -0.24],
    scale: 0.88,
    width: 1.38,
    height: 1.84,
    depthFactor: 0.58,
    floatSpeed: 0.82,
    floatAmp: 0.08,
    enterDelay: 0.18,
    mobileVisible: true,
  },
  // Background left eucalyptus cradling bouquet edge (clear of headline!)
  {
    id: "bg-eucalyptus-left",
    textureIndex: 4,
    basePos: [-1.72, 0.28, -0.68],
    baseRot: [0.02, 0.08, 0.28],
    scale: 0.92,
    width: 1.72,
    height: 2.3,
    depthFactor: 0.36,
    floatSpeed: 0.72,
    floatAmp: 0.065,
    enterDelay: 0.24,
    mobileVisible: false,
  },
  // Foreground lower-right blush peony framing outer corner
  {
    id: "fg-peony-right",
    textureIndex: 2,
    basePos: [3.35, -1.25, 0.85],
    baseRot: [0.04, -0.1, -0.22],
    scale: 0.82,
    width: 1.58,
    height: 2.1,
    depthFactor: 0.82,
    floatSpeed: 0.86,
    floatAmp: 0.085,
    enterDelay: 0.28,
    mobileVisible: false,
  },
  // Upper-left floating ivory tulip cradling top of bouquet
  {
    id: "bg-tulip-left",
    textureIndex: 3,
    basePos: [-1.18, 1.32, -0.82],
    baseRot: [0, 0.08, 0.22],
    scale: 0.7,
    width: 1.2,
    height: 1.6,
    depthFactor: 0.24,
    floatSpeed: 0.76,
    floatAmp: 0.055,
    enterDelay: 0.34,
    mobileVisible: false,
  },
  // Background right eucalyptus sprig
  {
    id: "bg-eucalyptus-right",
    textureIndex: 4,
    basePos: [1.76, 0.08, -0.78],
    baseRot: [0, -0.06, -0.32],
    scale: 0.84,
    width: 1.6,
    height: 2.12,
    depthFactor: 0.26,
    floatSpeed: 0.68,
    floatAmp: 0.06,
    enterDelay: 0.38,
    mobileVisible: true,
  },
];

const PETAL_SPECS = [
  { pos: [-1.85, 0.42, 1.35] as [number, number, number], rot: [0.6, 0.3, 0.9] as [number, number, number], color: "#F2CCD9", scale: 0.75, speed: 0.9 },
  { pos: [1.62, 0.75, 1.28] as [number, number, number], rot: [-0.4, 0.5, -0.7] as [number, number, number], color: "#F8ECDC", scale: 0.65, speed: 1.05 },
  { pos: [-0.92, -1.35, 1.22] as [number, number, number], rot: [0.5, -0.4, 0.4] as [number, number, number], color: "#E7B9C9", scale: 0.72, speed: 0.82 },
  { pos: [2.1, -0.25, 1.15] as [number, number, number], rot: [0.3, 0.7, -0.5] as [number, number, number], color: "#F5DCE5", scale: 0.62, speed: 1.12 },
  { pos: [0.45, 1.55, 0.95] as [number, number, number], rot: [-0.5, 0.2, 0.6] as [number, number, number], color: "#F7E6A9", scale: 0.58, speed: 0.78 },
  { pos: [-2.25, -0.15, 0.55] as [number, number, number], rot: [0.4, -0.3, -0.8] as [number, number, number], color: "#DFB2C3", scale: 0.68, speed: 0.95 },
];

function SuspendedInstallation({
  isMobile,
  pointerRef,
  onReady,
}: {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onReady: () => void;
}) {
  const textures = useLoader(THREE.TextureLoader, [
    BOTANICAL_ASSETS.heroBouquet.texturePath,
    BOTANICAL_ASSETS.dustyRose.texturePath,
    BOTANICAL_ASSETS.blushPeony.texturePath,
    BOTANICAL_ASSETS.ivoryTulip.texturePath,
    BOTANICAL_ASSETS.eucalyptusSprig.texturePath,
  ]);

  useEffect(() => {
    textures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
    });
    onReady();
  }, [textures, onReady]);

  const { camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const itemRefs = useRef<(THREE.Mesh | null)[]>([]);
  const petalRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ribbonRef = useRef<THREE.Mesh>(null);
  const ivorySheetRef = useRef<THREE.Mesh>(null);
  const pinkSheetRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number | null>(null);
  const smoothedPointer = useRef({ x: 0, y: 0 });

  const visibleElements = useMemo(
    () => (isMobile ? HERO_ELEMENTS.filter((e) => e.mobileVisible) : HERO_ELEMENTS),
    [isMobile]
  );

  // Curved floral sprite geometries
  const planeGeometries = useMemo(
    () =>
      visibleElements.map((item) =>
        createCurvedFloralPlane(
          item.width,
          item.height,
          item.id === "center-bouquet" ? 0.14 : 0.08
        )
      ),
    [visibleElements]
  );

  // Real 3D suspended wrapping sheets (ivory & dusty petal-pink)
  const ivorySheetGeo = useMemo(
    () => createWrappingSheetGeometry(1.75, 2.55, 0.13, 0.36, -0.14),
    []
  );
  const pinkSheetGeo = useMemo(
    () => createWrappingSheetGeometry(1.65, 2.35, 0.14, 0.32, 0.16),
    []
  );

  // Real 3D flowing satin Ribbon Blue strip (gracefully slimmer silk ribbon beneath bouquet waist)
  const ribbonGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.85, -1.52, -0.35),
      new THREE.Vector3(-1.35, -1.08, 0.25),
      new THREE.Vector3(-0.18, -1.16, 0.42),
      new THREE.Vector3(0.95, -1.36, 0.35),
      new THREE.Vector3(2.15, -0.92, 0.08),
      new THREE.Vector3(3.2, -1.25, -0.35),
    ]);
    return createRibbonStripGeometry(curve, 96, 0.095, 0.38);
  }, []);

  const petalGeo = useMemo(() => createPetalGeometry(0.92), []);

  useEffect(() => {
    return () => {
      planeGeometries.forEach((g) => g.dispose());
      ivorySheetGeo.dispose();
      pinkSheetGeo.dispose();
      ribbonGeo.dispose();
      petalGeo.dispose();
    };
  }, [planeGeometries, ivorySheetGeo, pinkSheetGeo, ribbonGeo, petalGeo]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (startTimeRef.current === null) {
      startTimeRef.current = elapsed;
    }
    const localTime = elapsed - startTimeRef.current;

    // Restrained pointer parallax on desktop (keeps photo sprites physically realistic)
    const targetX = isMobile ? 0 : pointerRef.current.x;
    const targetY = isMobile ? 0 : pointerRef.current.y;
    smoothedPointer.current.x += (targetX - smoothedPointer.current.x) * 0.055;
    smoothedPointer.current.y += (targetY - smoothedPointer.current.y) * 0.055;

    const px = smoothedPointer.current.x;
    const py = smoothedPointer.current.y;

    // Very restrained camera shift (max ~5 degrees perspective)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px * 0.34, 0.06);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      (isMobile ? 0.1 : 0.05) + py * 0.22,
      0.06
    );
    camera.lookAt(0, isMobile ? -0.08 : -0.1, 0);

    // Animate floral items with staggered entrance + gentle layered float
    visibleElements.forEach((item, idx) => {
      const mesh = itemRefs.current[idx];
      if (!mesh) return;

      const t = Math.min(1, Math.max(0, (localTime - item.enterDelay) / 1.15));
      const easeOut = 1 - Math.pow(1 - t, 3);

      const mobileOffsetX =
        isMobile && item.id !== "center-bouquet" ? item.basePos[0] * 0.56 : item.basePos[0];
      const mobileOffsetY =
        isMobile && item.id === "center-bouquet"
          ? -0.28
          : isMobile
            ? item.basePos[1] * 0.82
            : item.basePos[1];

      const floatY = Math.sin(elapsed * item.floatSpeed + idx * 1.4) * item.floatAmp;
      const floatX = Math.cos(elapsed * item.floatSpeed * 0.7 + idx) * (item.floatAmp * 0.45);
      const enterLift = (1 - easeOut) * -0.45;

      mesh.position.x = mobileOffsetX + floatX + px * 0.26 * item.depthFactor;
      mesh.position.y = mobileOffsetY + floatY + enterLift + py * 0.18 * item.depthFactor;
      mesh.position.z = item.basePos[2];

      const mobileScale =
        isMobile && item.id === "center-bouquet"
          ? 0.84
          : isMobile
            ? item.scale * 0.72
            : item.scale;
      const finalScale = mobileScale * (0.94 + easeOut * 0.06);
      mesh.scale.setScalar(finalScale);

      mesh.rotation.z =
        item.baseRot[2] +
        Math.sin(elapsed * item.floatSpeed * 0.6 + idx) * 0.022 -
        px * 0.03 * item.depthFactor;
      mesh.rotation.y = item.baseRot[1] + px * 0.065 * item.depthFactor;
      mesh.rotation.x = item.baseRot[0] - py * 0.04 * item.depthFactor;
    });

    // Subtle breathing on 3D wrapping sheets behind the suspended hero
    if (ivorySheetRef.current) {
      ivorySheetRef.current.position.y =
        -0.25 + Math.sin(elapsed * 0.52) * 0.055 + py * 0.09;
      ivorySheetRef.current.rotation.z = 0.24 + Math.sin(elapsed * 0.4) * 0.025;
      ivorySheetRef.current.rotation.y = -0.18 + px * 0.06;
    }
    if (pinkSheetRef.current) {
      pinkSheetRef.current.position.y =
        -0.38 + Math.cos(elapsed * 0.48 + 0.8) * 0.06 + py * 0.1;
      pinkSheetRef.current.rotation.z = -0.28 + Math.cos(elapsed * 0.36) * 0.025;
      pinkSheetRef.current.rotation.y = 0.18 + px * 0.07;
    }

    // Gentle breeze undulation on 3D satin ribbon
    if (ribbonRef.current) {
      ribbonRef.current.position.y = Math.sin(elapsed * 0.85) * 0.055 + py * 0.12;
      ribbonRef.current.position.x = px * 0.18;
      ribbonRef.current.rotation.z = Math.sin(elapsed * 0.55) * 0.022;
      ribbonRef.current.rotation.x = Math.cos(elapsed * 0.65) * 0.04;
    }

    // Floating 3D petals
    petalRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = PETAL_SPECS[idx];
      if (!spec) return;
      mesh.position.x =
        spec.pos[0] * (isMobile ? 0.55 : 1) +
        Math.sin(elapsed * spec.speed * 0.55 + idx * 2) * 0.14 +
        px * 0.38;
      mesh.position.y =
        spec.pos[1] +
        Math.cos(elapsed * spec.speed * 0.65 + idx) * 0.16 +
        py * 0.26;
      mesh.rotation.x = spec.rot[0] + Math.sin(elapsed * spec.speed * 0.5 + idx) * 0.25;
      mesh.rotation.y = spec.rot[1] + elapsed * 0.18 * (idx % 2 === 0 ? 1 : -1);
      mesh.rotation.z = spec.rot[2] + Math.cos(elapsed * spec.speed * 0.4 + idx) * 0.2;
    });
  });

  return (
    <group ref={rootRef}>
      {/* Soft diffused Korean florist studio lighting */}
      <ambientLight intensity={1.42} color="#FFFBF5" />
      <directionalLight position={[4, 6, 6]} intensity={0.95} color="#FFF4E6" />
      <directionalLight position={[-5, 2, 4]} intensity={0.55} color="#F7E4EC" />
      <pointLight position={[0, -2, 3]} intensity={0.35} color="#E6F0F7" />

      {/* Suspended 3D sculpted florist wrapping sheets behind bouquet */}
      <mesh
        ref={ivorySheetRef}
        geometry={ivorySheetGeo}
        position={[isMobile ? -0.86 : -1.28, -0.22, -0.88]}
        rotation={[0.04, -0.16, 0.2]}
        scale={isMobile ? 0.66 : 0.84}
      >
        <meshPhysicalMaterial
          color="#FFF8EE"
          emissive="#FFF6EA"
          emissiveIntensity={0.22}
          roughness={0.9}
          metalness={0.0}
          sheen={0.35}
          sheenColor="#FFFFFF"
          side={THREE.DoubleSide}
          transparent
          opacity={0.72}
        />
      </mesh>

      <mesh
        ref={pinkSheetRef}
        geometry={pinkSheetGeo}
        position={[isMobile ? 0.88 : 1.32, -0.34, -0.84]}
        rotation={[0.05, 0.16, -0.22]}
        scale={isMobile ? 0.66 : 0.84}
      >
        <meshPhysicalMaterial
          color="#F8E1EA"
          emissive="#F6DCE7"
          emissiveIntensity={0.18}
          roughness={0.86}
          metalness={0.0}
          sheen={0.42}
          sheenColor="#FFF2F7"
          side={THREE.DoubleSide}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Photorealistic alpha-cutout botanical sprites on curved 3D planes */}
      {visibleElements.map((item, idx) => (
        <mesh
          key={item.id}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          geometry={planeGeometries[idx]}
          position={item.basePos}
          rotation={item.baseRot}
          renderOrder={item.id === "center-bouquet" ? 5 : idx + 1}
        >
          <meshStandardMaterial
            map={textures[item.textureIndex]}
            transparent
            alphaTest={0.08}
            roughness={0.88}
            metalness={0.0}
            side={THREE.DoubleSide}
            depthWrite={item.id === "center-bouquet"}
          />
        </mesh>
      ))}

      {/* Flowing 3D Satin Ribbon (Ribbon Journey Hero start) */}
      <mesh
        ref={ribbonRef}
        geometry={ribbonGeo}
        position={[0, -0.15, 0.45]}
        scale={isMobile ? 0.74 : 1}
        renderOrder={8}
      >
        <meshPhysicalMaterial
          color="#BFD2E2"
          roughness={0.32}
          metalness={0.04}
          clearcoat={0.42}
          clearcoatRoughness={0.35}
          sheen={0.85}
          sheenColor="#EDF4FA"
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Soft grounded studio shadow glow beneath bouquet */}
      <mesh
        position={[0.05, -2.52, -0.15]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[2.2, 1.0, 1]}
      >
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial
          color="#A18A76"
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>

      {/* Delicate 3D cupped floating flower petals */}
      {(isMobile ? PETAL_SPECS.slice(0, 3) : PETAL_SPECS).map((petal, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            petalRefs.current[idx] = el;
          }}
          geometry={petalGeo}
          position={petal.pos}
          rotation={petal.rot}
          scale={petal.scale}
          renderOrder={10}
        >
          <meshPhysicalMaterial
            color={petal.color}
            roughness={0.65}
            metalness={0.0}
            sheen={0.5}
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

export function HeroScene({ isMobile, inViewport, onReady }: HeroSceneProps) {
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
          position: [0, 0.05, isMobile ? 6.9 : 6.15],
          fov: isMobile ? 43 : 38,
          near: 0.1,
          far: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.03,
        }}
      >
        <Suspense fallback={null}>
          <SuspendedInstallation
            isMobile={isMobile}
            pointerRef={pointerRef}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

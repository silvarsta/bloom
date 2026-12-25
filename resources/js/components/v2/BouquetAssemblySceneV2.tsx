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

interface BouquetAssemblySceneV2Props {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  inViewport: boolean;
}

interface StemSpec {
  id: string;
  textureIndex: number; // 0: rose, 1: peony, 2: tulip, 3: eucalyptus
  width: number;
  height: number;
  startPos: [number, number, number];
  startRot: [number, number, number];
  startScale: number;
  endPos: [number, number, number];
  endRot: [number, number, number];
  endScale: number;
  arcLift: number;
  phaseOffset: number;
  renderOrder: number;
}

/**
 * Consistent 9-stem Korean spiral bouquet maintained across ALL 5 stages:
 * 1 (0.00-0.20): Suspended separately across 3D space
 * 2 (0.20-0.40): Converging along spiral arcs toward binding waist
 * 3 (0.40-0.60): Lush unwrapped hand-tied bouquet (stems visible, zero paper yet!)
 * 4 (0.60-0.80): Textured Ivory & Dusty Pink Korean paper sheets fold around stems
 * 5 (0.80-1.00): Photorealistic Satin Ribbon Blue bow + silk collar + greeting card complete the bouquet
 */
const STEMS_V2: StemSpec[] = [
  {
    id: "euc-left",
    textureIndex: 3,
    width: 1.98,
    height: 2.64,
    startPos: [-2.4, 0.95, -1.08],
    startRot: [0.03, 0.14, 0.44],
    startScale: 1.0,
    endPos: [-0.66, 0.54, -0.26],
    endRot: [0.02, 0.06, 0.34],
    endScale: 0.96,
    arcLift: 0.34,
    phaseOffset: 0.0,
    renderOrder: 4,
  },
  {
    id: "euc-right",
    textureIndex: 3,
    width: 1.98,
    height: 2.64,
    startPos: [2.42, 0.96, -1.0],
    startRot: [0.03, -0.14, -0.46],
    startScale: 0.98,
    endPos: [0.68, 0.5, -0.22],
    endRot: [0.02, -0.06, -0.36],
    endScale: 0.94,
    arcLift: 0.3,
    phaseOffset: 0.6,
    renderOrder: 5,
  },
  {
    id: "tulip-left",
    textureIndex: 2,
    width: 1.44,
    height: 1.92,
    startPos: [-1.7, 1.54, -0.32],
    startRot: [-0.03, 0.1, 0.3],
    startScale: 0.98,
    endPos: [-0.38, 0.88, -0.08],
    endRot: [0, 0.04, 0.2],
    endScale: 0.94,
    arcLift: 0.25,
    phaseOffset: 1.1,
    renderOrder: 6,
  },
  {
    id: "tulip-right",
    textureIndex: 2,
    width: 1.44,
    height: 1.92,
    startPos: [1.68, 1.48, -0.24],
    startRot: [-0.03, -0.12, -0.28],
    startScale: 1.0,
    endPos: [0.4, 0.84, -0.04],
    endRot: [0, -0.04, -0.21],
    endScale: 0.94,
    arcLift: 0.27,
    phaseOffset: 1.7,
    renderOrder: 7,
  },
  {
    id: "peony-left",
    textureIndex: 1,
    width: 1.76,
    height: 2.34,
    startPos: [-2.18, -0.52, 0.32],
    startRot: [0.05, 0.12, 0.26],
    startScale: 1.0,
    endPos: [-0.54, 0.26, 0.08],
    endRot: [0.02, 0.04, 0.2],
    endScale: 0.88,
    arcLift: 0.24,
    phaseOffset: 2.2,
    renderOrder: 8,
  },
  {
    id: "peony-right",
    textureIndex: 1,
    width: 1.76,
    height: 2.34,
    startPos: [2.2, -0.42, 0.4],
    startRot: [0.05, -0.12, -0.24],
    startScale: 0.98,
    endPos: [0.56, 0.22, 0.12],
    endRot: [0.02, -0.04, -0.21],
    endScale: 0.87,
    arcLift: 0.22,
    phaseOffset: 2.8,
    renderOrder: 9,
  },
  {
    id: "rose-center",
    textureIndex: 0,
    width: 1.62,
    height: 2.16,
    startPos: [0.06, 1.44, 0.54],
    startRot: [-0.03, 0.02, 0.05],
    startScale: 0.98,
    endPos: [0.0, 0.56, 0.18],
    endRot: [0, 0, -0.02],
    endScale: 0.88,
    arcLift: 0.2,
    phaseOffset: 3.3,
    renderOrder: 10,
  },
  {
    id: "rose-front-left",
    textureIndex: 0,
    width: 1.56,
    height: 2.08,
    startPos: [-1.18, -1.16, 0.78],
    startRot: [0.05, 0.1, 0.2],
    startScale: 0.94,
    endPos: [-0.29, 0.04, 0.25],
    endRot: [0.02, 0.04, 0.13],
    endScale: 0.82,
    arcLift: 0.24,
    phaseOffset: 3.9,
    renderOrder: 11,
  },
  {
    id: "rose-front-right",
    textureIndex: 0,
    width: 1.56,
    height: 2.08,
    startPos: [1.22, -1.1, 0.84],
    startRot: [0.05, -0.1, -0.2],
    startScale: 0.94,
    endPos: [0.28, 0.01, 0.28],
    endRot: [0.02, -0.04, -0.14],
    endScale: 0.82,
    arcLift: 0.24,
    phaseOffset: 4.5,
    renderOrder: 12,
  },
];

function smoothRange(value: number, start: number, end: number): number {
  const t = THREE.MathUtils.clamp((value - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3);
}

function createCottonCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(0, 0, 512, 384);
    ctx.strokeStyle = "rgba(189, 132, 153, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 464, 336);
    ctx.fillStyle = "#40343F";
    ctx.textAlign = "center";
    ctx.font = "italic 48px Georgia, serif";
    ctx.fillText("Untukmu,", 256, 194);
    ctx.fillStyle = "#6B5B69";
    ctx.font = "400 22px sans-serif";
    ctx.fillText("semoga hari ini mekar lembut.", 256, 246);
    ctx.fillStyle = "#BD8499";
    ctx.font = "500 15px sans-serif";
    ctx.fillText("BLOOM STUDIO", 256, 312);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function AssemblyWorldV2({
  progressRef,
  isMobile,
}: {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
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
      silkTex.repeat.set(2.5, 1);
    }
  }, [textures]);

  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const stemRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Stage 4: Textured photographic wrapping sheets (inner ivory -> outer dusty pink)
  const ivoryBackRef = useRef<THREE.Mesh>(null);
  const ivoryLeftRef = useRef<THREE.Mesh>(null);
  const ivoryRightRef = useRef<THREE.Mesh>(null);
  const pinkLeftRef = useRef<THREE.Mesh>(null);
  const pinkRightRef = useRef<THREE.Mesh>(null);
  const pinkSkirtRef = useRef<THREE.Mesh>(null);

  // Stage 5: Volumetric silk collar + photorealistic Satin Ribbon Blue bow + cotton greeting card
  const silkCollarRef = useRef<THREE.Mesh>(null);
  const satinBowRef = useRef<THREE.Mesh>(null);
  const cardRef = useRef<THREE.Mesh>(null);
  const petalsRef = useRef<(THREE.Mesh | null)[]>([]);

  const cardTexture = useMemo(() => createCottonCardTexture(), []);

  const stemGeos = useMemo(
    () => STEMS_V2.map((s) => createCurvedFloralPlane(s.width, s.height, 0.095)),
    []
  );
  const backPaperGeo = useMemo(() => createCurvedFloralPlane(2.75, 3.65, 0.24), []);
  const wingPaperGeo = useMemo(() => createCurvedFloralPlane(2.15, 2.9, 0.22), []);
  const frontSkirtGeo = useMemo(() => createCurvedFloralPlane(1.72, 2.25, 0.18), []);
  const bowGeo = useMemo(() => createCurvedFloralPlane(1.75, 1.73, 0.14), []);

  const collarGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.48, 0.02, -0.04),
      new THREE.Vector3(-0.28, -0.01, 0.34),
      new THREE.Vector3(0.0, -0.02, 0.42),
      new THREE.Vector3(0.28, -0.01, 0.34),
      new THREE.Vector3(0.48, 0.02, -0.04),
    ]);
    return createRibbonStripGeometry(curve, 64, 0.13, 0.06);
  }, []);

  const petalGeo = useMemo(() => createPetalGeometry(0.88), []);

  useEffect(() => {
    return () => {
      stemGeos.forEach((g) => g.dispose());
      backPaperGeo.dispose();
      wingPaperGeo.dispose();
      frontSkirtGeo.dispose();
      bowGeo.dispose();
      collarGeo.dispose();
      petalGeo.dispose();
      cardTexture.dispose();
    };
  }, [
    stemGeos,
    backPaperGeo,
    wingPaperGeo,
    frontSkirtGeo,
    bowGeo,
    collarGeo,
    petalGeo,
    cardTexture,
  ]);

  const smoothP = useRef(0);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    smoothP.current += (progressRef.current - smoothP.current) * 0.12;
    const p = smoothP.current;

    // 5 clear deterministic ranges:
    // Stage 1 (0.00-0.20): Suspended separately -> camera gently pushes in
    // Stage 2 (0.20-0.42): Moving toward binding waist
    // Stage 3 (0.42-0.60): Lush unwrapped bouquet poise (stems only!)
    // Stage 4 (0.60-0.80): Inner ivory paper -> outer dusty pink paper wrap
    // Stage 5 (0.80-1.00): Satin ribbon bow + silk collar + greeting card + finale radiance
    const stage1Zoom = smoothRange(p, 0.0, 0.2);
    const stage3Poise = smoothRange(p, 0.4, 0.6);
    const ivoryT = easeOutCubic(smoothRange(p, 0.6, 0.72));
    const pinkT = easeOutCubic(smoothRange(p, 0.67, 0.8));
    const ribbonT = easeOutCubic(smoothRange(p, 0.8, 0.92));
    const cardT = easeOutCubic(smoothRange(p, 0.85, 0.95));
    const finaleT = smoothRange(p, 0.9, 1.0);

    // Cinematic camera choreography
    const baseZ = isMobile ? 8.0 : 6.95;
    const camZ = baseZ - stage1Zoom * 0.68 - stage3Poise * 0.12 + finaleT * 0.42;
    const camY = (isMobile ? 0.18 : 0.04) + Math.sin(p * Math.PI) * 0.1 - finaleT * 0.04;
    const camX = isMobile ? 0 : THREE.MathUtils.lerp(0.1, 0.22, finaleT);
    camera.position.set(camX, camY, camZ);
    camera.lookAt(isMobile ? 0 : 0.24, -0.06, 0);

    if (groupRef.current) {
      const mobileScale = isMobile ? 0.76 : 0.88;
      groupRef.current.scale.setScalar(mobileScale * (1 + finaleT * 0.035));
      groupRef.current.position.x = isMobile ? 0 : 1.34;
      groupRef.current.position.y =
        (isMobile ? 0.26 : -0.14) + Math.sin(elapsed * 0.7) * 0.025 * (0.35 + finaleT * 0.65);
      // Gentle studio presentation angle (subtle in unwrapped Stage 3 & finale Stage 5)
      groupRef.current.rotation.y =
        Math.sin(elapsed * 0.45) * 0.055 * (stage3Poise * 0.5 + finaleT * 0.5);
    }

    // Stages 1 -> 2 -> 3: Individual stems gather smoothly into unwrapped spiral bouquet
    STEMS_V2.forEach((stem, idx) => {
      const mesh = stemRefs.current[idx];
      if (!mesh) return;

      const stagger = idx * 0.015;
      const gather = easeOutCubic(smoothRange(p, 0.18 + stagger, 0.41 + stagger));

      const floatAmp = (1 - gather * 0.88) * 0.085;
      const floatY = Math.sin(elapsed * 0.85 + stem.phaseOffset) * floatAmp;
      const floatX = Math.cos(elapsed * 0.65 + stem.phaseOffset) * floatAmp * 0.45;
      const arc = Math.sin(gather * Math.PI) * stem.arcLift;

      // Keep Stage 1 scattered blooms cleanly right of unboxed desktop typography
      const sx = isMobile ? stem.startPos[0] * 0.65 : stem.startPos[0] * 0.72 + 0.36;
      const sy = stem.startPos[1] * (isMobile ? 0.85 : 0.92);

      mesh.position.x = THREE.MathUtils.lerp(sx, stem.endPos[0], gather) + floatX;
      mesh.position.y = THREE.MathUtils.lerp(sy, stem.endPos[1], gather) + arc + floatY;
      mesh.position.z = THREE.MathUtils.lerp(stem.startPos[2], stem.endPos[2], gather);

      mesh.rotation.x = THREE.MathUtils.lerp(stem.startRot[0], stem.endRot[0], gather);
      mesh.rotation.y = THREE.MathUtils.lerp(stem.startRot[1], stem.endRot[1], gather);
      mesh.rotation.z =
        THREE.MathUtils.lerp(stem.startRot[2], stem.endRot[2], gather) +
        Math.sin(elapsed * 0.7 + stem.phaseOffset) * 0.014 * (1 - gather * 0.7);

      mesh.scale.setScalar(THREE.MathUtils.lerp(stem.startScale, stem.endScale, gather));
    });

    // Stage 4A: Inner Porcelain Ivory folded wrapping sheets sweep in FIRST (0.60 -> 0.72)
    if (ivoryBackRef.current) {
      ivoryBackRef.current.visible = ivoryT > 0.005;
      ivoryBackRef.current.position.set(
        0,
        THREE.MathUtils.lerp(-2.5, -0.05, ivoryT),
        THREE.MathUtils.lerp(-1.6, -0.48, ivoryT)
      );
      ivoryBackRef.current.rotation.set(THREE.MathUtils.lerp(0.32, 0.03, ivoryT), 0, 0);
      ivoryBackRef.current.scale.setScalar(0.75 + ivoryT * 0.28);
    }
    if (ivoryLeftRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.61, 0.73));
      ivoryLeftRef.current.visible = t > 0.005;
      ivoryLeftRef.current.position.set(
        THREE.MathUtils.lerp(-2.4, -0.66, t),
        THREE.MathUtils.lerp(-1.55, -0.18, t),
        THREE.MathUtils.lerp(-0.9, -0.34, t)
      );
      ivoryLeftRef.current.rotation.set(0.04, THREE.MathUtils.lerp(-0.65, -0.24, t), THREE.MathUtils.lerp(0.55, 0.24, t));
      ivoryLeftRef.current.scale.setScalar(0.74 + t * 0.28);
    }
    if (ivoryRightRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.62, 0.74));
      ivoryRightRef.current.visible = t > 0.005;
      ivoryRightRef.current.position.set(
        THREE.MathUtils.lerp(2.4, 0.66, t),
        THREE.MathUtils.lerp(-1.55, -0.18, t),
        THREE.MathUtils.lerp(-0.9, -0.32, t)
      );
      ivoryRightRef.current.rotation.set(0.04, THREE.MathUtils.lerp(0.65, 0.24, t), THREE.MathUtils.lerp(-0.55, -0.24, t));
      ivoryRightRef.current.scale.setScalar(0.74 + t * 0.28);
    }

    // Stage 4B: Outer Dusty Pink textured sheets wrap around the ivory layer (0.67 -> 0.80)
    if (pinkLeftRef.current) {
      pinkLeftRef.current.visible = pinkT > 0.005;
      pinkLeftRef.current.position.set(
        THREE.MathUtils.lerp(-1.52, -0.84, pinkT),
        THREE.MathUtils.lerp(-1.95, -0.34, pinkT),
        THREE.MathUtils.lerp(-0.55, -0.28, pinkT)
      );
      pinkLeftRef.current.rotation.set(0.05, THREE.MathUtils.lerp(-0.6, -0.28, pinkT), THREE.MathUtils.lerp(0.45, 0.28, pinkT));
      pinkLeftRef.current.scale.setScalar(0.76 + pinkT * 0.28);
    }
    if (pinkRightRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.69, 0.81));
      pinkRightRef.current.visible = t > 0.005;
      pinkRightRef.current.position.set(
        THREE.MathUtils.lerp(2.9, 0.86, t),
        THREE.MathUtils.lerp(-1.75, -0.34, t),
        THREE.MathUtils.lerp(-0.6, -0.26, t)
      );
      pinkRightRef.current.rotation.set(0.05, THREE.MathUtils.lerp(0.75, 0.28, t), THREE.MathUtils.lerp(-0.58, -0.28, t));
      pinkRightRef.current.scale.setScalar(0.76 + t * 0.28);
    }
    if (pinkSkirtRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.71, 0.81));
      pinkSkirtRef.current.visible = t > 0.005;
      // Lower front stem-wrapper sits strictly below the flower heads (y = -1.28)
      pinkSkirtRef.current.position.set(
        0,
        THREE.MathUtils.lerp(-2.7, -1.28, t),
        THREE.MathUtils.lerp(0.85, 0.3, t)
      );
      pinkSkirtRef.current.rotation.set(THREE.MathUtils.lerp(-0.35, -0.05, t), 0, 0);
      pinkSkirtRef.current.scale.set(0.74 + t * 0.26, 0.65 + t * 0.26, 1);
    }

    // Stage 5: Volumetric silk waist collar + photorealistic Satin Ribbon Blue bow + greeting card
    if (silkCollarRef.current) {
      silkCollarRef.current.visible = ribbonT > 0.005;
      silkCollarRef.current.position.set(0, -0.82, 0.04);
      silkCollarRef.current.scale.set(Math.max(0.001, ribbonT), Math.max(0.001, ribbonT), 1);
    }
    if (satinBowRef.current) {
      const bowT = easeOutCubic(smoothRange(p, 0.82, 0.94));
      satinBowRef.current.visible = bowT > 0.005;
      satinBowRef.current.position.set(
        0,
        THREE.MathUtils.lerp(-1.62, -1.32, bowT),
        THREE.MathUtils.lerp(0.95, 0.44, bowT)
      );
      satinBowRef.current.scale.setScalar(0.72 + bowT * 0.28);
      satinBowRef.current.rotation.z = Math.sin(elapsed * 1.1) * 0.015 * finaleT;
    }

    if (cardRef.current) {
      cardRef.current.visible = cardT > 0.005;
      cardRef.current.position.set(
        THREE.MathUtils.lerp(1.5, 0.76, cardT),
        THREE.MathUtils.lerp(1.48, 0.84, cardT),
        THREE.MathUtils.lerp(0.65, 0.16, cardT)
      );
      cardRef.current.rotation.set(0.04, THREE.MathUtils.lerp(-0.4, -0.14, cardT), THREE.MathUtils.lerp(-0.38, -0.2, cardT));
      cardRef.current.scale.setScalar(0.68 + cardT * 0.32);
    }

    petalsRef.current.forEach((petal, idx) => {
      if (!petal) return;
      petal.visible = finaleT > 0.02;
      const angle = idx * 1.2 + elapsed * 0.28;
      const radius = 1.75 + (idx % 3) * 0.32;
      petal.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 0.85 + idx) * 1.18 + 0.12,
        0.6 + Math.sin(idx) * 0.35
      );
      petal.rotation.set(elapsed * 0.38 + idx, elapsed * 0.28 + idx, idx * 0.5);
      petal.scale.setScalar(finaleT * (0.58 + (idx % 2) * 0.2));
    });
  });

  return (
    <>
      <ambientLight intensity={1.48} color="#FFFBF5" />
      <directionalLight position={[4.5, 6, 5.5]} intensity={0.98} color="#FFF3E4" />
      <directionalLight position={[-4.5, 2.5, 4.5]} intensity={0.62} color="#F7E4EC" />
      <pointLight position={[0, -1.5, 3.2]} intensity={0.38} color="#DCE9F5" />

      <group ref={groupRef}>
        {/* STAGE 4A: TEXTURED PORCELAIN IVORY PAPER LAYER (INNER) */}
        <mesh ref={ivoryBackRef} geometry={backPaperGeo} renderOrder={0}>
          <meshStandardMaterial map={textures[4]} transparent alphaTest={0.05} roughness={0.9} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh ref={ivoryLeftRef} geometry={wingPaperGeo} renderOrder={1}>
          <meshStandardMaterial map={textures[4]} transparent alphaTest={0.05} roughness={0.9} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh ref={ivoryRightRef} geometry={wingPaperGeo} renderOrder={1}>
          <meshStandardMaterial map={textures[4]} transparent alphaTest={0.05} roughness={0.9} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>

        {/* STAGE 4B: TEXTURED DUSTY PETAL PINK PAPER LAYER (OUTER WINGS) */}
        <mesh ref={pinkLeftRef} geometry={wingPaperGeo} renderOrder={2}>
          <meshStandardMaterial map={textures[5]} transparent alphaTest={0.05} roughness={0.86} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh ref={pinkRightRef} geometry={wingPaperGeo} renderOrder={2}>
          <meshStandardMaterial map={textures[5]} transparent alphaTest={0.05} roughness={0.86} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>

        {/* STAGES 1-3: 9 CONSISTENT PHOTOREALISTIC BOTANICAL STEMS */}
        {STEMS_V2.map((stem, idx) => (
          <mesh
            key={stem.id}
            ref={(el) => {
              stemRefs.current[idx] = el;
            }}
            geometry={stemGeos[idx]}
            position={stem.startPos}
            rotation={stem.startRot}
            renderOrder={stem.renderOrder}
          >
            <meshStandardMaterial
              map={textures[stem.textureIndex]}
              transparent
              alphaTest={0.08}
              roughness={0.86}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}

        {/* STAGE 5: COTTON GREETING CARD */}
        <mesh ref={cardRef} renderOrder={13}>
          <boxGeometry args={[0.72, 0.54, 0.012]} />
          <meshStandardMaterial map={cardTexture} roughness={0.88} />
        </mesh>

        {/* STAGE 4B: LOWER FRONT PETAL PINK STEM SKIRT */}
        <mesh ref={pinkSkirtRef} geometry={frontSkirtGeo} renderOrder={14}>
          <meshStandardMaterial map={textures[5]} transparent alphaTest={0.05} roughness={0.84} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>

        {/* STAGE 5: VOLUMETRIC SILK COLLAR & PHOTOREALISTIC SATIN RIBBON BLUE BOW */}
        <mesh ref={silkCollarRef} geometry={collarGeo} renderOrder={15}>
          <meshPhysicalMaterial
            map={textures[7]}
            roughness={0.25}
            clearcoat={0.5}
            sheen={0.95}
            sheenColor="#F4F9FD"
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh ref={satinBowRef} geometry={bowGeo} renderOrder={16}>
          <meshStandardMaterial
            map={textures[6]}
            transparent
            alphaTest={0.06}
            roughness={0.35}
            metalness={0.04}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* FINALE DRIFTING PETALS */}
        {[0, 1, 2, 3, 4].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              petalsRef.current[idx] = el;
            }}
            geometry={petalGeo}
            renderOrder={18}
          >
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? "#F4D3DF" : "#FAF0DF"}
              roughness={0.6}
              sheen={0.5}
              sheenColor="#FFFFFF"
              side={THREE.DoubleSide}
              transparent
              opacity={0.92}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function BouquetAssemblySceneV2({
  progressRef,
  isMobile,
  inViewport,
}: BouquetAssemblySceneV2Props) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{
          position: [isMobile ? 0 : 0.1, 0.04, isMobile ? 8.0 : 6.95],
          fov: isMobile ? 42 : 36,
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
          <AssemblyWorldV2 progressRef={progressRef} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}

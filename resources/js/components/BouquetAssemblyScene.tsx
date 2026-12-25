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

interface BouquetAssemblySceneProps {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  inViewport: boolean;
}

interface StemChoreography {
  id: string;
  textureIndex: number; // 0: rose, 1: peony, 2: tulip, 3: eucalyptus
  width: number;
  height: number;
  // Scene A: scattered atelier positions
  startPos: [number, number, number];
  startRot: [number, number, number];
  startScale: number;
  // Scene B-E: gathered spiral hand-tied bouquet positions
  endPos: [number, number, number];
  endRot: [number, number, number];
  endScale: number;
  arcLift: number;
  phaseOffset: number;
  renderOrder: number;
}

/**
 * 9 cohesive botanical stems that converge into a balanced Korean spiral bouquet.
 * Binding waist sits around y = -0.82.
 */
const STEM_CHOREOGRAPHY: StemChoreography[] = [
  // Back foliage wings (Eucalyptus & Baby's Breath)
  {
    id: "euc-left",
    textureIndex: 3,
    width: 1.9,
    height: 2.52,
    startPos: [-2.45, 0.88, -1.05],
    startRot: [0.02, 0.14, 0.42],
    startScale: 0.98,
    endPos: [-0.62, 0.56, -0.26],
    endRot: [0.02, 0.06, 0.34],
    endScale: 0.96,
    arcLift: 0.32,
    phaseOffset: 0.0,
    renderOrder: 1,
  },
  {
    id: "euc-right",
    textureIndex: 3,
    width: 1.9,
    height: 2.52,
    startPos: [2.42, 0.94, -0.96],
    startRot: [0.02, -0.14, -0.45],
    startScale: 0.96,
    endPos: [0.64, 0.52, -0.22],
    endRot: [0.02, -0.06, -0.36],
    endScale: 0.94,
    arcLift: 0.28,
    phaseOffset: 0.6,
    renderOrder: 2,
  },
  // Upper graceful Ivory French Tulips
  {
    id: "tulip-left",
    textureIndex: 2,
    width: 1.38,
    height: 1.84,
    startPos: [-1.72, 1.48, -0.28],
    startRot: [-0.02, 0.1, 0.28],
    startScale: 0.96,
    endPos: [-0.36, 0.88, -0.08],
    endRot: [0, 0.04, 0.19],
    endScale: 0.92,
    arcLift: 0.24,
    phaseOffset: 1.1,
    renderOrder: 3,
  },
  {
    id: "tulip-right",
    textureIndex: 2,
    width: 1.38,
    height: 1.84,
    startPos: [1.65, 1.42, -0.22],
    startRot: [-0.02, -0.12, -0.26],
    startScale: 0.98,
    endPos: [0.38, 0.84, -0.04],
    endRot: [0, -0.04, -0.21],
    endScale: 0.93,
    arcLift: 0.26,
    phaseOffset: 1.7,
    renderOrder: 4,
  },
  // Lush mid Blush Peonies
  {
    id: "peony-left",
    textureIndex: 1,
    width: 1.68,
    height: 2.24,
    startPos: [-2.18, -0.58, 0.35],
    startRot: [0.04, 0.12, 0.24],
    startScale: 0.98,
    endPos: [-0.52, 0.28, 0.06],
    endRot: [0.02, 0.04, 0.2],
    endScale: 0.86,
    arcLift: 0.22,
    phaseOffset: 2.2,
    renderOrder: 5,
  },
  {
    id: "peony-right",
    textureIndex: 1,
    width: 1.68,
    height: 2.24,
    startPos: [2.2, -0.45, 0.42],
    startRot: [0.04, -0.12, -0.22],
    startScale: 0.96,
    endPos: [0.54, 0.24, 0.1],
    endRot: [0.02, -0.04, -0.21],
    endScale: 0.85,
    arcLift: 0.2,
    phaseOffset: 2.8,
    renderOrder: 6,
  },
  // Focal heart Dusty Pink Garden Roses
  {
    id: "rose-top-center",
    textureIndex: 0,
    width: 1.56,
    height: 2.08,
    startPos: [0.08, 1.38, 0.56],
    startRot: [-0.03, 0.02, 0.05],
    startScale: 0.96,
    endPos: [0.0, 0.56, 0.15],
    endRot: [0, 0, -0.02],
    endScale: 0.86,
    arcLift: 0.18,
    phaseOffset: 3.3,
    renderOrder: 7,
  },
  {
    id: "rose-front-left",
    textureIndex: 0,
    width: 1.52,
    height: 2.02,
    startPos: [-1.15, -1.15, 0.78],
    startRot: [0.05, 0.1, 0.18],
    startScale: 0.92,
    endPos: [-0.28, 0.05, 0.22],
    endRot: [0.02, 0.04, 0.13],
    endScale: 0.8,
    arcLift: 0.24,
    phaseOffset: 3.9,
    renderOrder: 8,
  },
  {
    id: "rose-front-right",
    textureIndex: 0,
    width: 1.52,
    height: 2.02,
    startPos: [1.18, -1.08, 0.82],
    startRot: [0.05, -0.1, -0.18],
    startScale: 0.92,
    endPos: [0.27, 0.02, 0.25],
    endRot: [0.02, -0.04, -0.14],
    endScale: 0.8,
    arcLift: 0.24,
    phaseOffset: 4.5,
    renderOrder: 9,
  },
];

function smoothRange(value: number, start: number, end: number): number {
  const t = THREE.MathUtils.clamp((value - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 3);
}

/**
 * Creates a crisp procedural cotton-paper greeting card canvas texture ("Untukmu").
 */
function createGreetingCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Warm handmade cotton cardstock
    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(0, 0, 512, 384);

    // Subtle double hairline frame
    ctx.strokeStyle = "rgba(189, 132, 153, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 464, 336);
    ctx.strokeStyle = "rgba(64, 52, 63, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(34, 34, 444, 316);

    // Small minimal botanical sprig mark
    ctx.strokeStyle = "#9C657A";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(256, 76);
    ctx.quadraticCurveTo(252, 114, 260, 136);
    ctx.stroke();

    ctx.fillStyle = "#F5DCE5";
    ctx.beginPath();
    ctx.ellipse(244, 98, 12, 7, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(268, 108, 12, 7, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Editorial typography
    ctx.fillStyle = "#40343F";
    ctx.textAlign = "center";
    ctx.font = "italic 46px Georgia, serif";
    ctx.fillText("Untukmu,", 256, 206);

    ctx.fillStyle = "#6B5B69";
    ctx.font = "400 22px sans-serif";
    ctx.fillText("semoga hari ini mekar lembut.", 256, 256);

    ctx.fillStyle = "#BD8499";
    ctx.font = "500 15px sans-serif";
    ctx.fillText("BLOOM STUDIO", 256, 316);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function AssemblyWorld({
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
  ]);

  useEffect(() => {
    textures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
    });
  }, [textures]);

  const { camera } = useThree();
  const bouquetGroupRef = useRef<THREE.Group>(null);
  const stemRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Inner Porcelain Ivory wrapping sheets (3 sculpted layers)
  const ivoryBackRef = useRef<THREE.Mesh>(null);
  const ivoryLeftRef = useRef<THREE.Mesh>(null);
  const ivoryRightRef = useRef<THREE.Mesh>(null);

  // Outer Petal Pink wrapping sheets (3 sculpted layers)
  const pinkLeftRef = useRef<THREE.Mesh>(null);
  const pinkRightRef = useRef<THREE.Mesh>(null);
  const pinkFrontSkirtRef = useRef<THREE.Mesh>(null);

  // Ribbon Blue 3D satin bow group
  const ribbonGroupRef = useRef<THREE.Group>(null);
  const ribbonCollarRef = useRef<THREE.Mesh>(null);
  const bowLeftRef = useRef<THREE.Mesh>(null);
  const bowRightRef = useRef<THREE.Mesh>(null);
  const tailLeftRef = useRef<THREE.Mesh>(null);
  const tailRightRef = useRef<THREE.Mesh>(null);

  // Greeting card tucked into the bouquet
  const cardRef = useRef<THREE.Mesh>(null);

  // Finale aura petals
  const finalePetalsRef = useRef<(THREE.Mesh | null)[]>([]);

  const cardTexture = useMemo(() => createGreetingCardTexture(), []);

  // Curved floral sprite planes
  const stemGeos = useMemo(
    () =>
      STEM_CHOREOGRAPHY.map((s) =>
        createCurvedFloralPlane(s.width, s.height, 0.085)
      ),
    []
  );

  // 3D sculpted wrapping sheet geometries (distinct folds for inner ivory vs outer petal pink)
  const ivoryBackGeo = useMemo(
    () => createWrappingSheetGeometry(2.35, 3.15, 0.14, 0.42, 0.0),
    []
  );
  const ivoryWingGeo = useMemo(
    () => createWrappingSheetGeometry(1.75, 2.75, 0.16, 0.34, 0.14),
    []
  );
  const pinkOuterGeo = useMemo(
    () => createWrappingSheetGeometry(1.92, 2.9, 0.18, 0.38, 0.18),
    []
  );
  const pinkFrontGeo = useMemo(
    () => createWrappingSheetGeometry(1.62, 1.95, 0.13, 0.28, 0.02),
    []
  );

  // 3D Satin Ribbon geometries: refined silky collar, twin teardrop bow loops, twin cascading tails
  const collarGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.44, 0.02, -0.02),
      new THREE.Vector3(-0.26, -0.01, 0.26),
      new THREE.Vector3(0.0, -0.02, 0.34),
      new THREE.Vector3(0.26, -0.01, 0.26),
      new THREE.Vector3(0.44, 0.02, -0.02),
    ]);
    return createRibbonStripGeometry(curve, 64, 0.105, 0.06);
  }, []);

  const bowLeftGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.02, 0.0, 0.35),
      new THREE.Vector3(-0.28, 0.17, 0.44),
      new THREE.Vector3(-0.48, 0.05, 0.4),
      new THREE.Vector3(-0.36, -0.12, 0.35),
      new THREE.Vector3(-0.02, -0.02, 0.35),
    ]);
    return createRibbonStripGeometry(curve, 72, 0.115, 0.22);
  }, []);

  const bowRightGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.0, 0.35),
      new THREE.Vector3(0.28, 0.17, 0.44),
      new THREE.Vector3(0.48, 0.05, 0.4),
      new THREE.Vector3(0.36, -0.12, 0.35),
      new THREE.Vector3(0.02, -0.02, 0.35),
    ]);
    return createRibbonStripGeometry(curve, 72, 0.115, -0.22);
  }, []);

  const tailLeftGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.03, -0.03, 0.36),
      new THREE.Vector3(-0.18, -0.38, 0.4),
      new THREE.Vector3(-0.28, -0.76, 0.34),
      new THREE.Vector3(-0.42, -1.16, 0.28),
    ]);
    return createRibbonStripGeometry(curve, 64, 0.098, 0.36);
  }, []);

  const tailRightGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.03, -0.03, 0.36),
      new THREE.Vector3(0.18, -0.36, 0.41),
      new THREE.Vector3(0.28, -0.78, 0.34),
      new THREE.Vector3(0.38, -1.22, 0.27),
    ]);
    return createRibbonStripGeometry(curve, 64, 0.098, -0.36);
  }, []);

  const petalGeo = useMemo(() => createPetalGeometry(0.85), []);

  useEffect(() => {
    return () => {
      stemGeos.forEach((g) => g.dispose());
      ivoryBackGeo.dispose();
      ivoryWingGeo.dispose();
      pinkOuterGeo.dispose();
      pinkFrontGeo.dispose();
      collarGeo.dispose();
      bowLeftGeo.dispose();
      bowRightGeo.dispose();
      tailLeftGeo.dispose();
      tailRightGeo.dispose();
      petalGeo.dispose();
      cardTexture.dispose();
    };
  }, [
    stemGeos,
    ivoryBackGeo,
    ivoryWingGeo,
    pinkOuterGeo,
    pinkFrontGeo,
    collarGeo,
    bowLeftGeo,
    bowRightGeo,
    tailLeftGeo,
    tailRightGeo,
    petalGeo,
    cardTexture,
  ]);

  // Deterministic smoothed scroll progress for silky scrubbing
  const smoothP = useRef(0);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    const targetP = progressRef.current;
    smoothP.current += (targetP - smoothP.current) * 0.12;
    const p = smoothP.current;

    // Stage progress curves (deterministic & reversible)
    const sceneAFocus = smoothRange(p, 0.0, 0.22);
    const gatherT = easeOutCubic(smoothRange(p, 0.19, 0.45));
    const ivoryWrapT = easeOutCubic(smoothRange(p, 0.44, 0.6));
    const pinkWrapT = easeOutCubic(smoothRange(p, 0.52, 0.7));
    const ribbonT = easeOutCubic(smoothRange(p, 0.68, 0.84));
    const cardT = easeOutCubic(smoothRange(p, 0.76, 0.88));
    const finaleT = smoothRange(p, 0.86, 1.0);

    // Camera choreography: move subtly closer in Scene A, settle into proud atelier frame in Scene E
    const baseCamZ = isMobile ? 7.9 : 7.05;
    const camZ =
      baseCamZ - sceneAFocus * 0.65 + finaleT * 0.45;
    const camY =
      (isMobile ? 0.12 : 0.06) +
      Math.sin(p * Math.PI) * 0.1 -
      finaleT * 0.06;
    const camX = isMobile ? 0 : THREE.MathUtils.lerp(0.18, 0.26, finaleT);

    camera.position.set(camX, camY, camZ);
    camera.lookAt(isMobile ? 0 : 0.18, -0.08, 0);

    // Subtle poised studio presentation sway for the unified bouquet group
    if (bouquetGroupRef.current) {
      const mobileScale = isMobile ? 0.78 : 0.84;
      bouquetGroupRef.current.scale.setScalar(mobileScale * (1 + finaleT * 0.03));
      bouquetGroupRef.current.position.x = isMobile ? 0 : 1.05;
      bouquetGroupRef.current.position.y =
        (isMobile ? 0.14 : -0.18) +
        Math.sin(elapsed * 0.7) * 0.025 * (0.4 + finaleT * 0.6);
      // Restrained gentle poise rotation (never exposes flat sprite edges)
      bouquetGroupRef.current.rotation.y =
        Math.sin(elapsed * 0.45) * 0.055 * finaleT + (gatherT - 0.5) * 0.035;
      bouquetGroupRef.current.rotation.z =
        Math.cos(elapsed * 0.35) * 0.012 * finaleT;
    }

    // 1. Animate all 9 botanical stems from scattered atelier (Scene A) to spiral bouquet (Scene B)
    STEM_CHOREOGRAPHY.forEach((stem, idx) => {
      const mesh = stemRefs.current[idx];
      if (!mesh) return;

      // Slight per-stem stagger so flowers glide together organically
      const stagger = idx * 0.016;
      const localGather = easeOutCubic(
        smoothRange(p, 0.18 + stagger, 0.41 + stagger)
      );

      const floatAmp = (1 - localGather * 0.86) * 0.085;
      const floatY = Math.sin(elapsed * 0.85 + stem.phaseOffset) * floatAmp;
      const floatX = Math.cos(elapsed * 0.65 + stem.phaseOffset) * floatAmp * 0.5;

      // Parabolic arc lift mid-transition so flowers dance gracefully
      const arc = Math.sin(localGather * Math.PI) * stem.arcLift;

      const sx = stem.startPos[0] * (isMobile ? 0.68 : 1);
      const sy = stem.startPos[1] * (isMobile ? 0.88 : 1);

      mesh.position.x = THREE.MathUtils.lerp(sx, stem.endPos[0], localGather) + floatX;
      mesh.position.y = THREE.MathUtils.lerp(sy, stem.endPos[1], localGather) + arc + floatY;
      mesh.position.z = THREE.MathUtils.lerp(stem.startPos[2], stem.endPos[2], localGather);

      mesh.rotation.x = THREE.MathUtils.lerp(stem.startRot[0], stem.endRot[0], localGather);
      mesh.rotation.y = THREE.MathUtils.lerp(stem.startRot[1], stem.endRot[1], localGather);
      mesh.rotation.z =
        THREE.MathUtils.lerp(stem.startRot[2], stem.endRot[2], localGather) +
        Math.sin(elapsed * 0.7 + stem.phaseOffset) * 0.015 * (1 - localGather * 0.7);

      const s = THREE.MathUtils.lerp(stem.startScale, stem.endScale, localGather);
      mesh.scale.setScalar(s);
    });

    // 2. Scene C — Inner Porcelain Ivory wrapping sheets fold in FIRST
    if (ivoryBackRef.current) {
      ivoryBackRef.current.visible = ivoryWrapT > 0.005;
      ivoryBackRef.current.position.set(
        0,
        THREE.MathUtils.lerp(-2.35, -0.18, ivoryWrapT),
        THREE.MathUtils.lerp(-1.55, -0.44, ivoryWrapT)
      );
      ivoryBackRef.current.rotation.set(
        THREE.MathUtils.lerp(0.35, 0.04, ivoryWrapT),
        0,
        0
      );
      ivoryBackRef.current.scale.set(
        0.72 + ivoryWrapT * 0.34,
        0.7 + ivoryWrapT * 0.34,
        0.65 + ivoryWrapT * 0.35
      );
    }

    if (ivoryLeftRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.46, 0.61));
      ivoryLeftRef.current.visible = t > 0.005;
      ivoryLeftRef.current.position.set(
        THREE.MathUtils.lerp(-2.2, -0.68, t),
        THREE.MathUtils.lerp(-1.45, -0.34, t),
        THREE.MathUtils.lerp(-0.9, -0.16, t)
      );
      ivoryLeftRef.current.rotation.set(
        0.04,
        THREE.MathUtils.lerp(-0.75, -0.32, t),
        THREE.MathUtils.lerp(0.55, 0.24, t)
      );
      ivoryLeftRef.current.scale.setScalar(0.68 + t * 0.32);
    }

    if (ivoryRightRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.47, 0.62));
      ivoryRightRef.current.visible = t > 0.005;
      ivoryRightRef.current.position.set(
        THREE.MathUtils.lerp(2.2, 0.68, t),
        THREE.MathUtils.lerp(-1.45, -0.34, t),
        THREE.MathUtils.lerp(-0.9, -0.14, t)
      );
      ivoryRightRef.current.rotation.set(
        0.04,
        THREE.MathUtils.lerp(0.75, 0.32, t),
        THREE.MathUtils.lerp(-0.55, -0.24, t)
      );
      ivoryRightRef.current.scale.setScalar(0.68 + t * 0.32);
    }

    // 3. Scene C (Layer 2) — Outer Petal Pink wrapping sheets cradle behind & around stems (never clipping flower heads!)
    if (pinkLeftRef.current) {
      const t = pinkWrapT;
      pinkLeftRef.current.visible = t > 0.005;
      pinkLeftRef.current.position.set(
        THREE.MathUtils.lerp(-2.8, -0.84, t),
        THREE.MathUtils.lerp(-1.65, -0.44, t),
        THREE.MathUtils.lerp(-0.7, -0.26, t)
      );
      pinkLeftRef.current.rotation.set(
        0.04,
        THREE.MathUtils.lerp(-0.8, -0.34, t),
        THREE.MathUtils.lerp(0.58, 0.26, t)
      );
      pinkLeftRef.current.scale.setScalar(0.72 + t * 0.3);
    }

    if (pinkRightRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.54, 0.71));
      pinkRightRef.current.visible = t > 0.005;
      pinkRightRef.current.position.set(
        THREE.MathUtils.lerp(2.8, 0.84, t),
        THREE.MathUtils.lerp(-1.65, -0.44, t),
        THREE.MathUtils.lerp(-0.7, -0.24, t)
      );
      pinkRightRef.current.rotation.set(
        0.04,
        THREE.MathUtils.lerp(0.8, 0.34, t),
        THREE.MathUtils.lerp(-0.58, -0.26, t)
      );
      pinkRightRef.current.scale.setScalar(0.72 + t * 0.3);
    }

    if (pinkFrontSkirtRef.current) {
      const t = easeOutCubic(smoothRange(p, 0.57, 0.72));
      pinkFrontSkirtRef.current.visible = t > 0.005;
      pinkFrontSkirtRef.current.position.set(
        0,
        THREE.MathUtils.lerp(-2.65, -1.26, t),
        THREE.MathUtils.lerp(0.85, 0.26, t)
      );
      pinkFrontSkirtRef.current.rotation.set(
        THREE.MathUtils.lerp(-0.38, -0.05, t),
        0,
        0
      );
      pinkFrontSkirtRef.current.scale.set(
        0.64 + t * 0.34,
        0.62 + t * 0.34,
        0.68 + t * 0.3
      );
    }

    // 4. Scene D — Satin Ribbon Blue wraps waist & forms sculptural 3D bow
    if (ribbonGroupRef.current) {
      ribbonGroupRef.current.visible = ribbonT > 0.005;
      ribbonGroupRef.current.position.set(
        0,
        THREE.MathUtils.lerp(-1.12, -0.9, ribbonT),
        0.08
      );
    }

    if (ribbonCollarRef.current) {
      const collarT = easeOutCubic(smoothRange(p, 0.68, 0.77));
      ribbonCollarRef.current.scale.set(
        Math.max(0.001, collarT),
        Math.max(0.001, collarT),
        Math.max(0.001, collarT)
      );
    }

    const bowUnfurl = easeOutCubic(smoothRange(p, 0.73, 0.84));
    if (bowLeftRef.current && bowRightRef.current) {
      bowLeftRef.current.scale.setScalar(Math.max(0.001, bowUnfurl));
      bowRightRef.current.scale.setScalar(Math.max(0.001, bowUnfurl));
      bowLeftRef.current.rotation.z =
        (1 - bowUnfurl) * 0.4 + Math.sin(elapsed * 1.1) * 0.015 * finaleT;
      bowRightRef.current.rotation.z =
        -(1 - bowUnfurl) * 0.4 - Math.sin(elapsed * 1.1) * 0.015 * finaleT;
    }

    const tailCascade = easeOutCubic(smoothRange(p, 0.76, 0.87));
    if (tailLeftRef.current && tailRightRef.current) {
      tailLeftRef.current.scale.set(
        Math.max(0.001, tailCascade),
        Math.max(0.001, tailCascade),
        1
      );
      tailRightRef.current.scale.set(
        Math.max(0.001, tailCascade),
        Math.max(0.001, tailCascade),
        1
      );
      tailLeftRef.current.rotation.z =
        Math.sin(elapsed * 1.25) * 0.025 * tailCascade;
      tailRightRef.current.rotation.z =
        Math.cos(elapsed * 1.15) * 0.025 * tailCascade;
    }

    // 5. Greeting card tucks gently into the bouquet
    if (cardRef.current) {
      cardRef.current.visible = cardT > 0.005;
      cardRef.current.position.set(
        THREE.MathUtils.lerp(1.38, 0.72, cardT),
        THREE.MathUtils.lerp(1.42, 0.78, cardT),
        THREE.MathUtils.lerp(0.65, 0.14, cardT)
      );
      cardRef.current.rotation.set(
        0.04,
        THREE.MathUtils.lerp(-0.4, -0.14, cardT),
        THREE.MathUtils.lerp(-0.38, -0.22, cardT)
      );
      cardRef.current.scale.setScalar(0.65 + cardT * 0.35);
    }

    // 6. Finale celebratory floating petals
    finalePetalsRef.current.forEach((petal, idx) => {
      if (!petal) return;
      petal.visible = finaleT > 0.02;
      const angle = idx * 1.1 + elapsed * 0.25;
      const radius = 1.65 + (idx % 3) * 0.35;
      petal.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 0.8 + idx) * 1.15 + 0.15,
        0.55 + Math.sin(idx) * 0.4
      );
      petal.rotation.set(
        elapsed * 0.4 + idx,
        elapsed * 0.3 + idx * 0.7,
        idx * 0.6
      );
      petal.scale.setScalar(finaleT * (0.55 + (idx % 2) * 0.2));
    });
  });

  return (
    <>
      <ambientLight intensity={1.45} color="#FFFBF4" />
      <directionalLight position={[4.5, 6, 5.5]} intensity={1.0} color="#FFF3E4" />
      <directionalLight position={[-4.5, 2.5, 4.5]} intensity={0.62} color="#F7E4EC" />
      <pointLight position={[0, -1.5, 3.2]} intensity={0.38} color="#DCE9F5" />

      <group ref={bouquetGroupRef}>
        {/* INNER PORCELAIN IVORY WRAPPING LAYER */}
        <mesh ref={ivoryBackRef} geometry={ivoryBackGeo} renderOrder={0}>
          <meshPhysicalMaterial
            color="#FFFBF2"
            emissive="#FFF6EA"
            emissiveIntensity={0.2}
            roughness={0.88}
            metalness={0}
            sheen={0.4}
            sheenColor="#FFFFFF"
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh ref={ivoryLeftRef} geometry={ivoryWingGeo} renderOrder={1}>
          <meshPhysicalMaterial
            color="#FAF2E6"
            emissive="#F9F0E2"
            emissiveIntensity={0.18}
            roughness={0.86}
            metalness={0}
            sheen={0.38}
            sheenColor="#FFFDF8"
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh ref={ivoryRightRef} geometry={ivoryWingGeo} renderOrder={1}>
          <meshPhysicalMaterial
            color="#FAF2E6"
            emissive="#F9F0E2"
            emissiveIntensity={0.18}
            roughness={0.86}
            metalness={0}
            sheen={0.38}
            sheenColor="#FFFDF8"
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* OUTER DUSTY PETAL PINK SIDE WINGS (cradling around ivory, behind focal blooms) */}
        <mesh ref={pinkLeftRef} geometry={pinkOuterGeo} renderOrder={2}>
          <meshPhysicalMaterial
            color="#F4D3DF"
            emissive="#F0C7D6"
            emissiveIntensity={0.14}
            roughness={0.82}
            metalness={0}
            sheen={0.45}
            sheenColor="#FCEBF1"
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh ref={pinkRightRef} geometry={pinkOuterGeo} renderOrder={2}>
          <meshPhysicalMaterial
            color="#F2CEDB"
            emissive="#EEC3D3"
            emissiveIntensity={0.14}
            roughness={0.82}
            metalness={0}
            sheen={0.45}
            sheenColor="#FCEBF1"
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 9 PHOTOREALISTIC BOTANICAL STEMS */}
        {STEM_CHOREOGRAPHY.map((stem, idx) => (
          <mesh
            key={stem.id}
            ref={(el) => {
              stemRefs.current[idx] = el;
            }}
            geometry={stemGeos[idx]}
            position={stem.startPos}
            rotation={stem.startRot}
            renderOrder={stem.renderOrder + 3}
          >
            <meshStandardMaterial
              map={textures[stem.textureIndex]}
              transparent
              alphaTest={0.08}
              roughness={0.86}
              metalness={0}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}

        {/* GREETING CARD TUCKED INTO UPPER RIGHT POCKET */}
        <mesh ref={cardRef} renderOrder={11}>
          <boxGeometry args={[0.72, 0.54, 0.012]} />
          <meshStandardMaterial
            map={cardTexture}
            roughness={0.88}
            metalness={0}
          />
        </mesh>

        {/* LOWER FRONT PETAL PINK WRAP SKIRT (wraps stems below blooms cleanly) */}
        <mesh ref={pinkFrontSkirtRef} geometry={pinkFrontGeo} renderOrder={13}>
          <meshPhysicalMaterial
            color="#EDC5D3"
            emissive="#E8BCCB"
            emissiveIntensity={0.14}
            roughness={0.8}
            metalness={0}
            sheen={0.48}
            sheenColor="#FBE9F0"
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 3D SATIN RIBBON BLUE BOW & TAILS */}
        <group ref={ribbonGroupRef}>
          <mesh ref={ribbonCollarRef} geometry={collarGeo} renderOrder={15}>
            <meshPhysicalMaterial
              color="#BDD1E3"
              roughness={0.28}
              metalness={0.04}
              clearcoat={0.45}
              clearcoatRoughness={0.32}
              sheen={0.9}
              sheenColor="#EFF6FC"
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh ref={bowLeftRef} geometry={bowLeftGeo} renderOrder={16}>
            <meshPhysicalMaterial
              color="#C5D7E7"
              roughness={0.28}
              metalness={0.04}
              clearcoat={0.48}
              clearcoatRoughness={0.3}
              sheen={0.9}
              sheenColor="#F2F7FC"
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh ref={bowRightRef} geometry={bowRightGeo} renderOrder={16}>
            <meshPhysicalMaterial
              color="#C5D7E7"
              roughness={0.28}
              metalness={0.04}
              clearcoat={0.48}
              clearcoatRoughness={0.3}
              sheen={0.9}
              sheenColor="#F2F7FC"
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Sleek folded satin center knot */}
          <mesh position={[0, -0.01, 0.37]} scale={[0.9, 0.68, 0.48]} renderOrder={17}>
            <sphereGeometry args={[0.072, 20, 20]} />
            <meshPhysicalMaterial
              color="#B1C7DB"
              roughness={0.3}
              clearcoat={0.4}
              sheen={0.85}
              sheenColor="#EDF4FA"
            />
          </mesh>
          <mesh ref={tailLeftRef} geometry={tailLeftGeo} renderOrder={15}>
            <meshPhysicalMaterial
              color="#B9CEE0"
              roughness={0.3}
              metalness={0.04}
              clearcoat={0.42}
              sheen={0.88}
              sheenColor="#EFF6FC"
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh ref={tailRightRef} geometry={tailRightGeo} renderOrder={15}>
            <meshPhysicalMaterial
              color="#B9CEE0"
              roughness={0.3}
              metalness={0.04}
              clearcoat={0.42}
              sheen={0.88}
              sheenColor="#EFF6FC"
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* FINALE DRIFTING PETALS */}
        {[0, 1, 2, 3, 4].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              finalePetalsRef.current[idx] = el;
            }}
            geometry={petalGeo}
            renderOrder={18}
          >
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? "#F4D3DF" : "#FAF0DF"}
              roughness={0.62}
              sheen={0.5}
              sheenColor="#FFFFFF"
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export function BouquetAssemblyScene({
  progressRef,
  isMobile,
  inViewport,
}: BouquetAssemblySceneProps) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{
          position: [isMobile ? 0 : 0.35, 0.04, isMobile ? 7.6 : 6.45],
          fov: isMobile ? 42 : 36,
          near: 0.1,
          far: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
      >
        <Suspense fallback={null}>
          <AssemblyWorld progressRef={progressRef} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}

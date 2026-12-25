import * as THREE from "three";

/**
 * Gently curved plane for photorealistic floral sprites so stems & petals
 * have subtle organic depth instead of rigid flat billboards.
 */
export function createCurvedFloralPlane(
  width: number,
  height: number,
  archDepth = 0.08
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 12, 16);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (width * 0.5);
    const ny = y / (height * 0.5);
    // Subtle graceful forward arch in the flower head and gentle cup horizontally
    const z =
      (1 - nx * nx) * archDepth * 0.65 +
      Math.sin((ny + 1) * Math.PI * 0.5) * archDepth * 0.55;
    pos.setZ(i, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted 3D Korean florist wrapping sheet geometry.
 * Uses safe non-negative powers (zero NaN risk) to form an airy pleated couture cone.
 */
export function createWrappingSheetGeometry(
  width = 1.65,
  height = 2.55,
  pleatDepth = 0.12,
  cupDepth = 0.3,
  asymmetry = 0.12
): THREE.BufferGeometry {
  const segX = 28;
  const segY = 32;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const u = THREE.MathUtils.clamp(x / (width * 0.5), -1, 1); // -1 .. 1
    const v = THREE.MathUtils.clamp((y + height * 0.5) / height, 0, 1); // 0 (bottom) .. 1 (top)

    // Smooth Korean florist paper silhouette: graceful waist at v=0.26, wide architectural fan above
    const aboveWaist = Math.max(0, v - 0.26) / 0.74;
    const belowWaist = Math.max(0, 0.26 - v) / 0.26;
    const fanWidth =
      v >= 0.26
        ? 0.44 + Math.pow(aboveWaist, 0.78) * 0.72
        : 0.44 + Math.pow(belowWaist, 0.95) * 0.38;

    const sculptedX = x * fanWidth + Math.sin(v * Math.PI) * asymmetry * width;

    // Gentle peaked Korean florist fold corners at top
    const topPeak = Math.pow(v, 2.0) * (0.12 * (1 - Math.abs(u) * 0.45) + 0.06 * u);
    const sculptedY = y + topPeak;

    // Conical wrapping cup + soft organic paper folds
    const waistFactor = 1 - Math.min(1, Math.abs(v - 0.26) * 1.4);
    const conicalCup = (1 - u * u) * -cupDepth * (0.35 + 0.65 * waistFactor);
    const pleat =
      Math.sin(u * Math.PI * 2.2 + asymmetry * 2.5) *
      pleatDepth *
      Math.pow(aboveWaist, 1.15);
    const skirtFold =
      Math.cos(u * Math.PI * 1.8) *
      pleatDepth *
      0.45 *
      Math.pow(belowWaist, 1.2);

    pos.setXYZ(i, sculptedX, sculptedY, conicalCup + pleat + skirtFold);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a flat silky 3D satin ribbon strip along any CatmullRomCurve3.
 */
export function createRibbonStripGeometry(
  curve: THREE.CatmullRomCurve3,
  segments = 80,
  ribbonWidth = 0.12,
  twistAmount = 0.32
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const offset = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, pt);

    const endTaper =
      t < 0.05
        ? 0.62 + (t / 0.05) * 0.38
        : t > 0.95
          ? 0.62 + ((1 - t) / 0.05) * 0.38
          : 1;
    const halfW = ribbonWidth * 0.5 * endTaper;

    const twist = Math.sin(t * Math.PI * 2) * twistAmount;
    normal.copy(frames.normals[i]).multiplyScalar(Math.cos(twist));
    binormal.copy(frames.binormals[i]).multiplyScalar(Math.sin(twist));
    offset.addVectors(normal, binormal);
    if (offset.lengthSq() < 1e-8) {
      offset.set(0, 1, 0);
    } else {
      offset.normalize();
    }
    offset.multiplyScalar(halfW);

    positions.push(
      pt.x - offset.x,
      pt.y - offset.y,
      pt.z - offset.z,
      pt.x + offset.x,
      pt.y + offset.y,
      pt.z + offset.z
    );

    uvs.push(0, t, 1, t);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Realistically cupped organic flower petal geometry for floating accents.
 */
export function createPetalGeometry(scale = 1): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.14 * scale);
  shape.bezierCurveTo(
    0.13 * scale,
    -0.08 * scale,
    0.16 * scale,
    0.09 * scale,
    0.03 * scale,
    0.16 * scale
  );
  shape.bezierCurveTo(
    0,
    0.18 * scale,
    -0.03 * scale,
    0.16 * scale,
    -0.04 * scale,
    0.15 * scale
  );
  shape.bezierCurveTo(
    -0.16 * scale,
    0.08 * scale,
    -0.13 * scale,
    -0.09 * scale,
    0,
    -0.14 * scale
  );

  const geo = new THREE.ShapeGeometry(shape, 12);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Natural petal cup curvature
    const cup = (x * x * 2.2 + y * y * 1.1) * (1 / Math.max(scale, 0.4));
    pos.setZ(i, cup);
  }
  geo.computeVertexNormals();
  return geo;
}

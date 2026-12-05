import * as THREE from 'three';
import { CoutureMaterialSet } from './coutureMaterials';

export interface CoutureEnsembleRig {
  rootGroup: THREE.Group;
  garmentPivot: THREE.Group;
  leftSleeveGroup: THREE.Group;
  rightSleeveGroup: THREE.Group;
  outerHalo: THREE.Mesh;
  innerHalo: THREE.Mesh;
  moteMesh: THREE.InstancedMesh;
  moteSeeds: Array<{
    angle: number;
    radius: number;
    yBase: number;
    speed: number;
    scale: number;
  }>;
  dispose: () => void;
}

/**
 * Generates an anatomically sculpted tailored longline overcoat silhouette with natural
 * shoulder pitch, chest fullness, waist suppression, subtle vertical gravity folds in the skirt,
 * and an authentic open front hem split revealing the inner waistcoat and silk lining.
 */
function buildTailoredCoatGeometry(): THREE.BufferGeometry {
  const heightSegs = 56;
  const radialSegs = 96;

  // Vertical profile from coat hem (y = 0.72) up to collar base (y = 2.58)
  const yMin = 0.72;
  const yMax = 2.56;

  // Front opening spans angle near +Z (theta = 0 at +Z: x = sin(t)*rx, z = cos(t)*rz)
  // Start slightly right of center front, sweep around full back, end slightly left of center front
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const y = THREE.MathUtils.lerp(yMin, yMax, v);

    // Anatomical width (rx) and depth (rz) tailoring profile
    let rx: number;
    let rz: number;
    let zShift = 0;

    if (v < 0.42) {
      // Flared tailored overcoat skirt tapering cleanly upward to sculpted waist
      const t = v / 0.42;
      const ease = t * t * (3 - 2 * t);
      rx = THREE.MathUtils.lerp(0.56, 0.345, ease);
      rz = THREE.MathUtils.lerp(0.39, 0.255, ease);
      zShift = THREE.MathUtils.lerp(0.01, -0.005, ease);
    } else if (v < 0.84) {
      // Sculpted waist rising into structured athletic chest and broad Savile Row shoulders
      const t = (v - 0.42) / 0.42;
      const ease = t * t * (3 - 2 * t);
      rx = THREE.MathUtils.lerp(0.345, 0.565, ease);
      rz = THREE.MathUtils.lerp(0.255, 0.315, Math.sin(t * Math.PI * 0.65));
      zShift = Math.sin(t * Math.PI) * 0.028; // natural chest fullness forward
    } else {
      // Structured shoulder slope tapering gracefully into tailored collar neckline
      const t = (v - 0.84) / 0.16;
      const ease = t * t * (3 - 2 * t);
      rx = THREE.MathUtils.lerp(0.565, 0.195, ease);
      rz = THREE.MathUtils.lerp(0.295, 0.175, ease);
      zShift = THREE.MathUtils.lerp(0.012, -0.015, ease);
    }

    // Front opening angle widens gracefully at the upper lapel V and subtly opens at lower skirt vent
    const upperV = THREE.MathUtils.smoothstep(v, 0.52, 0.96) * 0.48;
    const lowerSplit = (1 - THREE.MathUtils.smoothstep(v, 0.0, 0.36)) * 0.22;
    const halfGap = 0.055 + upperV + lowerSplit;

    // Natural vertical drapery folds strongest near bottom skirt hem, fading smoothly to zero at waist
    const foldEnvelope = Math.pow(1 - THREE.MathUtils.smoothstep(v, 0.0, 0.55), 1.35);

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = halfGap + u * (Math.PI * 2 - halfGap * 2);

      // Asymmetric organic drapery pleats along sides and back tail
      const pleatWave =
        Math.sin(theta * 7.0) * 0.022 +
        Math.cos(theta * 11.0 + 0.6) * 0.011 +
        Math.sin(theta * 4.0) * 0.014;
      const radialFold = 1 + pleatWave * foldEnvelope;

      // Subtle back center vent crease indentation (around theta = PI)
      const backDist = Math.abs(theta - Math.PI);
      const backVentIndent =
        backDist < 0.16 && v < 0.42
          ? -Math.cos((backDist / 0.16) * (Math.PI / 2)) * 0.026 * (1 - v / 0.42)
          : 0;

      // Slight shoulder-pad crisp lift near shoulder line (theta ~ PI/2 and 3*PI/2)
      const sideFactor = Math.abs(Math.sin(theta));
      const shoulderLift =
        v > 0.72 && v < 0.93
          ? Math.sin(((v - 0.72) / 0.21) * Math.PI) * sideFactor * 0.036
          : 0;

      const x = Math.sin(theta) * rx * radialFold;
      const z = Math.cos(theta) * (rz * radialFold + backVentIndent) + zShift;

      positions.push(x, y + shoulderLift, z);
      uvs.push(u * 2.2, v * 2.6);
    }
  }

  const stride = radialSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an anatomically tapered tailored sleeve along a realistic bent arm posture,
 * with a sculpted roped shoulder cap and subtle forearm taper.
 */
function buildTailoredSleeveGeometry(side: 1 | -1): THREE.BufferGeometry {
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.49, 2.34, -0.01), // structured shoulder cap
    new THREE.Vector3(side * 0.62, 2.1, -0.03), // upper arm
    new THREE.Vector3(side * 0.66, 1.78, 0.02), // subtle elbow bend
    new THREE.Vector3(side * 0.61, 1.46, 0.09), // forearm
    new THREE.Vector3(side * 0.56, 1.24, 0.13), // tailored wrist cuff
  ]);

  const tubularSegs = 40;
  const radialSegs = 28;
  const frames = path.computeFrenetFrames(tubularSegs, false);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  const b = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    path.getPointAt(t, p);
    n.copy(frames.normals[i]);
    b.copy(frames.binormals[i]);

    // Sleeve tapers from full tailored armhole (0.148) down to crisp wrist cuff (0.088)
    const baseRadius = THREE.MathUtils.lerp(0.148, 0.088, Math.pow(t, 0.72));
    // Subtle natural fabric crease around inner elbow (t ~ 0.52)
    const elbowFold = Math.exp(-Math.pow((t - 0.52) / 0.11, 2)) * 0.008;

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const angle = u * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const crease = Math.sin(angle * 3.0) * elbowFold;
      // Slightly oval cross-section matching tailored sleeve pressing
      const rX = (baseRadius + crease) * 1.06;
      const rY = (baseRadius + crease) * 0.94;

      const vx = p.x + (cos * n.x * rX + sin * b.x * rY);
      const vy = p.y + (cos * n.y * rX + sin * b.y * rY);
      const vz = p.z + (cos * n.z * rX + sin * b.z * rY);

      positions.push(vx, vy, vz);
      uvs.push(u, t * 2.0);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const bIdx = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, d);
      indices.push(a, d, bIdx);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds curved, softly rolled luxury peak lapels with realistic bevel depth.
 */
function buildPeakLapelMesh(side: 1 | -1, material: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  // Sweeping outer peak edge rising dramatically toward the shoulder
  shape.bezierCurveTo(side * 0.1, 0.24, side * 0.24, 0.56, side * 0.34, 0.86);
  // Crisp tailored peak notch
  shape.lineTo(side * 0.23, 0.94);
  shape.lineTo(side * 0.27, 0.99);
  shape.lineTo(side * 0.14, 1.06);
  // Inner roll descending along chest opening back to waist fastening
  shape.bezierCurveTo(side * 0.08, 0.72, side * 0.04, 0.35, 0, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.028,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.011,
    bevelSegments: 5,
    curveSegments: 24,
  });

  // Gently curve the lapel vertices along Z so it hugs the chest volume naturally
  const posAttr = geo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const chestCurve = -Math.pow(Math.abs(x), 1.65) * 0.85;
    const verticalRoll = Math.sin(Math.min(1, y / 1.05) * Math.PI) * 0.045;
    posAttr.setZ(i, z + chestCurve + verticalRoll);
  }
  posAttr.needsUpdate = true;
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(side * 0.028, 1.48, 0.285);
  mesh.rotation.y = side * -0.14;
  mesh.rotation.x = -0.05;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildCoutureEnsemble(
  scene: THREE.Scene,
  mats: CoutureMaterialSet
): CoutureEnsembleRig {
  const disposables: THREE.BufferGeometry[] = [];
  const track = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };

  // === ARCHITECTURAL SHOWROOM FLOOR & CONCENTRIC LIGHT RINGS ===
  const floorGeo = track(new THREE.CircleGeometry(22, 72));
  const floorMesh = new THREE.Mesh(floorGeo, mats.showroomFloorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = 0;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // === ROOT SHOWROOM ASSEMBLY (pivoted flush at y = 0) ===
  const rootGroup = new THREE.Group();
  rootGroup.position.set(0.55, 0, 0);
  scene.add(rootGroup);

  // Subtle inlaid brass floor rings centered under pedestal (offset +0.018 Y to avoid Z-fighting)
  const floorRingOuterGeo = track(new THREE.RingGeometry(1.72, 1.742, 128));
  const floorRingInnerGeo = track(new THREE.RingGeometry(1.24, 1.254, 96));
  const floorRingMat = mats.champagneGoldMat.clone();
  floorRingMat.polygonOffset = true;
  floorRingMat.polygonOffsetFactor = -1;
  floorRingMat.polygonOffsetUnits = -1;

  const floorRingOuter = new THREE.Mesh(floorRingOuterGeo, floorRingMat);
  floorRingOuter.rotation.x = -Math.PI / 2;
  floorRingOuter.position.y = 0.018;
  rootGroup.add(floorRingOuter);

  const floorRingInner = new THREE.Mesh(floorRingInnerGeo, floorRingMat);
  floorRingInner.rotation.x = -Math.PI / 2;
  floorRingInner.position.y = 0.019;
  rootGroup.add(floorRingInner);

  // Grounded soft radial contact shadow plane directly beneath pedestal
  const contactShadowGeo = track(new THREE.PlaneGeometry(3.6, 3.6));
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: mats.contactShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });
  const contactShadow = new THREE.Mesh(contactShadowGeo, contactShadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.set(0, 0.014, 0);
  rootGroup.add(contactShadow);

  // 1. Stepped Honed Basalt Lower Plinth Tiers (y = 0 -> 0.28)
  const lowerPlinthGeo = track(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(1.16, 0.0),
        new THREE.Vector2(1.16, 0.09),
        new THREE.Vector2(1.09, 0.13),
        new THREE.Vector2(1.01, 0.13),
        new THREE.Vector2(1.01, 0.24),
        new THREE.Vector2(0.95, 0.28),
        new THREE.Vector2(0.0, 0.28),
      ],
      72
    )
  );
  const lowerPlinth = new THREE.Mesh(lowerPlinthGeo, mats.honedBasaltMat);
  lowerPlinth.castShadow = true;
  lowerPlinth.receiveShadow = true;
  rootGroup.add(lowerPlinth);

  // 2. Polished Nero Marquina Veined Marble Upper Drum (y = 0.28 -> 0.44)
  const marbleDrumGeo = track(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0.28),
        new THREE.Vector2(0.89, 0.28),
        new THREE.Vector2(0.89, 0.425),
        new THREE.Vector2(0.865, 0.445),
        new THREE.Vector2(0.0, 0.445),
      ],
      72
    )
  );
  const marbleDrum = new THREE.Mesh(marbleDrumGeo, mats.marblePlinthMat);
  marbleDrum.castShadow = true;
  marbleDrum.receiveShadow = true;
  rootGroup.add(marbleDrum);

  // 3. Recessed Champagne-Gold Plinth Trim Rings (dual gallery reveals)
  const plinthTrimTopGeo = track(new THREE.TorusGeometry(0.892, 0.014, 18, 96));
  const plinthTrimTop = new THREE.Mesh(plinthTrimTopGeo, mats.champagneGoldMat);
  plinthTrimTop.rotation.x = Math.PI / 2;
  plinthTrimTop.position.y = 0.428;
  rootGroup.add(plinthTrimTop);

  const plinthTrimMidGeo = track(new THREE.TorusGeometry(1.012, 0.011, 16, 96));
  const plinthTrimMid = new THREE.Mesh(plinthTrimMidGeo, mats.champagneGoldMat);
  plinthTrimMid.rotation.x = Math.PI / 2;
  plinthTrimMid.position.y = 0.242;
  rootGroup.add(plinthTrimMid);

  // 4. Turned Atelier Support Stand Column (fixed to plinth)
  const standBaseGeo = track(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0.445),
        new THREE.Vector2(0.22, 0.445),
        new THREE.Vector2(0.19, 0.48),
        new THREE.Vector2(0.085, 0.53),
        new THREE.Vector2(0.048, 0.56),
        new THREE.Vector2(0.042, 0.92),
        new THREE.Vector2(0.0, 0.92),
      ],
      48
    )
  );
  const standBase = new THREE.Mesh(standBaseGeo, mats.champagneGoldMat);
  standBase.castShadow = true;
  rootGroup.add(standBase);

  // === LEVITATION & 360° ROTATION GARMENT PIVOT GROUP ===
  const garmentPivot = new THREE.Group();
  rootGroup.add(garmentPivot);

  // 5. Inner Tailored Brocade Waistcoat & Sculpted Torso Core
  const waistcoatProfile = [
    new THREE.Vector2(0.0, 1.05),
    new THREE.Vector2(0.32, 1.08),
    new THREE.Vector2(0.3, 1.48),
    new THREE.Vector2(0.36, 1.92),
    new THREE.Vector2(0.41, 2.26),
    new THREE.Vector2(0.22, 2.48),
    new THREE.Vector2(0.155, 2.54),
    new THREE.Vector2(0.0, 2.54),
  ];
  const waistcoatGeo = track(new THREE.LatheGeometry(waistcoatProfile, 64));
  waistcoatGeo.scale(1.06, 1.0, 0.72);
  waistcoatGeo.computeVertexNormals();
  const waistcoatMesh = new THREE.Mesh(waistcoatGeo, mats.waistcoatMat);
  waistcoatMesh.castShadow = true;
  waistcoatMesh.receiveShadow = true;
  garmentPivot.add(waistcoatMesh);

  // Inner Dress Form Velvet Neck & Turned Champagne-Gold Couture Finial Crown
  const neckGeo = track(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 2.5),
        new THREE.Vector2(0.158, 2.5),
        new THREE.Vector2(0.142, 2.68),
        new THREE.Vector2(0.132, 2.75),
        new THREE.Vector2(0.0, 2.75),
      ],
      48
    )
  );
  const neckMesh = new THREE.Mesh(neckGeo, mats.velvetCollarMat);
  neckMesh.castShadow = true;
  garmentPivot.add(neckMesh);

  const finialGeo = track(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 2.75),
        new THREE.Vector2(0.138, 2.75),
        new THREE.Vector2(0.145, 2.775),
        new THREE.Vector2(0.11, 2.8),
        new THREE.Vector2(0.055, 2.83),
        new THREE.Vector2(0.072, 2.885),
        new THREE.Vector2(0.048, 2.93),
        new THREE.Vector2(0.06, 2.98),
        new THREE.Vector2(0.032, 3.035),
        new THREE.Vector2(0.0, 3.05),
      ],
      48
    )
  );
  const finialMesh = new THREE.Mesh(finialGeo, mats.champagneGoldMat);
  finialMesh.castShadow = true;
  garmentPivot.add(finialMesh);

  // Inner Silk Cravat / Tie Fold & Jewel Tie Pin
  const tieShape = new THREE.Shape();
  tieShape.moveTo(-0.042, 0);
  tieShape.lineTo(0.042, 0);
  tieShape.lineTo(0.058, -0.42);
  tieShape.lineTo(0, -0.52);
  tieShape.lineTo(-0.058, -0.42);
  tieShape.closePath();
  const tieGeo = track(
    new THREE.ExtrudeGeometry(tieShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 3,
    })
  );
  const tieMesh = new THREE.Mesh(tieGeo, mats.brocadeLapelMat);
  tieMesh.position.set(0, 2.47, 0.245);
  tieMesh.rotation.x = -0.14;
  garmentPivot.add(tieMesh);

  // Tie Jewel Pin (gold bezel + obsidian enamel center)
  const tiePinBezelGeo = track(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 8));
  const tiePinBezel = new THREE.Mesh(tiePinBezelGeo, mats.champagneGoldMat);
  tiePinBezel.rotation.x = Math.PI / 2;
  tiePinBezel.position.set(0, 2.26, 0.292);
  garmentPivot.add(tiePinBezel);

  const tiePinCenterGeo = track(new THREE.CylinderGeometry(0.013, 0.013, 0.019, 8));
  const tiePinCenter = new THREE.Mesh(tiePinCenterGeo, mats.obsidianEnamelMat);
  tiePinCenter.rotation.x = Math.PI / 2;
  tiePinCenter.position.set(0, 2.26, 0.294);
  garmentPivot.add(tiePinCenter);

  // 6. Primary Tailored Longline Obsidian Overcoat Shell + Inner Crimson-Bronze Silk Lining
  const coatGeo = track(buildTailoredCoatGeometry());
  const coatOuterMesh = new THREE.Mesh(coatGeo, mats.woolCoatMat);
  coatOuterMesh.castShadow = true;
  coatOuterMesh.receiveShadow = true;
  garmentPivot.add(coatOuterMesh);

  // Inner lining shares exact vertex wave displacement via BackSide material
  const coatInnerMesh = new THREE.Mesh(coatGeo, mats.silkLiningMat);
  coatInnerMesh.receiveShadow = true;
  garmentPivot.add(coatInnerMesh);

  // 7. Continuous Curved Velvet & Brocade Collar Stand Around Neck
  const collarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.185, 2.48, 0.145),
    new THREE.Vector3(-0.225, 2.56, 0.01),
    new THREE.Vector3(-0.145, 2.61, -0.155),
    new THREE.Vector3(0.0, 2.625, -0.185),
    new THREE.Vector3(0.145, 2.61, -0.155),
    new THREE.Vector3(0.225, 2.56, 0.01),
    new THREE.Vector3(0.185, 2.48, 0.145),
  ]);
  const collarRollGeo = track(new THREE.TubeGeometry(collarCurve, 56, 0.042, 16, false));
  const collarRollMesh = new THREE.Mesh(collarRollGeo, mats.brocadeLapelMat);
  collarRollMesh.castShadow = true;
  garmentPivot.add(collarRollMesh);

  // Gold hairline collar edge piping
  const collarPipeGeo = track(new THREE.TubeGeometry(collarCurve, 56, 0.008, 10, false));
  const collarPipeMesh = new THREE.Mesh(collarPipeGeo, mats.champagneGoldMat);
  collarPipeMesh.position.y = 0.036;
  garmentPivot.add(collarPipeMesh);

  // 8. Sculpted Embossed Brocade Peak Lapels (Left & Right)
  const leftLapel = buildPeakLapelMesh(-1, mats.brocadeLapelMat);
  const rightLapel = buildPeakLapelMesh(1, mats.brocadeLapelMat);
  disposables.push(leftLapel.geometry, rightLapel.geometry);
  garmentPivot.add(leftLapel, rightLapel);

  // 9. Anatomically Tailored Sleeves Pivoted at True Shoulder Joints (natural cloth sway)
  const createSleeveAssembly = (side: 1 | -1) => {
    const sx = side * 0.49;
    const sy = 2.34;
    const sz = -0.01;

    const sleeveGroup = new THREE.Group();
    sleeveGroup.position.set(sx, sy, sz);

    const sleeveGeo = track(buildTailoredSleeveGeometry(side));
    sleeveGeo.translate(-sx, -sy, -sz);
    const sleeveMesh = new THREE.Mesh(sleeveGeo, mats.sleeveWoolMat);
    sleeveMesh.castShadow = true;
    sleeveMesh.receiveShadow = true;
    sleeveGroup.add(sleeveMesh);

    // Sculpted roped shoulder cap crest
    const shoulderCapGeo = track(new THREE.SphereGeometry(0.152, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58));
    shoulderCapGeo.scale(1.12, 0.85, 0.96);
    const shoulderCap = new THREE.Mesh(shoulderCapGeo, mats.sleeveWoolMat);
    shoulderCap.position.set(side * 0.005, 0.005, 0);
    shoulderCap.rotation.z = side * -0.45;
    shoulderCap.castShadow = true;
    sleeveGroup.add(shoulderCap);

    // Satin brocade tailored sleeve cuff band
    const cuffGeo = track(new THREE.CylinderGeometry(0.095, 0.092, 0.085, 32));
    const cuffMesh = new THREE.Mesh(cuffGeo, mats.brocadeLapelMat);
    cuffMesh.position.set(side * 0.565 - sx, 1.27 - sy, 0.125 - sz);
    cuffMesh.rotation.z = side * -0.22;
    cuffMesh.rotation.x = 0.16;
    cuffMesh.castShadow = true;
    sleeveGroup.add(cuffMesh);

    // Hairline gold cuff piping ring
    const cuffPipeGeo = track(new THREE.TorusGeometry(0.096, 0.005, 12, 36));
    const cuffPipe = new THREE.Mesh(cuffPipeGeo, mats.champagneGoldMat);
    cuffPipe.position.set(side * 0.573 - sx, 1.312 - sy, 0.118 - sz);
    cuffPipe.rotation.x = Math.PI / 2 + 0.16;
    cuffPipe.rotation.y = side * 0.22;
    sleeveGroup.add(cuffPipe);

    // 4 miniature brushed-gold surgeon's cuff buttons per sleeve
    const cuffBtnGeo = track(new THREE.CylinderGeometry(0.01, 0.01, 0.008, 16));
    for (let b = 0; b < 4; b++) {
      const btn = new THREE.Mesh(cuffBtnGeo, mats.champagneGoldMat);
      btn.position.set(
        side * (0.648 + b * 0.006) - sx,
        1.248 + b * 0.026 - sy,
        0.105 - b * 0.004 - sz
      );
      btn.rotation.z = Math.PI / 2;
      sleeveGroup.add(btn);
    }

    return sleeveGroup;
  };

  const leftSleeveGroup = createSleeveAssembly(-1);
  const rightSleeveGroup = createSleeveAssembly(1);
  garmentPivot.add(leftSleeveGroup, rightSleeveGroup);

  // 10. Double-Breasted Milled Champagne-Gold Coat Buttons + Inner Waistcoat Buttons
  const buttonRimGeo = track(new THREE.CylinderGeometry(0.025, 0.027, 0.014, 24));
  const buttonInlayGeo = track(new THREE.CylinderGeometry(0.014, 0.014, 0.016, 20));
  const coatButtonCoords: Array<[number, number, number]> = [
    [-0.125, 1.72, 0.296],
    [0.125, 1.72, 0.296],
    [-0.108, 1.54, 0.274],
    [0.108, 1.54, 0.274],
    [-0.114, 1.36, 0.302],
    [0.114, 1.36, 0.302],
  ];
  coatButtonCoords.forEach(([bx, by, bz]) => {
    const rim = new THREE.Mesh(buttonRimGeo, mats.champagneGoldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(bx, by, bz);
    const center = new THREE.Mesh(buttonInlayGeo, mats.obsidianEnamelMat);
    center.rotation.x = Math.PI / 2;
    center.position.set(bx, by, bz + 0.002);
    garmentPivot.add(rim, center);
  });

  // Miniature inner waistcoat buttons visible in the lapel V-opening
  const vestBtnGeo = track(new THREE.CylinderGeometry(0.012, 0.013, 0.01, 16));
  [1.96, 1.84, 1.72].forEach((vy, idx) => {
    const vBtn = new THREE.Mesh(vestBtnGeo, mats.champagneGoldMat);
    vBtn.rotation.x = Math.PI / 2;
    vBtn.position.set(0, vy, 0.264 - idx * 0.008);
    garmentPivot.add(vBtn);
  });

  // 11. Breast Welt Pocket, Sculpted Silk Pocket Square & Draped Champagne Lapel Chain
  const weltGeo = track(new THREE.BoxGeometry(0.15, 0.022, 0.018));
  const weltMesh = new THREE.Mesh(weltGeo, mats.brocadeLapelMat);
  weltMesh.position.set(0.245, 2.02, 0.268);
  weltMesh.rotation.y = 0.42;
  weltMesh.rotation.z = 0.08;
  garmentPivot.add(weltMesh);

  // Crisp folded silk pocket square emerging from breast welt
  const pocketSquareShape = new THREE.Shape();
  pocketSquareShape.moveTo(-0.048, 0);
  pocketSquareShape.lineTo(-0.024, 0.056);
  pocketSquareShape.lineTo(0.006, 0.028);
  pocketSquareShape.lineTo(0.032, 0.064);
  pocketSquareShape.lineTo(0.052, 0);
  pocketSquareShape.closePath();
  const pocketSquareGeo = track(
    new THREE.ExtrudeGeometry(pocketSquareShape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
    })
  );
  const pocketSquareMesh = new THREE.Mesh(pocketSquareGeo, mats.champagneGoldMat);
  pocketSquareMesh.position.set(0.244, 2.028, 0.266);
  pocketSquareMesh.rotation.y = 0.42;
  pocketSquareMesh.rotation.z = 0.08;
  garmentPivot.add(pocketSquareMesh);

  // Draped catenary champagne gold pocket chain (double strand)
  const chainCurveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.175, 2.01, 0.295),
    new THREE.Vector3(0.225, 1.88, 0.285),
    new THREE.Vector3(0.288, 1.99, 0.245),
  ]);
  const chainCurveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.185, 2.01, 0.292),
    new THREE.Vector3(0.238, 1.92, 0.28),
    new THREE.Vector3(0.292, 2.0, 0.242),
  ]);
  const chainAGeo = track(new THREE.TubeGeometry(chainCurveA, 32, 0.0045, 8, false));
  const chainBGeo = track(new THREE.TubeGeometry(chainCurveB, 32, 0.0035, 8, false));
  garmentPivot.add(
    new THREE.Mesh(chainAGeo, mats.champagneGoldMat),
    new THREE.Mesh(chainBGeo, mats.champagneGoldMat)
  );

  // Tailored Jetted Hip Pocket Flaps (Left & Right)
  const flapGeo = track(new THREE.BoxGeometry(0.17, 0.052, 0.02));
  [-1, 1].forEach((side) => {
    const flap = new THREE.Mesh(flapGeo, mats.brocadeLapelMat);
    flap.position.set(side * 0.265, 1.38, 0.244);
    flap.rotation.y = side * 0.58;
    flap.rotation.z = side * -0.06;
    garmentPivot.add(flap);
  });

  // 12. Hand-Stitched Champagne-Gold Couture Seam Piping (cloth-sway synchronized)
  [-1, 1].forEach((side) => {
    const frontSeam = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.26, 2.46, 0.14),
      new THREE.Vector3(side * 0.34, 2.12, 0.225),
      new THREE.Vector3(side * 0.24, 1.62, 0.205),
      new THREE.Vector3(side * 0.31, 1.18, 0.255),
      new THREE.Vector3(side * 0.38, 0.78, 0.295),
    ]);
    const frontSeamGeo = track(new THREE.TubeGeometry(frontSeam, 48, 0.0055, 8, false));
    garmentPivot.add(new THREE.Mesh(frontSeamGeo, mats.seamGoldMat));

    const backSeam = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.22, 2.44, -0.175),
      new THREE.Vector3(side * 0.26, 2.02, -0.245),
      new THREE.Vector3(side * 0.19, 1.62, -0.215),
      new THREE.Vector3(side * 0.27, 1.14, -0.285),
      new THREE.Vector3(side * 0.34, 0.78, -0.325),
    ]);
    const backSeamGeo = track(new THREE.TubeGeometry(backSeam, 44, 0.005, 8, false));
    garmentPivot.add(new THREE.Mesh(backSeamGeo, mats.seamGoldMat));
  });

  // 13. Sculptural Showroom Meridian Rings (ultra-fine architectural framing)
  const outerHaloGeo = track(new THREE.TorusGeometry(1.26, 0.0055, 12, 128));
  const outerHalo = new THREE.Mesh(outerHaloGeo, mats.champagneGoldMat);
  outerHalo.position.y = 1.82;
  outerHalo.rotation.set(0.36, 0.22, 0.14);
  rootGroup.add(outerHalo);

  const innerHaloGeo = track(new THREE.TorusGeometry(1.02, 0.004, 10, 112));
  const innerHalo = new THREE.Mesh(innerHaloGeo, mats.champagneGoldMat);
  innerHalo.position.y = 1.76;
  innerHalo.rotation.set(-0.48, 0.32, -0.2);
  rootGroup.add(innerHalo);

  // 14. Subtle Atmospheric Champagne Dust Motes (InstancedMesh)
  const moteCount = 56;
  const moteGeo = track(new THREE.OctahedronGeometry(0.0095, 0));
  const moteMat = new THREE.MeshStandardMaterial({
    color: 0xe2c89c,
    roughness: 0.18,
    metalness: 0.92,
  });
  const moteMesh = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
  moteMesh.frustumCulled = false;
  const moteSeeds = Array.from({ length: moteCount }, (_, i) => ({
    angle: (i / moteCount) * Math.PI * 2,
    radius: 1.42 + ((i * 41) % 100) / 42,
    yBase: 0.45 + ((i * 59) % 100) / 34,
    speed: 0.055 + ((i * 17) % 10) * 0.009,
    scale: 0.55 + ((i * 23) % 10) * 0.075,
  }));
  scene.add(moteMesh);

  return {
    rootGroup,
    garmentPivot,
    leftSleeveGroup,
    rightSleeveGroup,
    outerHalo,
    innerHalo,
    moteMesh,
    moteSeeds,
    dispose: () => {
      disposables.forEach((g) => g.dispose());
      floorRingMat.dispose();
      contactShadowMat.dispose();
      moteMat.dispose();
    },
  };
}

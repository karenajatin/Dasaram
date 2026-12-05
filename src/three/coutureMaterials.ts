import * as THREE from 'three';

export interface ClothShaderUniforms {
  uTime: { value: number };
  uSwayStrength: { value: number };
}

export interface CoutureMaterialSet {
  woolCoatMat: THREE.MeshPhysicalMaterial;
  sleeveWoolMat: THREE.MeshPhysicalMaterial;
  silkLiningMat: THREE.MeshPhysicalMaterial;
  brocadeLapelMat: THREE.MeshPhysicalMaterial;
  waistcoatMat: THREE.MeshPhysicalMaterial;
  velvetCollarMat: THREE.MeshPhysicalMaterial;
  champagneGoldMat: THREE.MeshPhysicalMaterial;
  seamGoldMat: THREE.MeshPhysicalMaterial;
  obsidianEnamelMat: THREE.MeshPhysicalMaterial;
  marblePlinthMat: THREE.MeshPhysicalMaterial;
  honedBasaltMat: THREE.MeshStandardMaterial;
  showroomFloorMat: THREE.MeshStandardMaterial;
  contactShadowTex: THREE.CanvasTexture;
  clothUniforms: ClothShaderUniforms;
  textures: THREE.Texture[];
  dispose: () => void;
}

function createCashmereTwillTextures(maxAnisotropy: number) {
  const size = 512;

  // Fine herringbone / diagonal twill bump map
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Subtle fabric nap roughness variation map
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  if (bCtx && rCtx) {
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#c4c4c4';
    rCtx.fillRect(0, 0, size, size);

    const stripeWidth = 16;
    for (let y = 0; y < size; y += 2) {
      for (let x = 0; x < size; x += 2) {
        const band = Math.floor(x / stripeWidth) % 2;
        const diag = band === 0 ? (x + y) % 8 : (x - y + size) % 8;
        const weave = diag < 4 ? 156 : 102;
        const microNoise = ((x * 37 + y * 91) % 13) - 6;
        const bVal = Math.max(0, Math.min(255, weave + microNoise));
        bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
        bCtx.fillRect(x, y, 2, 2);

        const rVal = Math.max(150, Math.min(235, 194 + (diag < 4 ? -12 : 12) + microNoise));
        rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
        rCtx.fillRect(x, y, 2, 2);
      }
    }

    // Subtle vertical couture warp threads
    bCtx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let x = 0; x < size; x += 8) {
      bCtx.fillRect(x, 0, 1, size);
    }
  }

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(9, 11);
  bumpTex.anisotropy = maxAnisotropy;

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.wrapS = THREE.RepeatWrapping;
  roughTex.wrapT = THREE.RepeatWrapping;
  roughTex.repeat.set(9, 11);
  roughTex.anisotropy = maxAnisotropy;

  return { bumpTex, roughTex };
}

function createBrocadeDamaskTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#5c5c5c';
    ctx.fillRect(0, 0, size, size);

    // Repeating tonal baroque-botanical jacquard relief motif
    ctx.strokeStyle = '#dcdcdc';
    ctx.lineWidth = 2.4;

    const cell = 64;
    for (let gy = 0; gy < size + cell; gy += cell) {
      for (let gx = 0; gx < size + cell; gx += cell) {
        const ox = gx + ((gy / cell) % 2 === 0 ? 0 : cell / 2);
        const oy = gy;

        ctx.beginPath();
        ctx.moveTo(ox, oy - 24);
        ctx.bezierCurveTo(ox + 16, oy - 12, ox + 16, oy + 12, ox, oy + 24);
        ctx.bezierCurveTo(ox - 16, oy + 12, ox - 16, oy - 12, ox, oy - 24);
        ctx.stroke();

        // Inner botanical scroll
        ctx.beginPath();
        ctx.arc(ox, oy, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#b8b8b8';
        ctx.fill();

        // Delicate filigree flourishes
        ctx.beginPath();
        ctx.arc(ox - 14, oy - 10, 5, 0, Math.PI * 1.4);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ox + 14, oy + 10, 5, Math.PI, Math.PI * 2.4);
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 4.5);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createNeroMarquinaMarbleTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep obsidian marble base
    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    bgGrad.addColorStop(0, '#0e0e10');
    bgGrad.addColorStop(0.5, '#151518');
    bgGrad.addColorStop(1, '#0c0c0e');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle mineral clouding
    for (let i = 0; i < 650; i++) {
      const x = (i * 89) % size;
      const y = (i * 151) % size;
      const r = 6 + (i % 18);
      ctx.fillStyle = `rgba(34,33,38,0.12)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Delicate champagne-ivory marble veins
    const veins = [
      { sx: 0, sy: 120, cx1: 160, cy1: 90, cx2: 310, cy2: 240, ex: 512, ey: 190, alpha: 0.24, w: 1.8 },
      { sx: 40, sy: 0, cx1: 120, cy1: 180, cx2: 260, cy2: 330, ex: 420, ey: 512, alpha: 0.16, w: 1.2 },
      { sx: 512, sy: 340, cx1: 370, cy1: 310, cx2: 210, cy2: 430, ex: 0, ey: 465, alpha: 0.2, w: 1.5 },
      { sx: 180, sy: 0, cx1: 220, cy1: 140, cx2: 340, cy2: 220, ex: 512, ey: 80, alpha: 0.14, w: 0.9 },
    ];

    for (const v of veins) {
      ctx.strokeStyle = `rgba(206, 184, 146, ${v.alpha})`;
      ctx.lineWidth = v.w;
      ctx.beginPath();
      ctx.moveTo(v.sx, v.sy);
      ctx.bezierCurveTo(v.cx1, v.cy1, v.cx2, v.cy2, v.ex, v.ey);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createBrushedMetalRoughnessTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#383838';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const shade = 44 + ((y * 29) % 34);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(0,0,0,0.92)');
    grad.addColorStop(0.45, 'rgba(0,0,0,0.48)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Extends a MeshPhysicalMaterial with subtle, physically weighted cloth sway on the coat skirt/hem
 * while preserving full PBR lighting, shadows, sheen, and RoomEnvironment reflections.
 */
function attachClothSwayShader(
  material: THREE.MeshPhysicalMaterial,
  uniforms: ClothShaderUniforms,
  cacheKey: string
) {
  material.customProgramCacheKey = () => cacheKey;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uSwayStrength = uniforms.uSwayStrength;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform float uSwayStrength;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        // Weight motion smoothly from 0 at waist/shoulders (y >= 1.72) to full drape sway near hem (y ~ 0.72)
        float drapeWeight = smoothstep(1.75, 0.72, position.y);
        float phase = uTime * 1.15 + position.x * 3.1 + position.z * 2.4;
        float waveA = sin(phase) * 0.017;
        float waveB = cos(uTime * 0.78 - position.y * 2.8 + position.z * 3.6) * 0.011;
        transformed.x += (waveA + waveB * 0.5) * drapeWeight * uSwayStrength;
        transformed.z += (waveB - waveA * 0.45) * drapeWeight * uSwayStrength;`
      );
  };
}

export function createCoutureMaterials(maxAnisotropy: number): CoutureMaterialSet {
  const { bumpTex: woolBump, roughTex: woolRough } = createCashmereTwillTextures(maxAnisotropy);
  const brocadeBump = createBrocadeDamaskTexture(maxAnisotropy);
  const marbleMap = createNeroMarquinaMarbleTexture(maxAnisotropy);
  const brushedRough = createBrushedMetalRoughnessTexture(maxAnisotropy);
  const contactShadowTex = createContactShadowTexture();

  const clothUniforms: ClothShaderUniforms = {
    uTime: { value: 0 },
    uSwayStrength: { value: 1.0 },
  };

  // 1. Primary Double-Faced Obsidian Cashmere Coat Material
  const woolCoatMat = new THREE.MeshPhysicalMaterial({
    color: 0x141417,
    roughness: 0.84,
    metalness: 0.04,
    bumpMap: woolBump,
    bumpScale: 0.016,
    roughnessMap: woolRough,
    sheen: 0.88,
    sheenRoughness: 0.62,
    sheenColor: new THREE.Color(0x52493d),
    side: THREE.FrontSide,
  });
  // Cloned before attaching hem cloth-sway shader so shoulder-pivoted sleeves stay seamlessly anchored
  const sleeveWoolMat = woolCoatMat.clone();
  attachClothSwayShader(woolCoatMat, clothUniforms, 'dasaram-wool-cloth-sway-v1');

  // 2. Interior Smoked-Burgundy / Bronze Silk Coat Lining (visible along front split & hem)
  const silkLiningMat = new THREE.MeshPhysicalMaterial({
    color: 0x261215,
    roughness: 0.34,
    metalness: 0.14,
    bumpMap: brocadeBump,
    bumpScale: 0.008,
    sheen: 0.92,
    sheenRoughness: 0.28,
    sheenColor: new THREE.Color(0x9a5c54),
    side: THREE.BackSide,
  });
  attachClothSwayShader(silkLiningMat, clothUniforms, 'dasaram-silk-lining-sway-v1');

  // 3. Embossed Obsidian Silk Brocade Lapels & Cuffs (signature Dasaram couture contrast)
  const brocadeLapelMat = new THREE.MeshPhysicalMaterial({
    color: 0x161519,
    roughness: 0.36,
    metalness: 0.18,
    bumpMap: brocadeBump,
    bumpScale: 0.022,
    sheen: 0.95,
    sheenRoughness: 0.3,
    sheenColor: new THREE.Color(0xd1b386),
    clearcoat: 0.16,
    clearcoatRoughness: 0.38,
  });

  // 4. Tailored Inner Brocade Waistcoat & Plastron
  const waistcoatMat = new THREE.MeshPhysicalMaterial({
    color: 0x111114,
    roughness: 0.52,
    metalness: 0.1,
    bumpMap: brocadeBump,
    bumpScale: 0.014,
    sheen: 0.78,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color(0x786852),
  });

  // 5. Matte Noir Velvet Stand Collar & Dress Form Neck
  const velvetCollarMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d0d0f,
    roughness: 0.94,
    metalness: 0.02,
    sheen: 1.0,
    sheenRoughness: 0.78,
    sheenColor: new THREE.Color(0x3a342e),
  });

  // 6. Brushed Anisotropic Champagne Gold (buttons, piping, collar finial, chain, inlays)
  const champagneGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xd1b382,
    roughness: 0.2,
    roughnessMap: brushedRough,
    metalness: 0.96,
    anisotropy: 0.85,
    anisotropyRotation: Math.PI / 4,
    clearcoat: 0.28,
    clearcoatRoughness: 0.2,
  });

  // 6b. Cloth-Sway Synchronized Champagne Gold for Couture Seam Piping
  const seamGoldMat = champagneGoldMat.clone();
  attachClothSwayShader(seamGoldMat, clothUniforms, 'dasaram-seam-gold-sway-v1');

  // 7. Glossy Obsidian Enamel (button centers & jewel clasp inlay)
  const obsidianEnamelMat = new THREE.MeshPhysicalMaterial({
    color: 0x09090b,
    roughness: 0.12,
    metalness: 0.25,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  // 8. Polished Nero Marquina Veined Marble Pedestal Top
  const marblePlinthMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: marbleMap,
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.68,
    clearcoatRoughness: 0.18,
  });

  // 9. Honed Matte Basalt Pedestal Lower Steps (high roughness contrast against marble & brass)
  const honedBasaltMat = new THREE.MeshStandardMaterial({
    color: 0x111113,
    roughness: 0.84,
    metalness: 0.06,
  });

  // 10. Showroom Architectural Floor
  const showroomFloorMat = new THREE.MeshStandardMaterial({
    color: 0x0b0b0c,
    roughness: 0.68,
    metalness: 0.18,
  });

  const textures: THREE.Texture[] = [
    woolBump,
    woolRough,
    brocadeBump,
    marbleMap,
    brushedRough,
    contactShadowTex,
  ];

  const materials: THREE.Material[] = [
    woolCoatMat,
    sleeveWoolMat,
    silkLiningMat,
    brocadeLapelMat,
    waistcoatMat,
    velvetCollarMat,
    champagneGoldMat,
    seamGoldMat,
    obsidianEnamelMat,
    marblePlinthMat,
    honedBasaltMat,
    showroomFloorMat,
  ];

  return {
    woolCoatMat,
    sleeveWoolMat,
    silkLiningMat,
    brocadeLapelMat,
    waistcoatMat,
    velvetCollarMat,
    champagneGoldMat,
    seamGoldMat,
    obsidianEnamelMat,
    marblePlinthMat,
    honedBasaltMat,
    showroomFloorMat,
    contactShadowTex,
    clothUniforms,
    textures,
    dispose: () => {
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}

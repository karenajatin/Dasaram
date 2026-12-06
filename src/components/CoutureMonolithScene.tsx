import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { createCoutureMaterials } from '../three/coutureMaterials';
import { buildCoutureEnsemble } from '../three/buildCoutureEnsemble';
import { useLanguage } from '../i18n/LanguageContext';

interface CoutureMonolithSceneProps {
  onEnterHouse: () => void;
  onRequestAccess: () => void;
}

interface CameraChoreographyState {
  desktopPos: [number, number, number];
  desktopTarget: [number, number, number];
  mobilePos: [number, number, number];
  mobileTarget: [number, number, number];
}

// Curated luxury showroom viewpoints cycled smoothly during idle presentation
const SHOWROOM_STATES: CameraChoreographyState[] = [
  // 0: Hero Three-Quarter Full Silhouette
  {
    desktopPos: [2.25, 2.28, 4.95],
    desktopTarget: [-0.42, 1.68, 0.0],
    mobilePos: [0.95, 2.02, 4.85],
    mobileTarget: [0.0, 1.62, 0.0],
  },
  // 1: Elevated Brocade Lapel, Tie Pin & Pocket Chain Study
  {
    desktopPos: [1.72, 2.52, 3.65],
    desktopTarget: [-0.28, 1.94, 0.05],
    mobilePos: [0.75, 2.32, 3.95],
    mobileTarget: [0.0, 1.84, 0.05],
  },
  // 2: Low Architectural Silhouette & Draped Hem Sweep
  {
    desktopPos: [2.75, 1.62, 4.55],
    desktopTarget: [-0.45, 1.56, 0.0],
    mobilePos: [1.25, 1.56, 4.65],
    mobileTarget: [0.0, 1.54, 0.0],
  },
];

// Module-scope scratch allocations (zero GC inside render loop)
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _nextPos = new THREE.Vector3();
const _nextTarget = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const CoutureMonolithScene: React.FC<CoutureMonolithSceneProps> = ({
  onEnterHouse,
  onRequestAccess,
}) => {
  const { t } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let isDesktop = window.innerWidth >= 1024;

    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.056);

    const initialState = SHOWROOM_STATES[0];
    const camera = new THREE.PerspectiveCamera(isDesktop ? 36 : 38, width / height, 0.1, 65);
    camera.position.set(...(isDesktop ? initialState.desktopPos : initialState.mobilePos));

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...(isDesktop ? initialState.desktopTarget : initialState.mobileTarget));
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 7.6;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.54;
    // Keep vertical scrolling fluid on mobile touchscreens while preserving desktop 3D orbit interaction
    controls.enabled = isDesktop;
    renderer.domElement.style.touchAction = isDesktop ? 'none' : 'pan-y';
    controls.update();

    // Track user interaction so OrbitControls always yields gracefully & resumes idle choreography cleanly
    let userDragging = false;
    let lastInteractionTime = -100;
    let elapsedClock = 0;

    const onControlStart = () => {
      userDragging = true;
      lastInteractionTime = elapsedClock;
    };
    const onControlEnd = () => {
      userDragging = false;
      lastInteractionTime = elapsedClock;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // === SHOWROOM STUDIO ENVIRONMENT REFLECTIONS ===
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // === MULTI-POINT LUXURY FASHION SHOWROOM LIGHTING ===
    // Cool ambient sky / warm obsidian bounce fill
    const hemiFill = new THREE.HemisphereLight(0xb2c3da, 0x161310, 0.68);
    scene.add(hemiFill);

    // Warm champagne primary key light with tight PCFSoft shadow frustum
    const keyLight = new THREE.DirectionalLight(0xffe8c4, 2.35);
    keyLight.position.set(4.6, 6.4, 4.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1.0;
    keyLight.shadow.camera.far = 18.0;
    const shadowBound = 3.8;
    keyLight.shadow.camera.left = -shadowBound;
    keyLight.shadow.camera.right = shadowBound;
    keyLight.shadow.camera.top = shadowBound;
    keyLight.shadow.camera.bottom = -shadowBound;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Sculptural champagne rim light carving out obsidian wool shoulders and lapels
    const rimLight = new THREE.DirectionalLight(0xe0c191, 1.85);
    rimLight.position.set(-4.4, 4.1, -3.4);
    scene.add(rimLight);

    // Delicate moving showroom accent light gliding across lapel brocade & gold hardware
    const accentLight = new THREE.PointLight(0xf3d7a8, 1.55, 7.5, 2);
    accentLight.position.set(1.6, 2.35, 1.9);
    scene.add(accentLight);

    // Studio softbox area lights for silk sheen & polished marble speculars (GPU only)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const warmSoftbox = new THREE.RectAreaLight(0xf7e1bc, 2.55, 2.6, 4.4);
      warmSoftbox.position.set(3.4, 2.75, 2.5);
      warmSoftbox.lookAt(0.55, 1.65, 0);
      scene.add(warmSoftbox);

      const coolSoftbox = new THREE.RectAreaLight(0xc2d2e8, 1.15, 2.2, 3.8);
      coolSoftbox.position.set(-2.9, 2.4, 2.2);
      coolSoftbox.lookAt(0.55, 1.7, 0);
      scene.add(coolSoftbox);
    }

    // === BUILD HIGH-DETAIL PROCEDURAL HAUTE-COUTURE ENSEMBLE ===
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const mats = createCoutureMaterials(maxAniso);
    const rig = buildCoutureEnsemble(scene, mats);

    if (prefersReducedMotion) {
      mats.clothUniforms.uSwayStrength.value = 0;
    }

    const applyResponsivePlacement = () => {
      rig.rootGroup.position.x = isDesktop ? 0.55 : 0.0;
    };
    applyResponsivePlacement();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      isDesktop = window.innerWidth >= 1024;
      applyResponsivePlacement();
      controls.enabled = isDesktop;
      renderer.domElement.style.touchAction = isDesktop ? 'none' : 'pan-y';
      camera.fov = isDesktop ? 36 : 38;
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    const onContextLost = (event: Event) => {
      event.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // === ANIMATION LOOP (Software-GL fenceSync Pacing & Zero GC) ===
    let frameId = 0;
    let disposed = false;
    let turntableVelocity = prefersReducedMotion ? 0 : 0.15;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const STAGE_DURATION = 9.5; // seconds per showroom camera state

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      elapsedClock = elapsed;

      const rootX = rig.rootGroup.position.x;

      if (!prefersReducedMotion) {
        // 1. Slow, graceful 360-degree couture turntable (eases smoothly down during drag)
        const targetSpin = userDragging ? 0 : 0.15;
        turntableVelocity = THREE.MathUtils.damp(turntableVelocity, targetSpin, 3.5, delta);
        rig.garmentPivot.rotation.y += turntableVelocity * delta;

        // 2. Subtle museum-grade levitation of the sculpted ensemble above grounded pedestal
        rig.garmentPivot.position.y = Math.sin(elapsed * 0.9) * 0.028;

        // 3. Real-time fabric & sleeve motion (GPU skirt sway + shoulder-pivoted breathing sway)
        mats.clothUniforms.uTime.value = elapsed;
        const sleeveBreath = Math.sin(elapsed * 0.85) * 0.015;
        rig.leftSleeveGroup.rotation.z = sleeveBreath;
        rig.rightSleeveGroup.rotation.z = -sleeveBreath;
        rig.leftSleeveGroup.rotation.x = Math.cos(elapsed * 0.62) * 0.011;
        rig.rightSleeveGroup.rotation.x = -Math.cos(elapsed * 0.62 + 0.5) * 0.011;

        // 4. Living showroom reflection sweep (gentle key/rim/accent highlight drift)
        const lightAngle = Math.sin(elapsed * 0.24) * 0.55;
        rimLight.position.set(
          rootX - 4.4 * Math.cos(lightAngle),
          4.05 + Math.sin(elapsed * 0.35) * 0.22,
          -3.4 + Math.sin(lightAngle) * 1.4
        );
        accentLight.position.set(
          rootX + Math.cos(elapsed * 0.38) * 1.55,
          2.25 + Math.sin(elapsed * 0.52) * 0.28,
          1.65 + Math.sin(elapsed * 0.38) * 0.65
        );

        // 5. Counter-drifting architectural champagne meridian rings
        rig.outerHalo.rotation.z = 0.14 + elapsed * 0.055;
        rig.outerHalo.rotation.y = 0.22 + Math.sin(elapsed * 0.18) * 0.12;
        rig.innerHalo.rotation.z = -0.2 - elapsed * 0.072;
        rig.innerHalo.rotation.x = -0.48 + Math.cos(elapsed * 0.2) * 0.08;

        // 6. Smooth multi-state cinematic camera choreography (active when user is idle)
        const idleSeconds = elapsed - lastInteractionTime;
        if (!userDragging && idleSeconds > 6.5) {
          const cycle = (elapsed / STAGE_DURATION) % SHOWROOM_STATES.length;
          const idxA = Math.floor(cycle);
          const idxB = (idxA + 1) % SHOWROOM_STATES.length;
          const frac = cycle - idxA;
          // Hold serenely in each composition, then glide smoothly over the final 35% of the window
          const blendRaw = THREE.MathUtils.clamp((frac - 0.65) / 0.35, 0, 1);
          const blend = blendRaw * blendRaw * (3 - 2 * blendRaw);

          const stA = SHOWROOM_STATES[idxA];
          const stB = SHOWROOM_STATES[idxB];

          const posA = isDesktop ? stA.desktopPos : stA.mobilePos;
          const posB = isDesktop ? stB.desktopPos : stB.mobilePos;
          const tgtA = isDesktop ? stA.desktopTarget : stA.mobileTarget;
          const tgtB = isDesktop ? stB.desktopTarget : stB.mobileTarget;

          _camGoalPos.set(posA[0], posA[1], posA[2]);
          _nextPos.set(posB[0], posB[1], posB[2]);
          _camGoalPos.lerp(_nextPos, blend);

          // Micro organic showroom dolly drift so the camera feels alive even during holds
          _camGoalPos.x += Math.sin(elapsed * 0.22) * 0.16;
          _camGoalPos.y += Math.cos(elapsed * 0.19) * 0.06;

          _camGoalTarget.set(tgtA[0], tgtA[1], tgtA[2]);
          _nextTarget.set(tgtB[0], tgtB[1], tgtB[2]);
          _camGoalTarget.lerp(_nextTarget, blend);

          const camDamp = 1 - Math.exp(-1.65 * delta);
          camera.position.lerp(_camGoalPos, camDamp);
          controls.target.lerp(_camGoalTarget, camDamp);
        }
      }

      // 7. Instanced atmospheric champagne dust motes
      const motes = rig.moteSeeds;
      for (let i = 0; i < motes.length; i++) {
        const s = motes[i];
        const angle = s.angle + (prefersReducedMotion ? 0 : elapsed * s.speed);
        const yOff = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.52 + i) * 0.11;
        _pos.set(
          rootX + Math.cos(angle) * s.radius,
          s.yBase + yOff,
          Math.sin(angle) * s.radius
        );
        _scale.setScalar(s.scale);
        _mat4.compose(_pos, _quat, _scale);
        rig.moteMesh.setMatrixAt(i, _mat4);
      }
      rig.moteMesh.instanceMatrix.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      rig.dispose();
      mats.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="luxury-section-divider relative w-full lg:min-h-screen overflow-hidden bg-[#0a0a0a] flex flex-col lg:block pt-16 lg:pt-0"
    >
      {/* Subtle slow-drifting ambient champagne glow behind 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[26rem] w-[26rem] lg:h-[34rem] lg:w-[34rem] rounded-full ambient-champagne-drift"
        style={{
          background:
            'radial-gradient(circle, rgba(198,168,124,0.16) 0%, rgba(198,168,124,0.03) 45%, transparent 72%)',
        }}
      />

      {/* Dedicated 3D Couture Stage: clean top showcase on mobile, full-bleed stage on desktop */}
      <div className="relative w-full h-[46vh] min-h-[300px] max-h-[420px] lg:absolute lg:inset-0 lg:h-full lg:max-h-none">
        <div
          ref={mountRef}
          className="absolute inset-0 w-full h-full lg:cursor-grab lg:active:cursor-grabbing"
        />

        {/* Graceful fallback if WebGL is unavailable */}
        {webglUnavailable && (
          <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-16 pointer-events-none">
            <svg
              viewBox="0 0 320 480"
              className="w-48 lg:w-72 h-auto opacity-60"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M160 40 L220 96 L195 210 L235 420 L85 420 L125 210 L100 96 Z"
                stroke="#c6a87c"
                strokeWidth="1"
              />
              <circle cx="160" cy="210" r="110" stroke="#c6a87c" strokeOpacity="0.35" strokeWidth="0.75" />
            </svg>
          </div>
        )}

        {/* Mobile bottom vignette seamlessly melting the 3D stage into editorial obsidian */}
        <div
          aria-hidden="true"
          className="pointer-events-none lg:hidden absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/65 to-transparent"
        />
      </div>

      {/* Desktop-only left contrast scrim so typography stays razor-legible over full-bleed 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[60%] bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/68 to-transparent"
      />

      {/* Semantic Editorial Foreground Content */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-6 md:px-12 pb-14 pt-1 lg:min-h-screen flex flex-col justify-center lg:pt-28 lg:pb-24 lg:pointer-events-none">
        <div className="max-w-xl lg:pointer-events-auto">
          <p className="text-xs sm:text-sm text-[#c6a87c] tracking-[0.05em] mb-3.5 lg:mb-6">
            {t.hero.kicker}
          </p>

          <h1 className="font-serif text-[clamp(2.1rem,8.4vw,3.1rem)] lg:text-[clamp(3.25rem,5.4vw,5rem)] leading-[1.08] lg:leading-[1.03] tracking-[-0.02em] lg:tracking-[-0.025em] text-[#edeae4] font-normal">
            {t.hero.headline}
          </h1>

          <p className="mt-4 lg:mt-7 text-[14.5px] sm:text-[15px] md:text-base leading-[1.72] lg:leading-[1.75] text-[#a5a096] max-w-md">
            {t.hero.description}
          </p>

          <div className="mt-7 lg:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-7">
            <button
              type="button"
              onClick={onEnterHouse}
              className="btn-luxury-primary w-full sm:w-auto px-8 lg:px-9 py-3.5 lg:py-4 text-sm min-h-[48px]"
            >
              {t.hero.enterHouse}
            </button>

            <button
              type="button"
              onClick={onRequestAccess}
              className="btn-luxury-link self-start sm:self-auto text-sm py-1"
            >
              {t.hero.requestAccess}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

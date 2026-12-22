import { useEffect, useRef } from 'react';
import type { AmbienceMode } from '../data/studioData';

interface CursorLightShadeProps {
  ambience: AmbienceMode;
}

const AMBIENCE_STYLES: Record<
  AmbienceMode,
  { outerLeft: string; outerRight: string; core: string }
> = {
  imperial: {
    outerLeft:
      'radial-gradient(circle at 36% 50%, rgba(59, 130, 246, 0.16) 0%, rgba(37, 99, 235, 0.07) 38%, rgba(7, 9, 19, 0) 70%)',
    outerRight:
      'radial-gradient(circle at 64% 50%, rgba(244, 63, 94, 0.16) 0%, rgba(217, 35, 75, 0.07) 38%, rgba(7, 9, 19, 0) 70%)',
    core:
      'radial-gradient(circle at center, rgba(255, 228, 160, 0.16) 0%, rgba(228, 234, 243, 0.08) 38%, rgba(242, 200, 106, 0.025) 60%, rgba(7, 9, 19, 0) 76%)',
  },
  sapphire: {
    outerLeft:
      'radial-gradient(circle at center, rgba(96, 165, 250, 0.2) 0%, rgba(37, 99, 235, 0.09) 40%, rgba(7, 9, 19, 0) 72%)',
    outerRight:
      'radial-gradient(circle at center, rgba(228, 234, 243, 0.11) 0%, rgba(169, 181, 201, 0.04) 44%, rgba(7, 9, 19, 0) 72%)',
    core:
      'radial-gradient(circle at center, rgba(247, 250, 255, 0.15) 0%, rgba(255, 228, 160, 0.07) 42%, rgba(7, 9, 19, 0) 75%)',
  },
  crimson: {
    outerLeft:
      'radial-gradient(circle at center, rgba(251, 88, 120, 0.2) 0%, rgba(217, 35, 75, 0.09) 40%, rgba(7, 9, 19, 0) 72%)',
    outerRight:
      'radial-gradient(circle at center, rgba(242, 200, 106, 0.14) 0%, rgba(196, 150, 61, 0.05) 44%, rgba(7, 9, 19, 0) 72%)',
    core:
      'radial-gradient(circle at center, rgba(255, 228, 160, 0.17) 0%, rgba(255, 240, 230, 0.07) 42%, rgba(7, 9, 19, 0) 75%)',
  },
};

export function CursorLightShade({ ambience }: CursorLightShadeProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const outerLeftRef = useRef<HTMLDivElement | null>(null);
  const outerRightRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) {
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let outerX = targetX;
    let outerY = targetY;
    let coreX = targetX;
    let coreY = targetY;
    let visible = false;
    let rafId = 0;
    let lastTime = 0;

    const setVisibility = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = show ? '1' : '0';
      }
    };

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const outerEase = 1 - Math.exp(-6.5 * dt);
      const coreEase = 1 - Math.exp(-15.5 * dt);

      outerX += (targetX - outerX) * outerEase;
      outerY += (targetY - outerY) * outerEase;
      coreX += (targetX - coreX) * coreEase;
      coreY += (targetY - coreY) * coreEase;

      if (outerLeftRef.current) {
        outerLeftRef.current.style.transform = `translate3d(${outerX - 360}px, ${outerY - 360}px, 0)`;
      }
      if (outerRightRef.current) {
        outerRightRef.current.style.transform = `translate3d(${outerX - 360}px, ${outerY - 360}px, 0)`;
      }
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${coreX - 180}px, ${coreY - 180}px, 0)`;
      }

      const settled =
        Math.abs(targetX - outerX) < 0.35 &&
        Math.abs(targetY - outerY) < 0.35 &&
        Math.abs(targetX - coreX) < 0.35 &&
        Math.abs(targetY - coreY) < 0.35;

      if (!settled) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        outerX = targetX;
        outerY = targetY;
        coreX = targetX;
        coreY = targetY;
      }
      setVisibility(true);
      startLoop();
    };

    const handlePointerLeave = () => {
      setVisibility(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const palette = AMBIENCE_STYLES[ambience];

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-0 transition-opacity duration-500"
    >
      <div
        ref={outerLeftRef}
        className="absolute top-0 left-0 h-[720px] w-[720px]"
        style={{ background: palette.outerLeft }}
      />
      <div
        ref={outerRightRef}
        className="absolute top-0 left-0 h-[720px] w-[720px]"
        style={{ background: palette.outerRight }}
      />
      <div
        ref={coreRef}
        className="absolute top-0 left-0 h-[360px] w-[360px]"
        style={{ background: palette.core }}
      />
    </div>
  );
}

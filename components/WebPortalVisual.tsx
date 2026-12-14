'use client';

import Image from 'next/image';
import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface WebPortalVisualProps {
  hovered?: boolean;
  imagePath?: string;
  alt?: string;
  testId?: string;
  accent?: 'web' | 'data';
}

const DEFAULT_WEB_IMAGE_PATH =
  '/assets/aistudio/download__2_.jpeg_21d9c056_2K_af0eb54d.jpg';

export default function WebPortalVisual({
  hovered = false,
  imagePath = DEFAULT_WEB_IMAGE_PATH,
  alt = 'Web Developer — Code. Build. Create.',
  testId = 'web-portal-3d-visual',
  accent = 'web',
}: WebPortalVisualProps) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 210, damping: 22, mass: 0.8 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const pointerRotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const pointerRotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);
  const glareTint =
    accent === 'data' ? 'rgba(56,189,248,0.10)' : 'rgba(120,180,255,0.08)';
  const specularGradient = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.22) 0%, ${glareTint} 34%, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const ambientBackdropClass =
    accent === 'data'
      ? 'bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.18),rgba(168,85,247,0.12)_45%,rgba(6,9,19,0.95)_85%)]'
      : 'bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),rgba(139,92,246,0.10)_45%,rgba(6,9,19,0.95)_85%)]';

  const extrudedEdgeClass =
    accent === 'data'
      ? 'from-cyan-400/30 via-sky-500/20 to-purple-500/35'
      : 'from-sky-400/25 via-indigo-500/20 to-violet-500/30';

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid={testId}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060913] p-3 sm:p-4"
      style={{ perspective: 1050 }}
    >
      {/* Subtle 3D Spatial Depth Backdrop Behind the Floating Image */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${ambientBackdropClass}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-30 [background-image:linear-gradient(to_right,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:26px_26px] [transform:rotateX(65deg)_translateY(28%)]"
      />

      {/* Ambient Floating 3D Layer */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                y: hovered ? [-2, -8, -2] : [-3, 3, -3],
                rotateX: hovered ? [1.2, -1.2, 1.2] : [0.8, -0.8, 0.8],
                rotateY: hovered ? [-1.8, 1.8, -1.8] : [-1.2, 1.2, -1.2],
                rotateZ: hovered ? [-0.6, 0.6, -0.6] : [-0.4, 0.4, -0.4],
              }
        }
        transition={{
          duration: hovered ? 3.2 : 5.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex h-full w-full items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Pointer-Driven 3D Tilt Plane Holding the Exact Unaltered Image */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  rotateX: pointerRotateX,
                  rotateY: pointerRotateY,
                  x: parallaxX,
                  y: parallaxY,
                  transformStyle: 'preserve-3d',
                }
          }
          animate={
            prefersReduced
              ? undefined
              : hovered
                ? { scale: 1.038 }
                : { scale: [0.99, 1.012, 0.99] }
          }
          transition={{
            scale: hovered
              ? { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
              : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative aspect-[3/2] h-full max-h-full max-w-full rounded-xl shadow-[0_24px_44px_-10px_rgba(0,0,0,0.92)] ring-1 ring-white/20"
        >
          {/* Extruded Back Edge Layers for True 3D Slab Depth */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br ${extrudedEdgeClass}`}
            style={{ transform: 'translateZ(-12px) scale(1.018)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl border border-white/15 bg-[#0A1020]/90"
            style={{ transform: 'translateZ(-6px) scale(1.008)' }}
          />

          {/* Unaltered Original Image */}
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#050811]">
            <Image
              src={imagePath}
              alt={alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 480px"
              referrerPolicy="no-referrer"
              className="object-contain"
            />

            {/* Interactive Cursor Specular Highlight (Transparent Soft Sheen) */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                style={{ background: specularGradient }}
                className="pointer-events-none absolute inset-0 opacity-75 mix-blend-screen"
              />
            )}

            {/* Periodic Subtle Light Sweep Across Surface */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-130%', '160%'] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  repeatDelay: 3.2,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

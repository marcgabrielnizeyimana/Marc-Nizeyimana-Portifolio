'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

const HERO_PORTRAIT_PATH =
  '/assets/aistudio/Hi__I_m_Abiola.jpeg_30e5750d_2K_ba80bf9d.jpg';

export default function HeroPortrait3D() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 190, damping: 20, mass: 0.85 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const pointerRotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const pointerRotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const backDepthX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backDepthY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ['12%', '88%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['12%', '88%']);
  const specularGradient = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.18) 0%, rgba(255,1,79,0.08) 32%, transparent 64%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid="hero-3d-portrait"
      className="relative mx-auto flex w-full max-w-[380px] items-center justify-center sm:max-w-[420px] lg:mx-0 lg:ml-auto"
      style={{ perspective: 1150 }}
    >
      {/* Ambient 3D Crimson & Cool Depth Aura Behind the Borderless Artwork */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{
            scale: hovered ? [1.02, 1.08, 1.02] : [0.96, 1.04, 0.96],
            opacity: hovered ? [0.55, 0.78, 0.55] : [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-6 -z-20 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,1,79,0.28),rgba(56,189,248,0.10)_52%,transparent_75%)] blur-2xl"
        />
      )}

      {/* Subtle Counter-Rotating 3D Depth Halo Behind the Artwork */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ x: backDepthX, y: backDepthY }}
          animate={{ rotateZ: [0, 360] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,1,79,0.22)_70deg,transparent_150deg,rgba(255,255,255,0.09)_240deg,transparent_360deg)] opacity-60 blur-xl"
        />
      )}

      {/* Continuous Ambient 3D Levitation & Multi-Axis Motion */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                y: hovered ? [-4, -12, -4] : [0, -9, 0],
                rotateX: hovered ? [1.6, -1.6, 1.6] : [1.0, -1.0, 1.0],
                rotateY: hovered ? [-2.4, 2.4, -2.4] : [-1.6, 1.6, -1.6],
                rotateZ: hovered ? [-0.7, 0.7, -0.7] : [-0.45, 0.45, -0.45],
              }
        }
        transition={{
          duration: hovered ? 3.4 : 5.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Pointer-Driven 3D Spring Tilt & Parallax Plane */}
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
                ? { scale: 1.035 }
                : { scale: [0.992, 1.01, 0.992] }
          }
          transition={{
            scale: hovered
              ? { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
              : { duration: 5.0, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative aspect-[1790/2240] w-full"
        >
          {/* Extruded Deep 3D Shadow Planes Behind (Zero Outer Border) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-2xl bg-gradient-to-br from-[#FF014F]/30 via-[#0B101C]/80 to-black/90 blur-md"
            style={{ transform: 'translateZ(-22px) scale(0.98)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[#0B0D11] shadow-[0_30px_65px_-12px_rgba(0,0,0,0.92)]"
            style={{ transform: 'translateZ(-10px)' }}
          />

          {/* Borderless Unaltered Original Image */}
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#0F1012]">
            <Image
              src={HERO_PORTRAIT_PATH}
              alt="Marc Gabriel Nizeyimana — Web Developer, Data Analyst, Data Annotation & QA, IT Support Specialist"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              referrerPolicy="no-referrer"
              className="object-contain"
            />

            {/* Interactive Cursor Specular Sheen */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                style={{ background: specularGradient }}
                className="pointer-events-none absolute inset-0 opacity-75 mix-blend-screen"
              />
            )}

            {/* Periodic Subtle Diagonal Light Sweep */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-130%', '160%'] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  repeatDelay: 3.4,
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

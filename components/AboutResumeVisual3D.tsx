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

const ABOUT_RESUME_IMAGE_PATH =
  '/assets/aistudio/Professional_Resume_Template_Modern_bba3918a_2K_b6c6fca9.jpg';

export default function AboutResumeVisual3D() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 195, damping: 21, mass: 0.85 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const pointerRotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const pointerRotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ['12%', '88%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['12%', '88%']);
  const specularGradient = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.28) 0%, rgba(255,1,79,0.08) 32%, transparent 66%)`;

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
      data-testid="about-3d-visual"
      className="neu-inset relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-[#E3E8ED] p-3"
      style={{ perspective: 1050 }}
    >
      {/* Subtle Ambient Rose & Depth Glow Behind the Floating Sheet */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{
            scale: hovered ? [1.0, 1.06, 1.0] : [0.95, 1.02, 0.95],
            opacity: hovered ? [0.45, 0.7, 0.45] : [0.25, 0.42, 0.25],
          }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,1,79,0.18),rgba(148,163,184,0.15)_55%,transparent_80%)] blur-xl"
        />
      )}

      {/* Continuous Ambient 3D Levitation & Multi-Axis Motion */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                y: hovered ? [-3, -9, -3] : [-2, 4, -2],
                rotateX: hovered ? [1.4, -1.4, 1.4] : [0.9, -0.9, 0.9],
                rotateY: hovered ? [-2.0, 2.0, -2.0] : [-1.3, 1.3, -1.3],
                rotateZ: hovered ? [-0.5, 0.5, -0.5] : [-0.35, 0.35, -0.35],
              }
        }
        transition={{
          duration: hovered ? 3.2 : 5.4,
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
                ? { scale: 1.03 }
                : { scale: [0.992, 1.008, 0.992] }
          }
          transition={{
            scale: hovered
              ? { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
              : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative aspect-[1664/2354] w-full rounded-lg shadow-[0_20px_38px_-10px_rgba(30,33,37,0.38)]"
        >
          {/* Extruded Back Edge Layers for 3D Card Thickness */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-br from-[#FF014F]/35 via-slate-400/35 to-slate-600/35"
            style={{ transform: 'translateZ(-12px) scale(1.014)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg border border-white/60 bg-slate-300/75"
            style={{ transform: 'translateZ(-6px) scale(1.006)' }}
          />

          {/* Unaltered Original Image */}
          <div className="relative h-full w-full overflow-hidden rounded-lg bg-white ring-1 ring-black/5">
            <Image
              src={ABOUT_RESUME_IMAGE_PATH}
              alt="Marc Gabriel Nizeyimana — Modern Resume Visual"
              fill
              sizes="(max-width: 1024px) 100vw, 340px"
              referrerPolicy="no-referrer"
              className="object-contain"
            />

            {/* Interactive Cursor Specular Highlight */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                style={{ background: specularGradient }}
                className="pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay"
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
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

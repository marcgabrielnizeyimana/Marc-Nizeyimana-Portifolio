'use client';

import { type ReactNode, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { useIsMobile } from '@/hooks/use-mobile';

export type AssembleDirection =
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right';

export interface ScrollAssembleProps {
  children: ReactNode;
  direction?: AssembleDirection;
  delay?: number;
  distance?: number;
  xOffset?: number;
  yOffset?: number;
  amount?: number;
  className?: string;
}

function resolveInitialOffset(
  direction: AssembleDirection,
  distance?: number,
  xOffset?: number,
  yOffset?: number
): { x: number; y: number } {
  let x = 0;
  let y = 0;

  switch (direction) {
    case 'left':
      x = -(distance ?? 100);
      break;
    case 'right':
      x = distance ?? 100;
      break;
    case 'top':
      y = -(distance ?? 60);
      break;
    case 'bottom':
      y = distance ?? 80;
      break;
    case 'bottom-left':
      x = -60;
      y = distance ?? 80;
      break;
    case 'bottom-right':
      x = 60;
      y = distance ?? 80;
      break;
  }

  if (typeof xOffset === 'number') x = xOffset;
  if (typeof yOffset === 'number') y = yOffset;

  return { x, y };
}

export default function ScrollAssemble({
  children,
  direction = 'bottom',
  delay = 0,
  distance,
  xOffset,
  yOffset,
  amount,
  className = '',
}: ScrollAssembleProps) {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const triggerRef = useRef<HTMLDivElement>(null);

  const threshold = amount ?? (isMobile ? 0.04 : 0.08);
  const inView = useInView(triggerRef, {
    once: false,
    amount: threshold,
  });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const base = resolveInitialOffset(direction, distance, xOffset, yOffset);
  const mobileScale = isMobile ? 0.45 : 1;
  const hiddenState = {
    x: Math.round(base.x * mobileScale),
    y: Math.round(base.y * mobileScale),
    opacity: 0,
  };

  const fullHeightClass = className.includes('h-full') ? 'h-full' : '';

  return (
    <div ref={triggerRef} className={className}>
      <motion.div
        initial={hiddenState}
        animate={inView ? { x: 0, y: 0, opacity: 1 } : hiddenState}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 20,
          mass: 0.75,
          delay: inView ? delay : 0,
        }}
        className={fullHeightClass}
      >
        {children}
      </motion.div>
    </div>
  );
}

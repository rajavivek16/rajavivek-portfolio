import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ScrollRevealCardProps {
  children: ReactNode;
  className?: string;
  index?: number;
  parallaxOffset?: number;
  tiltAngle?: number;
}

/**
 * Wraps any card with smooth GPU-accelerated scroll-linked depth, scale, and 3D tilt effects.
 */
export default function ScrollRevealCard({
  children,
  className = '',
  index = 0,
  parallaxOffset = 24,
  tiltAngle = 6,
}: ScrollRevealCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.5,
  });

  // Card scales gently as it enters, settles cleanly at 1 in the center, and slightly recedes on exit
  const scale = useTransform(smoothProgress, [0, 0.35, 0.72, 1], [0.93, 1, 1, 0.96]);
  // Alternating vertical parallax drift per column/index for layered motion
  const direction = index % 2 === 0 ? 1 : -1;
  const y = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    [parallaxOffset + direction * 8, 0, -parallaxOffset * 0.6]
  );
  // Subtle 3D tilt as card enters viewport
  const rotateX = useTransform(smoothProgress, [0, 0.38, 0.75, 1], [tiltAngle, 0, 0, -tiltAngle * 0.4]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        y,
        rotateX,
        transformPerspective: 1000,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

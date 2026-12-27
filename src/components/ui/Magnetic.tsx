import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** 0–1. Higher values pull the element further toward the pointer. */
  strength?: number;
}

/**
 * Soft magnetic hover: the child follows the pointer by a small amount and
 * springs back to rest. Disabled for touch and reduced-motion users.
 */
export function Magnetic({ children, className = '', strength = 0.24 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 170, damping: 18, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 170, damping: 18, mass: 0.45 });

  function handleMove(event: React.PointerEvent<HTMLSpanElement>) {
    if (reduced || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
}

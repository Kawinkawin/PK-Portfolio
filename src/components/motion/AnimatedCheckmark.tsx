import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../../motion/tokens';

interface AnimatedCheckmarkProps {
  className?: string;
}

export function AnimatedCheckmark({ className = '' }: AnimatedCheckmarkProps) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M3.2 8.4L6.4 11.6L12.8 4.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduce ? 0 : 0.24, ease: EASE_OUT }}
      />
    </svg>
  );
}

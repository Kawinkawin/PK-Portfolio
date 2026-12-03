import type { Transition, Variants } from 'motion/react';

/**
 * Shared Motion tokens aligned with CSS variables and editorial precision.
 * All module-level constants prevent unnecessary object re-creation across renders.
 */

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 30,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  duration: 0.45,
  bounce: 0.15,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
} as const;

export const SECTION_STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
};

export const GRID_CELL_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: EASE_OUT,
    },
  },
};

export const HERO_CONTAINER_VARIANTS: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
};

export const HERO_ITEM_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: EASE_OUT,
    },
  },
};

export const PROJECT_CARD_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 12,
  },
  visible: (index: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.34,
      delay: Math.min(index * 0.045, 0.24),
      ease: EASE_OUT,
    },
  }),
  exit: {
    opacity: 0,
    scale: 0.96,
    y: -6,
    transition: {
      duration: 0.18,
      ease: EASE_OUT,
    },
  },
};

export const LAYOUT_FLOW_SPRING: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

import type { HTMLMotionProps } from 'motion/react';
export const sectionAnimation = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  style: { willChange: 'transform, opacity' },
} satisfies HTMLMotionProps<'section'>;

import React from 'react';
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from 'motion/react';

export interface ShimmeringTextProps extends Omit<HTMLMotionProps<'span'>, 'children'> {
  text: string;
  duration?: number;
  transition?: Transition;
  wave?: boolean;
  color?: string;
  shimmeringColor?: string;
}

export const ShimmeringText: React.FC<ShimmeringTextProps> = ({
  text,
  duration = 1.4,
  transition,
  wave = false,
  className = '',
  color = 'rgba(255, 255, 255, 0.48)',
  shimmeringColor = '#FFFFFF',
  ...props
}) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  if (prefersReducedMotion) {
    return (
      <span
        className={`inline-block ${className}`}
        style={{ color: shimmeringColor }}
      >
        {text}
      </span>
    );
  }

  const chars = Array.from(text);

  return (
    <motion.span
      className={`relative inline-block [perspective:500px] ${className}`}
      style={
        {
          '--cg-gallery-shimmer-base': color,
          '--cg-gallery-shimmer-highlight': shimmeringColor,
          color,
        } as React.CSSProperties
      }
      aria-label={text}
      {...props}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden="true"
          className="inline-block whitespace-pre [transform-style:preserve-3d]"
          initial={{
            ...(wave
              ? {
                  scale: 1,
                  rotateY: 0,
                }
              : {}),
            color,
          }}
          animate={{
            ...(wave
              ? {
                  x: [0, 5, 0],
                  y: [0, -5, 0],
                  scale: [1, 1.1, 1],
                  rotateY: [0, 15, 0],
                }
              : {}),
            color: [color, shimmeringColor, color],
          }}
          transition={{
            duration,
            repeat: Infinity,
            repeatType: 'loop',
            repeatDelay: chars.length * 0.14,
            delay: (i * duration) / chars.length,
            ease: 'easeInOut',
            ...transition,
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default ShimmeringText;

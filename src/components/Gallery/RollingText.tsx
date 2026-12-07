import React, { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type Transition,
  type UseInViewOptions,
} from 'motion/react';

const formatCharacter = (char: string) => (char === ' ' ? '\u00A0' : char);

const ENTRY_ANIMATION = {
  initial: { rotateX: 0 },
  animate: { rotateX: 90 },
};

const EXIT_ANIMATION = {
  initial: { rotateX: 90 },
  animate: { rotateX: 0 },
};

export interface RollingTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  transition?: Transition;
  inView?: boolean;
  inViewOnce?: boolean;
  inViewMargin?: UseInViewOptions['margin'];
}

export const RollingText: React.FC<RollingTextProps> = ({
  text,
  transition = { duration: 0.5, delay: 0.1, ease: 'easeOut' },
  inView = false,
  inViewOnce = false,
  inViewMargin = '0px',
  className = '',
  ...props
}) => {
  const localRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const inViewResult = useInView(localRef, {
    once: inViewOnce,
    margin: inViewMargin,
  });
  const isInView = !inView || inViewResult;

  if (prefersReducedMotion) {
    return (
      <span ref={localRef} className={`inline-block ${className}`} {...props}>
        {text}
      </span>
    );
  }

  const characters = Array.from(text);
  const stepDelay = typeof transition?.delay === 'number' ? transition.delay : 0.1;

  return (
    <span
      ref={localRef}
      data-slot="rolling-text"
      className={`inline-block ${className}`}
      aria-label={text}
      {...props}
    >
      {characters.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="relative inline-block [perspective:9999999px] [transform-style:preserve-3d] w-auto"
          aria-hidden="true"
        >
          <motion.span
            className="absolute left-0 top-0 inline-block [backface-visibility:hidden] [transform-origin:50%_25%]"
            initial={ENTRY_ANIMATION.initial}
            animate={isInView ? ENTRY_ANIMATION.animate : ENTRY_ANIMATION.initial}
            transition={{
              ...transition,
              delay: idx * stepDelay,
            }}
          >
            {formatCharacter(char)}
          </motion.span>
          <motion.span
            className="absolute left-0 top-0 inline-block [backface-visibility:hidden] [transform-origin:50%_100%]"
            initial={EXIT_ANIMATION.initial}
            animate={isInView ? EXIT_ANIMATION.animate : EXIT_ANIMATION.initial}
            transition={{
              ...transition,
              delay: idx * stepDelay + 0.3,
            }}
          >
            {formatCharacter(char)}
          </motion.span>
          <span className="invisible">{formatCharacter(char)}</span>
        </span>
      ))}
    </span>
  );
};

export default RollingText;

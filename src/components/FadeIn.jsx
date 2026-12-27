
import React from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

/* ANIMATION DIRECTIONS */

const directions = {
  up: {
    y: 24,
    x: 0,
  },

  down: {
    y: -24,
    x: 0,
  },

  left: {
    x: 20,
    y: 0,
  },

  right: {
    x: -20,
    y: 0,
  },
};

/* REUSABLE FADE IN COMPONENT */

export default function FadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  className = "",
  disabled = false,
}) {

  /* ACCESSIBILITY PREFERENCE */

  const prefersReducedMotion =
    useReducedMotion();

  const shouldAnimate =
    !disabled && !prefersReducedMotion;

  /* SELECT ANIMATION DIRECTION */

  const selectedDirection =
    directions[direction] || directions.up;

  /* ANIMATION TIMING */

  const animationDelay =
    Number.isFinite(delay)
      ? Math.min(Math.max(delay, 0), 0.5)
      : 0;

  const animationDuration =
    Number.isFinite(duration)
      ? Math.min(Math.max(duration, 0.2), 1.2)
      : 0.7;

  /* REDUCED MOTION SUPPORT */

  if (!shouldAnimate) {
    return (
      <div className={className}>
        {children}
      </div>
    );
  }

  /* SCROLL REVEAL ANIMATION */

  return (
    <motion.div
      initial={{
        opacity: 0.45,
        ...selectedDirection,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0,
        margin: "0px 0px -20px 0px",
      }}
      transition={{
        duration: animationDuration,
        delay: animationDelay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

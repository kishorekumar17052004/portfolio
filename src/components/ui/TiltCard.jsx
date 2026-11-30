import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

export function TiltCard({ children, className = '', intensity = 8 }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(-200);
  const spotY = useMotionValue(-200);
  const spotOpacity = useMotionValue(0);

  const springConfig = { stiffness: 240, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(smoothX, [0, 1], [-intensity, intensity]);
  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${spotX}px ${spotY}px, rgba(99, 102, 241, 0.14), rgba(56, 189, 248, 0.05) 45%, transparent 78%)`;

  useEffect(() => {
    if (reduceMotion) {
      mouseX.set(0.5);
      mouseY.set(0.5);
      spotOpacity.set(0);
    }
  }, [reduceMotion, mouseX, mouseY, spotOpacity]);

  const handlePointerMove = (e) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(Math.min(Math.max(x / rect.width, 0), 1));
    mouseY.set(Math.min(Math.max(y / rect.height, 0), 1));
    spotX.set(x);
    spotY.set(y);
    spotOpacity.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    spotOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reduceMotion
          ? undefined
          : {
              transformPerspective: 1100,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative overflow-hidden ${className}`}
    >
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: spotOpacity,
            background: spotlightBg,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

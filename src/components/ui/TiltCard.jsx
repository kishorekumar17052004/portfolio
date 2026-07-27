import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const updateTilt = (clientX, clientY) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const rX = ((mouseY - height / 2) / height) * -12;
      const rY = ((mouseX - width / 2) / width) * 12;

      setRotateX(rX);
      setRotateY(rY);
      setSpotlightPos({ x: mouseX, y: mouseY });
    });
  };

  const handleMouseMove = (e) => {
    updateTilt(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }
    setRotateX(0);
    setRotateY(0);
    setSpotlightPos({ x: -100, y: -100 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(124, 58, 237, 0.18), transparent 80%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

import { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export function TypingText({
  titles,
  typingSpeed = 85,
  deletingSpeed = 45,
  delayBetween = 2000,
}) {
  const reduceMotion = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || titles.length === 0) return undefined;

    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      if (subIndex === 0) {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
        return undefined;
      }

      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev - 1);
      }, deletingSpeed);
      return () => clearTimeout(timeout);
    }

    if (subIndex === currentTitle.length) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, delayBetween);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + 1);
    }, typingSpeed);
    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, titleIndex, titles, typingSpeed, deletingSpeed, delayBetween, reduceMotion]);

  if (reduceMotion) {
    return (
      <span className="gradient-text-accent font-display font-bold">
        {titles[0] || ''}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text-accent font-display font-bold">
        {titles[titleIndex]?.substring(0, subIndex)}
      </span>
      <span
        aria-hidden="true"
        className="ml-1.5 w-[2px] h-6 sm:h-7 bg-sky-400 animate-pulse rounded-full"
      />
    </span>
  );
}

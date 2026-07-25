import { useState, useEffect } from 'react';

interface TypingTextProps {
  titles: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetween?: number;
}

export function TypingText({
  titles,
  typingSpeed = 90,
  deletingSpeed = 50,
  delayBetween = 2000,
}: TypingTextProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (titles.length === 0) return;

    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      if (subIndex === 0) {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
        return;
      }

      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev - 1);
      }, deletingSpeed);
      return () => clearTimeout(timeout);
    } else {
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
    }
  }, [subIndex, isDeleting, titleIndex, titles, typingSpeed, deletingSpeed, delayBetween]);

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text-purple-blue font-extrabold">
        {titles[titleIndex]?.substring(0, subIndex)}
      </span>
      <span className="ml-1 w-[3px] h-8 bg-cyan-400 animate-pulse rounded-full" />
    </span>
  );
}

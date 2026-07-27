import { useEffect, useState } from 'react';

export function BackgroundParticles() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const update = () => setShouldRender(!mediaQuery.matches && desktopQuery.matches);
    update();

    mediaQuery.addEventListener?.('change', update);
    desktopQuery.addEventListener?.('change', update);

    return () => {
      mediaQuery.removeEventListener?.('change', update);
      desktopQuery.removeEventListener?.('change', update);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.14),transparent_60%)]" />
    </div>
  );
}

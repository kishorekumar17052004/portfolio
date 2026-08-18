import { Suspense, useEffect, useRef, useState, lazy } from 'react';

export function LazySection({ component: Component, fallback = null, rootMargin = '220px 0px', id, className }) {
  const [shouldRender, setShouldRender] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} id={id} className={className}>
      {shouldRender ? (
        <Suspense fallback={fallback}>
          <Component />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}

export function createLazySection(importer, fallback = null) {
  const LazyComponent = lazy(importer);
  return function LazyLoadedSection(props) {
    return <LazySection id={props.id} className={props.className} component={() => <LazyComponent {...props} />} fallback={fallback} />;
  };
}

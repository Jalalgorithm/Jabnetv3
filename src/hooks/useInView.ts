import { useEffect, useRef, useState, type RefObject } from 'react';

/** Returns a ref and whether the element has entered the viewport (fires once). */
export const useInView = <T extends Element>(
  options: IntersectionObserverInit = { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
): [RefObject<T | null>, boolean] => {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // options are static per call-site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
};

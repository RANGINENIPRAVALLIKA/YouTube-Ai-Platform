import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref to attach to any element plus a boolean that flips to
 * true once the element scrolls into view. Pairs with the `.reveal` /
 * `.is-visible` utility classes defined in index.css to give scroll-in
 * animations without any external animation library.
 */
export function useInView({ threshold = 0.15, rootMargin = "0px 0px -60px 0px", once = true } = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, isInView];
}

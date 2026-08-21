import { useEffect, useRef, useState } from 'react';

/**
 * Wraps children and adds the `reveal` / `is-visible` classes (defined in
 * index.css) once the element scrolls into view. Falls back to visible
 * immediately if IntersectionObserver isn't available.
 */
const supportsObserver = typeof IntersectionObserver !== 'undefined';

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(!supportsObserver);

  useEffect(() => {
    if (!supportsObserver) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay ? `reveal-delay-${delay}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${delayClass} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

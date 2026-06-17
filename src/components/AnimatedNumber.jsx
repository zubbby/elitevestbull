import { useEffect, useState } from 'react';

/**
 * Smooth count-up for balances and stats.
 */
export function AnimatedNumber({ value, format = (v) => String(v), duration = 500, className }) {
  const target = parseFloat(String(value).replace(/[^0-9.-]/g, '')) || 0;
  const [display, setDisplay] = useState(() => format(target));

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(format(target));
      return undefined;
    }

    let startVal = 0;
    const startTime = performance.now();
    let frame;

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(format(startVal + (target - startVal) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, format, duration]);

  return <span className={className}>{display}</span>;
}

export default AnimatedNumber;

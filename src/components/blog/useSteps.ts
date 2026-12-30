import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Counts from 0 to `total` once the element is on screen, one step per `interval`.
 * People who ask for less motion get the finished state straight away.
 */
export function useSteps<T extends HTMLElement>(total: number, interval: number) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || count >= total) return;
    // Done after mount, not during render, so the first render matches the server's HTML.
    const timer = reducedMotion
      ? setTimeout(() => setCount(total))
      : setTimeout(() => setCount(count + 1), interval);
    return () => clearTimeout(timer);
  }, [inView, reducedMotion, count, total, interval]);

  return {
    ref,
    step: count,
    canReplay: !reducedMotion && count >= total,
    replay: () => setCount(0),
  };
}

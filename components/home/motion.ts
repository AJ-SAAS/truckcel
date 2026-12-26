// Small motion helpers for the homepage.
import { useEffect, useRef, useState } from "react";

export type Who = "carrier" | "shipper";

export function prefersCalm() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Starts true so the finished page shows without JavaScript. If the element is
// off screen and motion is allowed, it resets, then plays once on scroll.
export function useReveal<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersCalm()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setShown(false);
          return;
        }
        seen.disconnect();
        timer = setTimeout(() => setShown(true), delay);
      },
      { threshold: 0.3 }
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  return { ref, shown, setShown };
}

export type Slot = { base: string; edge: string; show: number; pos: string; move: string };

// 33 pallet spaces seen from above, filled column by column from the back.
// `free` spaces are empty, and `added` of those get the new load.
export function palletSlots(free: number, added: number, loaded: boolean, wait: number): Slot[] {
  return Array.from({ length: 33 }, (_, i) => {
    const isFree = i < free;
    const n = i - (free - added);
    const isAdded = isFree && n >= 0;
    const delay = wait + (5 - n) * 170;
    return {
      base: isFree ? "#ffffff" : "#33466b",
      edge: isFree ? "#a9b4c6" : "#33466b",
      show: isAdded && loaded ? 1 : 0,
      pos: isAdded && !loaded ? "translateX(-260%)" : "translateX(0)",
      move: loaded
        ? `transform 620ms cubic-bezier(.2,.8,.2,1) ${delay}ms, opacity 160ms linear ${delay}ms`
        : "opacity 200ms linear",
    };
  });
}

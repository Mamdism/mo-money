import * as React from 'react';

const still = () => location.search.includes('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Glides a list of numbers to new values, so a line or a level never jumps. */
export function useGlide(target: number[], ms = 520) {
  const [now, setNow] = React.useState(target);
  const from = React.useRef(target);
  const key = target.join();
  React.useEffect(() => {
    const goal = key.split(',').map(Number);
    if (still() || from.current.length !== goal.length) {
      from.current = goal;
      return setNow(goal);
    }
    const start = from.current;
    let frame = 0;
    let t0 = 0;
    const tick = (t: number) => {
      t0 ||= t;
      const p = Math.min(1, (t - t0) / ms);
      const e = 1 - (1 - p) ** 3;
      from.current = goal.map((g, i) => start[i] + (g - start[i]) * e);
      setNow(from.current);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [key, ms]);
  return now.length === target.length ? now : target;
}

/** Drag anywhere on an element. `put` gets the place as two shares from 0 to 1. */
export function useDrag(put: (x: number, y: number) => void) {
  const at = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const share = (v: number) => Math.min(1, Math.max(0, v));
    put(share((e.clientX - r.left) / r.width), share((e.clientY - r.top) / r.height));
  };
  return {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      at(e);
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e);
    },
  };
}

/** Arrow keys for anything with role="slider". */
export const arrows = (step: (by: number) => void) => (e: React.KeyboardEvent) => {
  const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 7, PageDown: -7 }[e.key];
  if (!by) return;
  e.preventDefault();
  step(by);
};

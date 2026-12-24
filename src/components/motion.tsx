import * as React from 'react';

const still = () => location.search.includes('still') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts the number inside a text up to its value and keeps everything around it: "$482,400", "32.4%". */
export function CountUp({ value, duration = 1000 }: { value: string; duration?: number }) {
  const [text, setText] = React.useState(value);
  React.useLayoutEffect(() => {
    const m = value.match(/\d[\d,]*(?:\.\d+)?/);
    if (!m || still()) return setText(value);
    const end = Number(m[0].replace(/,/g, ''));
    const decimals = m[0].split('.')[1]?.length ?? 0;
    const show = (n: number) =>
      value.replace(
        m[0],
        n.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
          useGrouping: m[0].includes(','),
        }),
      );
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / duration);
      setText(t < 1 ? show(end * (1 - (1 - t) ** 4)) : value);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setText(show(0));
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);
  return <>{text}</>;
}

/** The check mark on filled circles and boxes; it draws itself when it appears. */
export function Tick({ size = 12, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      data-icon="check"
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden
    >
      <path d="M2.5 6.3 L5 8.8 L9.6 3.6" pathLength={1} className="mo-draw" />
    </svg>
  );
}

/** Steps through 0…count-1 on its own, `ms` apart, and starts again. Stays on `start` with reduced motion. */
export function useSteps(count: number, ms: number, start = 0) {
  const [step, setStep] = React.useState(start);
  React.useEffect(() => {
    if (still()) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => window.clearInterval(t);
  }, [count, ms]);
  return step;
}

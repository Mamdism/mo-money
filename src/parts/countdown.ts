import * as React from 'react';

const two = (n: number) => String(n).padStart(2, '0');

/** Counts down from `from` seconds and returns "02:14:36". Stays still in screenshots. */
export function useCountdown(from: number) {
  const [left, setLeft] = React.useState(from);
  React.useEffect(() => {
    if (document.documentElement.classList.contains('still')) return;
    const t = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : from)), 1000);
    return () => window.clearInterval(t);
  }, [from]);
  return `${two(Math.floor(left / 3600))}:${two(Math.floor((left % 3600) / 60))}:${two(left % 60)}`;
}

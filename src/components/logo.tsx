import { cn } from '@mo-ui-kit/react';

/** Mo Money app icon: black glass tile with the looped "m" mark. */
export function Logo({ size = 39, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn('relative inline-flex shrink-0 items-center justify-center glass-logo', className)}
      style={{ width: size, height: size, borderRadius: size * 0.35 }}
    >
      <LogoMark size={size * 0.65} className="text-white" />
    </span>
  );
}

/** The looped "m" with its small star, in currentColor. */
export function LogoMark({ size = 25, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 25.35 25.35" fill="none" className={className} aria-hidden>
      <path
        d="M 4.31 21.29 C 3.04 15.21 3.8 8.62 7.1 5.32 C 9.63 2.79 12.68 4.56 11.91 8.11 C 11.15 11.66 7.86 14.96 5.07 16.22 C 7.86 13.69 11.15 9.89 14.2 9.38 C 17.24 8.87 17.75 11.66 17.24 14.2 C 16.73 16.98 16.98 20.03 20.79 21.04"
        stroke="currentColor"
        strokeWidth={2.92}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 23.48 5.57 L 23.42 5.7 L 23.26 5.81 L 23.05 5.89 L 22.83 5.95 L 22.66 6.01 L 22.59 6.08 L 22.61 6.18 L 22.71 6.32 L 22.85 6.49 L 22.98 6.69 L 23.04 6.87 L 23.01 7.01 L 22.89 7.07 L 22.7 7.07 L 22.48 7.01 L 22.27 6.93 L 22.1 6.88 L 22 6.89 L 21.96 6.98 L 21.96 7.16 L 21.96 7.38 L 21.95 7.61 L 21.9 7.8 L 21.8 7.89 L 21.66 7.87 L 21.51 7.76 L 21.36 7.58 L 21.23 7.39 L 21.13 7.25 L 21.04 7.2 L 20.96 7.25 L 20.85 7.39 L 20.73 7.58 L 20.58 7.76 L 20.43 7.87 L 20.29 7.89 L 20.19 7.8 L 20.14 7.61 L 20.12 7.38 L 20.13 7.16 L 20.13 6.98 L 20.09 6.89 L 19.99 6.88 L 19.82 6.93 L 19.61 7.01 L 19.39 7.07 L 19.19 7.07 L 19.08 7.01 L 19.05 6.87 L 19.11 6.69 L 19.24 6.49 L 19.38 6.32 L 19.48 6.18 L 19.5 6.08 L 19.42 6.01 L 19.26 5.95 L 19.04 5.89 L 18.83 5.81 L 18.67 5.7 L 18.61 5.57 L 18.67 5.45 L 18.83 5.34 L 19.04 5.26 L 19.26 5.2 L 19.42 5.14 L 19.5 5.07 L 19.48 4.97 L 19.38 4.83 L 19.24 4.65 L 19.11 4.46 L 19.05 4.28 L 19.08 4.14 L 19.19 4.08 L 19.39 4.08 L 19.61 4.14 L 19.82 4.22 L 19.99 4.27 L 20.09 4.26 L 20.13 4.17 L 20.13 3.99 L 20.12 3.77 L 20.14 3.54 L 20.19 3.35 L 20.29 3.26 L 20.43 3.28 L 20.58 3.39 L 20.73 3.57 L 20.85 3.76 L 20.96 3.9 L 21.04 3.95 L 21.13 3.9 L 21.23 3.76 L 21.36 3.57 L 21.51 3.39 L 21.66 3.28 L 21.8 3.26 L 21.9 3.35 L 21.95 3.54 L 21.96 3.77 L 21.96 3.99 L 21.96 4.17 L 22 4.26 L 22.1 4.27 L 22.27 4.22 L 22.48 4.14 L 22.7 4.08 L 22.89 4.08 L 23.01 4.14 L 23.04 4.28 L 22.98 4.46 L 22.85 4.65 L 22.71 4.83 L 22.61 4.97 L 22.59 5.07 L 22.66 5.14 L 22.83 5.2 L 23.05 5.26 L 23.26 5.34 L 23.42 5.45 L 23.48 5.57 Z"
        fill="currentColor"
      />
    </svg>
  );
}

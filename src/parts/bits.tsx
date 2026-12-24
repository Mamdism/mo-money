import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import type { MoIcon } from '@mo-ui-kit/react/icons';
import { usd } from '../data/money';

/** Colour of a category: tint('rose') or, see-through, tint('rose', 20). */
export const tint = (name: string, share = 100) =>
  share === 100 ? `var(--kit-${name})` : `color-mix(in srgb, var(--kit-${name}) ${share}%, transparent)`;

/** Bright colour for a filled shape: hue('amber') or hue('amber', 40). */
export const hue = (name: string, share = 100) =>
  share === 100 ? `var(--hue-${name})` : `color-mix(in srgb, var(--hue-${name}) ${share}%, transparent)`;

/** Square glass tile with a line icon, the same for every category. */
export function Token({ icon: Icon, size = 36, className }: { icon: MoIcon; tint?: string; size?: number; className?: string }) {
  return (
    <span className={cn('flex shrink-0 items-center justify-center text-fg well', className)} style={{ width: size, height: size, borderRadius: size * 0.3 }}>
      <Icon size={Math.round(size * 0.48)} />
    </span>
  );
}

/** Amount of a payment. Money that comes in is green and has a plus sign. */
export const Amount = ({ n, cents, className }: { n: number; cents?: boolean; className?: string }) => (
  <span className={cn('shrink-0 text-right font-semibold tabular-nums', n > 0 ? 'text-green' : 'text-fg', className)}>
    {n > 0 ? '+' : ''}
    {usd(n, cents ?? n % 1 !== 0)}
  </span>
);

/** Icon, two lines of text and something on the right. */
export function Line({
  icon,
  tint: t,
  title,
  sub,
  right,
  size = 36,
  onClick,
  className,
}: {
  icon: MoIcon;
  tint: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  right?: React.ReactNode;
  size?: number;
  onClick?: () => void;
  className?: string;
}) {
  const body = (
    <>
      <Token icon={icon} tint={t} size={size} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-[13px] font-semibold text-fg">{title}</span>
        {sub && <span className="truncate text-[12px] text-fg-2/75">{sub}</span>}
      </span>
      {right}
    </>
  );
  const cls = cn('flex shrink-0 items-center gap-2.5 text-left text-[13px]', className);
  return onClick ? (
    <button type="button" onClick={onClick} className={cn(cls, 'mo-icon-trigger cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary')}>
      {body}
    </button>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Slider with a filled ink track. */
export function Range({
  value,
  min,
  max,
  step = 1,
  label,
  onChange,
  className,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  label: string;
  onChange: (n: number) => void;
  className?: string;
}) {
  return (
    <input
      type="range"
      aria-label={label}
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn('kit-range w-full shrink-0', className)}
      style={{ '--v': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
    />
  );
}

/** Strip of frosted glass at the foot of a photo; text goes on it, never on the photo. */
export const Caption = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div
    className={cn('absolute inset-x-2.5 bottom-2.5 flex flex-col rounded-[18px] px-3.5 py-3 glass-popover bg-white/70! dark:bg-[#1c1d25]/80!', className)}
    style={{ position: 'absolute' }}
  >
    {children}
  </div>
);

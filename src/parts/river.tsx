import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { income, kept, kinds, moneyIn, usd } from '../data/money';

export const KEPT = { key: 'kept', label: 'Still here', spent: kept, tint: 'ink' };
export const branches = [...kinds.map(({ key, label, spent, tint: t }) => ({ key, label, spent, tint: t })), KEPT];

/**
 * A month of money as a river: it comes in on one side, meets in the middle and leaves in branches.
 * The width of a branch is its amount. `down` lets it run from top to bottom, for phones.
 */
export function River({
  w,
  h,
  down,
  value,
  onPick,
  labels = true,
  className,
}: {
  w: number;
  h: number;
  down?: boolean;
  value?: string;
  onPick?: (key: string) => void;
  labels?: boolean;
  className?: string;
}) {
  const id = React.useId();
  const [over, setOver] = React.useState<string>();
  const on = over ?? value;
  // the river is worked out as if it ran sideways, then turned for `down`
  const [long, wide] = down ? [h, w] : [w, h];
  const gap = 5;
  // small branches keep enough room for their name, so the scale is found in a few rounds
  const least = down ? 24 : 38;
  let scale = (wide - gap * (branches.length - 1)) / moneyIn;
  for (let i = 0; i < 40; i++) {
    const used = branches.reduce((n, k) => n + Math.max(least, k.spent * scale), gap * (branches.length - 1));
    scale *= 1 + ((wide - used) / wide) * 0.8;
  }
  const mid = long * (down ? 0.3 : 0.32);
  const bar = down ? 40 : 14;
  const body = moneyIn * scale;
  const m0 = (wide - body) / 2;
  const p = (a: number, b: number) => (down ? `${b.toFixed(1)},${a.toFixed(1)}` : `${a.toFixed(1)},${b.toFixed(1)}`);
  const band = (x0: number, a: number, x1: number, b: number, size: number) => {
    const c = (x0 + x1) / 2;
    return `M${p(x0, a)}C${p(c, a)} ${p(c, b)} ${p(x1, b)}L${p(x1, b + size)}C${p(c, b + size)} ${p(c, a + size)} ${p(x0, a + size)}Z`;
  };
  const middle = (x0: number, a: number, x1: number, b: number) => {
    const c = (x0 + x1) / 2;
    return `M${p(x0, a)}C${p(c, a)} ${p(c, b)} ${p(x1, b)}`;
  };
  let from = 0;
  const ins = income.map(([name, n], i) => {
    const size = n * scale;
    const start = i * 36 + from + (wide - body - 36) / 2;
    const r = { name, n, size, start, at: m0 + from };
    from += size;
    return r;
  });
  let a = 0;
  let b = 0;
  const outs = branches.map((k) => {
    const size = k.spent * scale;
    const room = Math.max(least, size);
    const r = { ...k, size, at: m0 + a, end: b + (room - size) / 2 };
    a += size;
    b += room + gap;
    return r;
  });
  const end = long - (labels && !down ? 178 : 0);
  return (
    <div data-own-tip className={cn('relative shrink-0', className)} style={{ width: w, height: h }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0" onPointerLeave={() => setOver(undefined)}>
        <defs>
          <linearGradient id={`${id}in`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={down ? 0 : mid} y2={down ? mid : 0}>
            <stop offset="0" stopColor="var(--kit-ink)" stopOpacity="0.1" />
            <stop offset="1" stopColor="var(--kit-ink)" stopOpacity="0.3" />
          </linearGradient>
          {outs.map((o) => (
            <linearGradient
              key={o.key}
              id={`${id}${o.key}`}
              gradientUnits="userSpaceOnUse"
              x1={down ? 0 : mid}
              y1={down ? mid : 0}
              x2={down ? 0 : end}
              y2={down ? end : 0}
            >
              <stop offset="0" stopColor="var(--kit-ink)" stopOpacity={on === o.key ? 0.9 : 0.3} />
              <stop offset="0.5" stopColor="var(--kit-ink)" stopOpacity={on === o.key ? 0.95 : 0.2} />
              <stop offset="1" stopColor="var(--kit-ink)" stopOpacity={on === o.key ? 1 : 0.13} />
            </linearGradient>
          ))}
        </defs>
        {ins.map((i) => (
          <path key={i.name} d={band(0, i.start, mid, i.at, i.size)} fill={`url(#${id}in)`} />
        ))}
        {outs.map((o) => (
          <g
            key={o.key}
            onPointerEnter={() => setOver(o.key)}
            onClick={() => onPick?.(o.key)}
            className="cursor-pointer transition-opacity duration-300"
            opacity={!over || over === o.key || value === o.key ? 1 : 0.6}
          >
            <path d={band(mid + bar, o.at, end, o.end, Math.max(2, o.size))} fill={`url(#${id}${o.key})`} />
            <path
              d={middle(mid + bar, o.at + o.size / 2, end, o.end + o.size / 2)}
              fill="none"
              stroke={on === o.key ? "var(--mo-on-primary)" : "var(--kit-ink)"}
              strokeOpacity={on === o.key ? 0.8 : 0.35}
              strokeWidth={Math.min(2.5, Math.max(1, o.size / 12))}
              strokeLinecap="round"
              strokeDasharray="2 22"
              className="a-dash"
            />
          </g>
        ))}
      </svg>
      <span
        className="absolute flex items-center justify-center rounded-[14px] text-[13px] font-semibold glass-primary"
        style={{ position: 'absolute', ...(down ? { left: m0, top: mid, width: body, height: bar } : { left: mid, top: m0, width: bar, height: body }) }}
      >
        {down && `${usd(moneyIn)} came in`}
      </span>
      {labels &&
        ins.map((i) => (
          <span
            key={i.name}
            className="absolute flex flex-col"
            style={down ? { left: i.start, width: i.size, top: 10, alignItems: 'center' } : { left: 14, top: i.start + i.size / 2 - 18 }}
          >
            <span className="text-[12px] whitespace-nowrap text-fg-2">{i.name}</span>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-fg">{usd(i.n)}</span>
          </span>
        ))}
      {labels && !down && (
        <span className="absolute text-[12px] whitespace-nowrap text-fg-2" style={{ left: mid + bar + 12, top: m0 + body / 2 - 22 }}>
          Came in
          <b className="block text-[22px] leading-tight font-semibold tracking-[-0.03em] text-fg">{usd(moneyIn)}</b>
        </span>
      )}
      {labels &&
        !down &&
        outs.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={value === o.key}
            onPointerEnter={() => setOver(o.key)}
            onPointerLeave={() => setOver(undefined)}
            onClick={() => onPick?.(o.key)}
            className={cn(
              'absolute flex h-9 w-[166px] cursor-pointer items-center justify-between rounded-full px-3 text-[13px] outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-primary',
              value === o.key && 'glass-choice',
              over && over !== o.key && 'opacity-55',
            )}
            style={{ position: 'absolute', left: end + 10, top: Math.min(h - 36, Math.max(0, o.end + o.size / 2 - 18)) }}
          >
            <span className="text-fg-2">{o.label}</span>
            <b className="font-semibold text-fg">{usd(o.spent)}</b>
          </button>
        ))}
    </div>
  );
}

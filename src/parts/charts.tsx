import * as React from 'react';
import { cn } from '@mo-ui-kit/react';

const v = (i: number, more: React.CSSProperties = {}) => ({ '--i': i, ...more }) as React.CSSProperties;

/** Repeatable noise, so each sparkline has its own shape. */
export function noise(seed: number, n: number, from = 0.25, to = 1) {
  let s = seed * 9301 + 49297;
  return Array.from({ length: n }, (_, i) => {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    return Math.min(1, Math.max(0.12, from + (to - from) * (i / (n - 1)) * (0.2 + ((seed * 7) % 10) * 0.045) + (r - 0.3) * 0.72));
  });
}

/** Barcode spikes with a dot on the last one. */
export function Spikes({
  data,
  h = 44,
  w = 3,
  dot = true,
  className,
}: {
  data: number[];
  h?: number;
  w?: number;
  dot?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('flex items-end justify-between', className)} style={{ height: h }}>
      {data.map((d, i) => {
        const last = i === data.length - 1;
        return (
          <span
            key={i}
            className={cn('mo-grow-y relative shrink-0 rounded-full', last ? 'bg-ink' : 'bg-ink/35')}
            style={v(i / 2, { height: Math.round(d * (h - 8)), width: last ? w - 0.5 : w - 1 })}
          >
            {last && dot && <span className="absolute -top-[3px] left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-ink" />}
          </span>
        );
      })}
    </div>
  );
}

/** Rounded mini bars, light to dark. */
export function MiniBars({ data, h = 44, gap = 4, className }: { data: number[]; h?: number; gap?: number; className?: string }) {
  return (
    <div className={cn('flex items-end', className)} style={{ height: h, gap }}>
      {data.map((d, i) => (
        <span
          key={i}
          className="mo-grow-y min-w-0 flex-1 rounded-[4px] bg-ink"
          style={v(i, { height: Math.round(d * h), opacity: 0.16 + (0.84 * (i + 1)) / data.length })}
        />
      ))}
    </div>
  );
}

/** Dot matrix; `on` is the share of dark dots per column (0 to 1). */
export function DotMatrix({
  data,
  rows = 4,
  size = 5,
  gap = 4,
  className,
}: {
  data: number[];
  rows?: number;
  size?: number;
  gap?: number;
  className?: string;
}) {
  return (
    <div className={cn('flex shrink-0', className)} style={{ gap }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-col" style={{ gap }}>
          {Array.from({ length: rows }, (_, r) => {
            const lit = rows - r <= Math.round(d * rows);
            return (
              <span
                key={r}
                className={cn('mo-pop shrink-0 rounded-full', lit ? 'bg-ink' : 'bg-ink/12')}
                style={v(i / 2, { width: size, height: size, opacity: lit ? 0.35 + 0.65 * (i / data.length) : 1 })}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Lollipop series: a thin stem and a dot per value. */
export function Lolli({
  data,
  h = 90,
  labels,
  pin,
  className,
}: {
  data: number[];
  h?: number;
  labels?: string[];
  pin?: string;
  className?: string;
}) {
  const [at, setAt] = React.useState(data.length - 1);
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-end justify-between" style={{ height: h }} onPointerLeave={() => setAt(data.length - 1)}>
        {data.map((d, i) => {
          const on = i === at;
          return (
            <span key={i} onPointerEnter={() => setAt(i)} className="relative flex h-full flex-1 items-end justify-center">
              <span
                className={cn('mo-grow-y relative rounded-full', on ? 'bg-ink' : 'bg-ink/30')}
                style={v(i / 2, { height: Math.round(d * (h - 10)), width: on ? 2 : 1 })}
              >
                <span
                  className={cn(
                    'absolute left-1/2 -translate-x-1/2 rounded-full bg-ink',
                    on ? '-top-[5px] size-[9px]' : '-top-[2px] size-1',
                  )}
                />
              </span>
              {on && pin && i === data.length - 1 && (
                <span
                  className="absolute right-3 rounded-full px-2 py-1 text-[11px] font-semibold whitespace-nowrap inkpad"
                  style={{ bottom: Math.round(d * (h - 10)) - 10 }}
                >
                  {pin}
                </span>
              )}
            </span>
          );
        })}
      </div>
      {labels && (
        <div className="flex justify-between text-[11px] text-fg-2/65">
          {labels.map((l, i) => (
            <span key={l + i} className={i === labels.length - 1 ? 'font-semibold text-fg' : ''}>
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Column chart with an axis, hover tooltip and a dark current column. */
export function Bars({
  data,
  labels,
  max,
  unit = (n) => `$${n}K`,
  h = 200,
  now = data.length - 1,
  ticks = 4,
  compare,
  className,
}: {
  data: number[];
  labels: string[];
  max: number;
  unit?: (n: number) => string;
  h?: number;
  now?: number;
  ticks?: number;
  compare?: number[];
  className?: string;
}) {
  const [at, setAt] = React.useState(now);
  return (
    <div className={cn('flex gap-3', className)}>
      <div className="flex w-9 shrink-0 flex-col justify-between text-[11px] text-fg-2/60" style={{ height: h }}>
        {Array.from({ length: ticks }, (_, i) => (
          <span key={i} className="leading-none">
            {unit(Math.round((max * (ticks - 1 - i)) / (ticks - 1)))}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="relative" style={{ height: h }} onPointerLeave={() => setAt(now)}>
          <div className="absolute inset-0 flex flex-col justify-between py-[5px]">
            {Array.from({ length: ticks }, (_, i) => (
              <span key={i} className="h-px w-full hair" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-end pb-[5px]">
            {data.map((d, i) => {
              const on = i === at;
              const t = (d / max) * (h - 10);
              // in a tight chart the tooltip is wider than a column, so it also clears the ones beside it
              const clear = data.length > 5 ? (Math.max(d, data[i - 1] ?? 0, data[i + 1] ?? 0) / max) * (h - 10) : t;
              return (
                <div
                  key={i}
                  onPointerEnter={() => setAt(i)}
                  className="relative flex h-full flex-1 items-end justify-center gap-[3px]"
                >
                  {compare && (
                    <span
                      className="mo-grow-y w-[22%] rounded-t-[5px] bg-ink/12"
                      style={v(i, { height: Math.round((compare[i] / max) * (h - 10)) })}
                    />
                  )}
                  <span
                    className="mo-grow-y rounded-t-[7px] bg-ink transition-opacity"
                    style={v(i, {
                      height: Math.round(t),
                      width: compare ? '34%' : '52%',
                      opacity: on ? 1 : 0.16 + (0.44 * i) / data.length,
                    })}
                  />
                  {on && (
                    <span
                      className="pointer-events-none absolute z-10 rounded-xl px-2.5 py-1.5 text-[12px] font-semibold whitespace-nowrap inkpad"
                      style={{ position: 'absolute', bottom: clear + 6 }}
                    >
                      {unit(d)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex">
          {labels.map((l, i) => (
            <span
              key={l + i}
              className={cn('flex-1 text-center text-[11px]', i === at ? 'font-semibold text-fg' : 'text-fg-2/65')}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const smooth = (pts: [number, number][]) =>
  pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const c = (x - px) / 2;
    return `${d} C${(px + c).toFixed(1)},${py} ${(x - c).toFixed(1)},${y} ${x},${y}`;
  }, '');

/** Area line with a dashed comparison line, a marker and a tooltip that follow the pointer. */
export function Area({
  data,
  compare,
  labels,
  w = 560,
  h = 180,
  unit = (n) => `$${n}K`,
  at: first,
  className,
}: {
  data: number[];
  compare?: number[];
  labels?: string[];
  w?: number;
  h?: number;
  unit?: (n: number) => string;
  at?: number;
  className?: string;
}) {
  // A short chart keeps more air on top, so the tooltip always fits above the line.
  const top = Math.max(...data, ...(compare ?? [])) * (h < 160 ? 1.42 : 1.18);
  const at0 = first ?? data.length - 1;
  const [at, setAt] = React.useState(at0);
  const xy = (a: number[]) =>
    a.map((d, i) => [+((i / (a.length - 1)) * w).toFixed(1), +(h - (d / top) * h).toFixed(1)] as [number, number]);
  const pts = xy(data);
  const id = React.useId();
  const [x, y] = pts[at];
  // The tooltip sits above the highest part of the line it stands over, never on it.
  const left = x > w * 0.7;
  const [from, to] = left ? [x - 84, x] : [x, x + 84];
  const step = w / (data.length - 1);
  const over = Math.min(y, ...pts.filter(([px]) => px > from - step / 2 && px < to + step / 2).map(([, py]) => py));
  return (
    <div className={cn('flex flex-col gap-2', className)} style={{ width: w }}>
      <div
        className="relative"
        style={{ height: h, width: w }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setAt(Math.max(0, Math.min(data.length - 1, Math.round(((e.clientX - r.left) / r.width) * (data.length - 1)))));
        }}
        onPointerLeave={() => setAt(at0)}
      >
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          className="a-reveal absolute inset-0 overflow-visible text-ink"
          aria-hidden
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75, 1].map((g) => (
            <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="currentColor" strokeOpacity="0.08" />
          ))}
          <path d={`${smooth(pts)} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />
          {compare && (
            <path
              d={smooth(xy(compare))}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
          )}
          <path d={smooth(pts)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="absolute w-px bg-ink/25" style={{ left: x, top: y, height: h - y }} />
        <span
          className="absolute size-[11px] rounded-full border-[2.5px] border-white bg-ink dark:border-[#24252e]"
          style={{ left: x - 5.5, top: y - 5.5 }}
        />
        <span
          className="absolute rounded-xl px-2.5 py-1.5 text-[12px] font-semibold whitespace-nowrap inkpad"
          style={{ position: 'absolute', top: Math.max(-8, over - 40), ...(left ? { right: w - x + 8 } : { left: x + 10 }) }}
        >
          {unit(data[at])}
        </span>
      </div>
      {labels && (
        <div className="flex justify-between text-[11px] text-fg-2/65">
          {labels.map((l, i) => (
            <span key={l + i}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Tick-mark gauge with the value in the middle. */
export function Gauge({
  value,
  size = 170,
  label,
  sub,
  children,
}: {
  value: number;
  size?: number;
  label?: string;
  sub?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const n = 48;
  const r = size / 2;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size * 0.62 }}>
      <svg
        width={size}
        height={size * 0.62}
        viewBox={`0 0 ${size} ${size * 0.62}`}
        className="absolute inset-0 text-ink"
        aria-hidden
      >
        {Array.from({ length: n + 1 }, (_, i) => {
          const a = Math.PI * (1.08 * (i / n) - 1.04);
          const on = i / n <= value / 100;
          const long = Math.abs(i / n - value / 100) < 0.011;
          const [c, s] = [Math.cos(a), Math.sin(a)];
          return (
            <line
              key={i}
              className="mo-pop"
              style={v(i / 3)}
              x1={r + c * (r - 2)}
              y1={r + s * (r - 2)}
              x2={r + c * (r - (long ? 22 : 14))}
              y2={r + s * (r - (long ? 22 : 14))}
              stroke="currentColor"
              strokeOpacity={on ? 0.3 + 0.7 * (i / n / (value / 100)) : 0.13}
              strokeWidth={long ? 3 : 2}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-0.5 text-center">
        {label && <span className="text-[11px] text-fg-2/70">{label}</span>}
        <span className="text-[28px] leading-none font-semibold tracking-[-0.03em] text-fg">{children ?? value}</span>
        {sub && <span className="text-[11px] text-fg-2/75">{sub}</span>}
      </div>
    </div>
  );
}

export function Ring({
  value,
  size = 64,
  stroke = 6,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 text-ink" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-[stroke-dasharray] duration-700 ease-mo"
        />
      </svg>
      <span className="text-[13px] font-semibold text-fg">{children ?? `${value}%`}</span>
    </div>
  );
}

/** Progress bar. `value` is a percentage and always matches the drawn width. */
export const Meter = ({
  value,
  h = 6,
  i = 0,
  className,
  tone = 'bg-ink',
}: {
  value: number;
  h?: number;
  i?: number;
  className?: string;
  tone?: string;
}) => (
  <div className={cn('w-full min-w-0 overflow-hidden rounded-full track', className)} style={{ height: h, minHeight: h }}>
    <div
      className={cn('mo-grow-x h-full rounded-full transition-[width] duration-700 ease-mo', tone)}
      style={v(i, { width: `${value}%` })}
    />
  </div>
);

/** Parts of a whole on one line, dark to light. */
export function Split({ parts, h = 10, className }: { parts: number[]; h?: number; className?: string }) {
  const sum = parts.reduce((a, b) => a + b, 0);
  return (
    <div className={cn('flex w-full shrink-0 gap-[3px]', className)}>
      {parts.map((p, i) => (
        <span
          key={i}
          className="mo-grow-x rounded-full bg-ink"
          style={v(i, { height: h, flexGrow: p / sum, flexBasis: 0, opacity: Math.max(0.12, 1 - i * (0.84 / parts.length)) })}
        />
      ))}
    </div>
  );
}

/** Heat grid, for example orders by hour and day. */
export function Heat({
  rows,
  cols,
  data,
  size = 18,
  gap = 4,
}: {
  rows: string[];
  cols: string[];
  data: number[][];
  size?: number;
  gap?: number;
}) {
  const [tip, setTip] = React.useState<[number, number] | null>(null);
  return (
    <div className="flex flex-col" style={{ gap }}>
      {rows.map((r, y) => (
        <div key={r} className="flex items-center" style={{ gap }}>
          <span className="w-8 shrink-0 text-[11px] text-fg-2/65">{r}</span>
          {data[y].map((d, x) => (
            <span
              key={x}
              onPointerEnter={() => setTip([y, x])}
              onPointerLeave={() => setTip(null)}
              className="mo-pop relative flex-1 rounded-[5px] bg-ink"
              style={v(x / 2 + y / 2, { height: size, opacity: tip && tip[0] === y && tip[1] === x ? 1 : 0.06 + d * 0.86 })}
            />
          ))}
        </div>
      ))}
      <div className="flex items-center" style={{ gap }}>
        <span className="w-8 shrink-0" />
        <div className="flex flex-1 justify-between text-[11px] text-fg-2/65">
          {cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { AltArrowLeftIcon, AltArrowRightIcon } from '@mo-ui-kit/react/icons';
import { AHEAD, accounts, behind, dateOf, dayText, lookAhead, usd, type WhatIf } from '../data/money';
import { Token } from './bits';
import { arrows, useDrag, useGlide } from './hooks';

const PAST = behind.length;

/**
 * The balance of the next 90 days as one line. Drag the glass handle to any day:
 * what is behind it stays bright, what is still to come fades.
 */
export function AheadChart({
  forecast,
  day,
  onDay,
  w,
  h,
  tokens = 26,
  floor = 90,
  className,
}: {
  forecast: ReturnType<typeof lookAhead>;
  day: number;
  onDay: (day: number) => void;
  w: number;
  h: number;
  /** Size of the round marks on the line; 0 hides them. */
  tokens?: number;
  /** Smallest amount that gets a mark. */
  floor?: number;
  className?: string;
}) {
  const id = React.useId();
  const line = useGlide([...behind, ...forecast.line]);
  const foot = 26;
  const head = 54;
  const top = 9200;
  const x = (d: number) => ((d + PAST) / (AHEAD + PAST)) * w;
  const y = (v: number) => head + (1 - v / top) * (h - head - foot);
  const pts = line.map((v, i) => [x(i - PAST), y(v)] as const);
  const path = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('');
  const area = `${path}L${w},${h - foot}L0,${h - foot}Z`;
  const now = line[day + PAST];
  const cx = x(day);
  const put = (d: number) => onDay(Math.min(AHEAD, Math.max(0, d)));
  const drag = useDrag((sx) => put(Math.round(sx * (AHEAD + PAST)) - PAST));
  const months = Array.from({ length: AHEAD + PAST }, (_, i) => i - PAST + 1).filter((d) => dateOf(d).getUTCDate() === 1);
  // one mark per day: the largest thing that happens on it
  const marks = [...new Set(forecast.moments.map((m) => m.day))]
    .map((d) => forecast.moments.filter((m) => m.day === d).sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))[0])
    .filter((m) => Math.abs(m.amount) >= floor);
  const low = forecast.low;
  const lx = x(low);
  const ly = pts[low + PAST][1];
  return (
    <div
      data-own-tip
      className={cn('relative shrink-0 cursor-ew-resize touch-none select-none', className)}
      style={{ width: w, height: h }}
      {...drag}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={`${id}f`} x1="0" x2="1">
            <stop offset="0" stopColor="var(--hue-blue)" />
            <stop offset="0.4" stopColor="var(--hue-violet)" />
            <stop offset="0.75" stopColor="var(--hue-red)" />
            <stop offset="1" stopColor="var(--hue-amber)" />
          </linearGradient>
          <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.04" />
          </linearGradient>
          <mask id={`${id}m`}>
            <rect width={w} height={h} fill={`url(#${id}v)`} />
          </mask>
          <clipPath id={`${id}a`}>
            <rect width={Math.max(0, cx)} height={h} />
          </clipPath>
          <clipPath id={`${id}b`}>
            <rect x={cx} width={Math.max(0, w - cx)} height={h} />
          </clipPath>
        </defs>
        {[0, 2000, 4000, 6000, 8000].map((v) => (
          <line key={v} x1="0" x2={w} y1={y(v)} y2={y(v)} stroke="var(--kit-ink)" strokeOpacity={v ? 0.07 : 0.16} />
        ))}
        <g mask={`url(#${id}m)`}>
          <path d={area} fill={`url(#${id}f)`} clipPath={`url(#${id}a)`} />
          <path d={area} fill={`url(#${id}f)`} clipPath={`url(#${id}b)`} opacity="0.45" />
        </g>
        <path d={path} fill="none" stroke="var(--kit-ink)" strokeWidth="2.2" strokeLinejoin="round" clipPath={`url(#${id}a)`} />
        <path
          d={path}
          fill="none"
          stroke="var(--kit-ink)"
          strokeOpacity="0.42"
          strokeWidth="1.8"
          strokeDasharray="1 5"
          strokeLinecap="round"
          clipPath={`url(#${id}b)`}
        />
        <line x1={x(0)} x2={x(0)} y1={head} y2={h - foot} stroke="var(--kit-ink)" strokeOpacity="0.3" strokeDasharray="3 4" />
      </svg>
      {months.map((d) => (
        <span key={d} className="absolute text-[11px] text-fg-2/70" style={{ left: Math.min(x(d), w - 24), bottom: 2 }}>
          {dateOf(d).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })}
        </span>
      ))}
      <span className="absolute -translate-x-1/2 text-[11px] font-semibold text-fg" style={{ left: x(0), bottom: 2 }}>
        Today
      </span>
      {(w > 400 ? [4000, 8000] : [8000]).map((v) => (
        <span key={v} className="absolute right-0 text-[11px] text-fg-2/60" style={{ top: y(v) - 16 }}>
          {usd(v)}
        </span>
      ))}
      {tokens > 0 &&
        marks.map((m) => {
          const past = m.day <= day;
          return (
            <span
              key={`${m.name}${m.day}`}
              className="absolute rounded-full bg-white transition-opacity duration-300 dark:bg-[#24252e]"
              style={{
                left: x(m.day) - tokens / 2,
                top: pts[m.day + PAST][1] - (m.amount > 0 ? tokens + 7 : -7),
                opacity: past ? 1 : 0.85,
              }}
            >
              <Token icon={m.icon} tint={m.tint} size={tokens} />
            </span>
          );
        })}
      {Math.abs(low - day) > 5 && (
        <span
          className="pointer-events-none absolute flex flex-col items-center"
          style={{ left: Math.min(Math.max(lx, 60), w - 60), top: ly, transform: 'translate(-50%, 0)' }}
        >
          <span className="-mt-[5px] size-[10px] rounded-full border-2 border-white bg-danger dark:border-[#24252e]" />
        </span>
      )}
      <span
        role="slider"
        tabIndex={0}
        aria-label="Day"
        aria-valuemin={0}
        aria-valuemax={AHEAD}
        aria-valuenow={day}
        aria-valuetext={`${dayText(day)}, ${usd(now)}`}
        onKeyDown={arrows((by) => put(day + by))}
        className="absolute top-0 bottom-[18px] -ml-[22px] flex w-11 cursor-ew-resize justify-center outline-none focus-visible:[&>b]:ring-2 focus-visible:[&>b]:ring-primary"
        style={{ left: cx }}
      >
        <i className="absolute top-9 bottom-2 w-[2px] rounded-full bg-ink" />
        <i
          className="absolute size-[15px] rounded-full border-[3px] border-white bg-ink shadow-[0_3px_10px_rgb(20_20_42/0.3)] dark:border-[#24252e]"
          style={{ top: y(now) - 7.5 }}
        />
        <b
          className="absolute top-0 flex h-9 items-center gap-0.5 rounded-full px-2 text-[12px] font-semibold whitespace-nowrap glass-primary"
          style={{ position: 'absolute', transform: `translateX(${Math.max(0, 62 - cx) - Math.max(0, 62 - (w - cx))}px)` }}
        >
          <AltArrowLeftIcon size={11} className="opacity-60" />
          <span className="min-w-[62px] text-center">{day ? dayText(day, w > 500) : 'Today'}</span>
          <AltArrowRightIcon size={11} className="opacity-60" />
        </b>
      </span>
    </div>
  );
}

/** The day, what is in the account by then and how that compares with today. */
export function useAhead(start = 0) {
  const [day, setDay] = React.useState(start);
  const [what, setWhat] = React.useState<WhatIf>({});
  const forecast = React.useMemo(() => lookAhead(what), [what]);
  const value = forecast.line[day];
  return { day, setDay, what, setWhat, forecast, value, diff: value - accounts.everyday };
}

/** The same 90 days as a small line without controls. */
export function Spark({ w = 264, h = 58 }: { w?: number; h?: number }) {
  const { line, low } = lookAhead();
  const x = (i: number) => (i / AHEAD) * w;
  const y = (v: number) => h - 4 - (v / 8000) * (h - 8);
  const path = line.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0 overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="spark" x1="0" x2="1">
          <stop offset="0" stopColor="var(--hue-violet)" stopOpacity="0.5" />
          <stop offset="1" stopColor="var(--hue-red)" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path d={`${path}L${w},${h}L0,${h}Z`} fill="url(#spark)" />
      <path d={path} fill="none" stroke="var(--kit-ink)" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx={x(low)} cy={y(line[low])} r="4.5" fill="var(--kit-danger)" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

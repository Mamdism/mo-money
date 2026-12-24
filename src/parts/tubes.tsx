import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { spending, usd, type Kind } from '../data/money';
import { Token, hue } from './bits';
import { arrows, useDrag, useGlide } from './hooks';

/** A budget as a glass tube. The liquid is what was spent; drag the lid to change the budget. */
export function Tube({
  kind: k,
  budget,
  onBudget,
  w = 120,
  h = 380,
  small,
}: {
  kind: Kind;
  budget: number;
  onBudget: (n: number) => void;
  w?: number;
  h?: number;
  small?: boolean;
}) {
  // every tube has its own scale: its first budget sits at about two thirds
  const top = Math.max(k.budget!, k.spent) * 1.4;
  const step = top > 1000 ? 20 : 5;
  const [lid, fill] = useGlide([budget / top, k.spent / top], 260);
  const put = (n: number) => onBudget(Math.min(Math.round(top / step) * step, Math.max(step, Math.round(n / step) * step)));
  const drag = useDrag((_, y) => put((1 - y) * top));
  const over = k.spent > budget;
  const r = w / 2;
  const level = (1 - fill) * h;
  return (
    <div className="flex shrink-0 flex-col items-center gap-3" style={{ width: w }}>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${k.label} budget`}
        aria-valuemin={step}
        aria-valuemax={Math.round(top)}
        aria-valuenow={budget}
        aria-valuetext={usd(budget)}
        aria-orientation="vertical"
        onKeyDown={arrows((by) => put(budget + by * step))}
        className="relative w-full cursor-ns-resize touch-none overflow-hidden outline-none glass-field focus-visible:ring-2 focus-visible:ring-primary"
        style={{ height: h, borderRadius: r }}
        {...drag}
      >
        <svg width={w} height={h} className="absolute inset-0" aria-hidden>
          <defs>
            <linearGradient id={`t-${k.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={hue(over ? 'danger' : k.tint)} stopOpacity="0.95" />
              <stop offset="1" stopColor={hue(k.tint)} stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            d={`M0,${level + 5} C${w * 0.25},${level - 6} ${w * 0.4},${level - 4} ${w * 0.55},${level + 3} S${w * 0.85},${level + 9} ${w},${level} V${h} H0 Z`}
            fill={`url(#t-${k.key})`}
          />
          <path
            d={`M0,${level + 5} C${w * 0.25},${level - 6} ${w * 0.4},${level - 4} ${w * 0.55},${level + 3} S${w * 0.85},${level + 9} ${w},${level}`}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
        </svg>
        <span
          className={cn(
            'absolute flex h-8 -translate-y-1/2 items-center justify-center rounded-full font-semibold tabular-nums glass-primary',
            small ? 'inset-x-1 text-[11px] tracking-[-0.03em]' : 'inset-x-1.5 text-[12px]',
          )}
          style={{ position: 'absolute', top: Math.min(h - 24, Math.max(24, (1 - lid) * h)) }}
        >
          {usd(budget)}
        </span>
        <span className="absolute inset-x-0 bottom-3 flex flex-col items-center gap-1.5">
          <Token icon={k.icon} tint={k.tint} size={small ? 30 : 38} className="bg-white/80! dark:bg-black/40!" />
        </span>
      </div>
      <span className="flex flex-col items-center gap-0.5 text-center">
        <span className={cn('font-medium whitespace-nowrap text-fg', small ? 'text-[12px]' : 'text-[13px]')}>
          {small ? (k.short ?? k.label) : k.label}
        </span>
        <span className={cn('text-[12px] whitespace-nowrap', over ? 'font-semibold text-danger' : 'text-fg-2/75')}>
          {over ? `${usd(k.spent - budget)} over` : `${usd(budget - k.spent)} left`}
        </span>
      </span>
    </div>
  );
}

/** Budgets that are being changed, and the sums that go with them. */
export function useBudgets() {
  const [budgets, setBudgets] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(spending.map((k) => [k.key, k.budget!])),
  );
  const all = Object.values(budgets).reduce((a, b) => a + b, 0);
  const over = spending.filter((k) => k.spent > budgets[k.key]);
  return { budgets, setBudgets, all, over, put: (key: string, n: number) => setBudgets((b) => ({ ...b, [key]: n })) };
}

import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { bills, usd, type Bill } from '../data/money';
import { Token } from './bits';
import { focusRing } from './ui';

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** A month with every bill on its day. Choose a day to see what it takes. January 2027 starts on a Friday. */
export function BillCalendar({
  day,
  onDay,
  off = [],
  cell = 76,
  className,
}: {
  day: number;
  onDay: (d: number) => void;
  /** Keys of bills that were stopped. */
  off?: string[];
  cell?: number;
  className?: string;
}) {
  const small = cell < 60;
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="grid grid-cols-7 gap-1.5 text-center text-[12px] text-fg-2/70">
        {WEEK.map((w) => (
          <span key={w}>{small ? w[0] : w}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 35 }, (_, i) => {
          const d = i - 3;
          if (d < 1 || d > 31) return <span key={i} className="rounded-[16px] opacity-40 well" style={{ height: cell }} />;
          const here = bills.filter((b) => b.on === d);
          const on = d === day;
          const sum = here.reduce((a, b) => a + (off.includes(b.key) ? 0 : b.amount), 0);
          return (
            <button
              key={i}
              type="button"
              aria-pressed={on}
              aria-label={`January ${d}${here.length ? `, ${here.map((b) => b.name).join(', ')}` : ''}`}
              onClick={() => onDay(d)}
              className={cn(
                'relative flex cursor-pointer flex-col justify-between rounded-[16px] text-left transition-transform active:scale-95',
                small ? 'items-center p-1' : 'p-2',
                on ? 'glass-primary' : 'glass-compact text-fg',
                focusRing,
              )}
              style={{ height: cell }}
            >
              <span className={cn('leading-none font-medium', small ? 'text-[11px]' : 'text-[12px]', !on && !here.length && 'text-fg-2/70')}>
                {d}
              </span>
              <span className="flex w-full items-end justify-between">
                <span className={cn('flex', small && 'mx-auto')}>
                  {here.slice(0, small ? 1 : 3).map((b: Bill, x) => (
                    <span key={b.key} className={cn('rounded-full bg-white dark:bg-[#24252e]', x > 0 && '-ml-2.5', off.includes(b.key) && 'opacity-35')}>
                      <Token icon={b.icon} tint={b.tint} size={small ? 20 : 28} />
                    </span>
                  ))}
                </span>
                {!small && sum !== 0 && (
                  <span className={cn('text-[12px] font-semibold tabular-nums', !on && sum > 0 && 'text-green')}>
                    {sum > 0 ? '+' : ''}
                    {usd(sum)}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

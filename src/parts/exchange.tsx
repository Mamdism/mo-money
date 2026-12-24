import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { RoundTransferVerticalIcon } from '@mo-ui-kit/react/icons';
import { rates, usd } from '../data/money';
import { noise } from './charts';
import { Pick, focusRing } from './ui';

const clean = (v: string) => Number(v.replace(/[^\d.]/g, '')) || 0;
const show = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: n >= 1000 ? 0 : 2 });

/** Two currencies. Type on either side, turn them round, and move over the rate to see an earlier week. */
export function Exchange({ w = 340, to = 'JPY', start = 250 }: { w?: number; to?: string; start?: number }) {
  const [code, setCode] = React.useState(to);
  const [usdAmount, setUsd] = React.useState(start);
  const [typed, setTyped] = React.useState<[string, string] | null>(null);
  const [flip, setFlip] = React.useState(false);
  const [week, setWeek] = React.useState(11);
  const c = rates[code];
  const line = noise(code.charCodeAt(0) + code.charCodeAt(1), 12, 0.35, 1);
  const rateAt = (i: number) => c.rate * (1 + (line[i] - line[11]) * 0.05);
  const box = (cur: 'USD' | 'other') => {
    const value = cur === 'USD' ? usdAmount : usdAmount * c.rate;
    return (
      <label
        key={cur}
        className="flex h-[70px] items-center gap-3 rounded-[22px] pr-3 pl-4 glass-field focus-within:ring-2 focus-within:ring-primary/60"
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[12px] text-fg-2/75">{(cur === 'USD') !== flip ? 'You send' : 'They get'}</span>
          <input
            inputMode="decimal"
            aria-label={cur === 'USD' ? 'Dollars' : c.name}
            value={typed?.[0] === cur ? typed[1] : show(value)}
            onChange={(e) => {
              setTyped([cur, e.target.value]);
              setUsd(cur === 'USD' ? clean(e.target.value) : clean(e.target.value) / c.rate);
            }}
            onBlur={() => setTyped(null)}
            className="w-full bg-transparent text-[24px] font-semibold tracking-[-0.03em] text-fg outline-none"
          />
        </span>
        {cur === 'USD' ? (
          <span className="flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium well">USD</span>
        ) : (
          <Pick options={Object.keys(rates)} value={code} onChange={setCode} />
        )}
      </label>
    );
  };
  return (
    <div className="flex flex-col gap-3" style={{ width: w }}>
      <div className={cn('relative flex flex-col gap-2', flip && 'flex-col-reverse')}>
        {box('USD')}
        {box('other')}
        <button
          type="button"
          aria-label="Turn round"
          onClick={() => setFlip(!flip)}
          className={cn(
            'absolute top-1/2 left-[46%] flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform duration-500 ease-mo glass-primary active:scale-90',
            flip && 'rotate-180',
            focusRing,
          )}
          style={{ position: 'absolute' }}
        >
          <RoundTransferVerticalIcon size={17} />
        </button>
      </div>
      <div className="flex items-center justify-between text-[12px]">
        <span className="text-fg-2/80">
          {week === 11 ? 'Today' : `${11 - week} ${week === 10 ? 'week' : 'weeks'} ago`}, 1 USD
        </span>
        <span className="font-semibold text-fg">
          {c.sign}
          {rateAt(week).toFixed(2)}
        </span>
      </div>
      <div data-own-tip className="flex h-12 items-end gap-1.5" onPointerLeave={() => setWeek(11)}>
        {line.map((v, i) => (
          <span key={i} onPointerEnter={() => setWeek(i)} className="flex h-full flex-1 items-end">
            <span
              className={cn('mo-grow-y w-full rounded-[5px] transition-colors', i === week ? 'bg-ink' : 'bg-ink/18')}
              style={{ height: `${v * 100}%` }}
            />
          </span>
        ))}
      </div>
      <span className="text-[12px] text-fg-2/75">
        Fee {usd(Math.max(0.6, usdAmount * 0.004), true)}, arrives in about 20 minutes
      </span>
    </div>
  );
}

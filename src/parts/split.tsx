import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { TIP, dishes, firstName, table, usd } from '../data/money';
import { Avatar, Seg, focusRing } from './ui';

/** Who had what, and what each of them owes with their part of the tip. */
export function useSplit() {
  const [who, setWho] = React.useState(() => dishes.map((d) => d.who));
  const [me, setMe] = React.useState(table[0]);
  const [even, setEven] = React.useState(false);
  const bill = dishes.reduce((a, d) => a + d.price, 0);
  const eaten = (n: string) => dishes.reduce((a, d, i) => a + (who[i].includes(n) ? d.price / who[i].length : 0), 0);
  const free = dishes.filter((_, i) => !who[i].length).reduce((a, d) => a + d.price, 0);
  const owes = (n: string) => (even ? (bill + TIP) / table.length : eaten(n) * (1 + TIP / bill));
  const toggle = (i: number, n = me) =>
    setWho((all) => all.map((w, x) => (x !== i ? w : w.includes(n) ? w.filter((p) => p !== n) : [...w, n])));
  const all = bill + TIP;
  return { who, me, setMe, even, setEven, toggle, owes, free: even ? 0 : free, bill, all };
}
export type SplitState = ReturnType<typeof useSplit>;

/** The receipt. Choose a person, then tap everything they had. */
export function Receipt({ s, w = 380, className }: { s: SplitState; w?: number; className?: string }) {
  const teeth = Math.round(w / 14);
  return (
    <div className={cn('relative shrink-0', className)} style={{ width: w, filter: 'drop-shadow(0 18px 28px rgb(50 50 100 / 0.16))' }}>
      <div
        className="flex flex-col bg-white px-5 pt-6 pb-8 text-[#17171c] dark:bg-[#e9e9f0]"
        style={{
          borderRadius: '22px 22px 0 0',
          maskImage: `linear-gradient(#000 0 0), conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg)`,
          maskSize: `100% calc(100% - ${w / teeth / 2}px), ${w / teeth}px ${w / teeth / 2}px`,
          maskPosition: 'top, bottom left',
          maskRepeat: 'no-repeat, repeat-x',
        }}
      >
        <span className="flex items-baseline justify-between">
          <b className="text-[19px] font-semibold tracking-[-0.03em]">Osteria Nove</b>
          <span className="text-[12px] text-[#17171c]/65">Dec 22, 21:47</span>
        </span>
        <span className="mt-0.5 text-[12px] text-[#17171c]/65">Table 9, four people</span>
        <div className="my-3.5 border-t border-dashed border-[#17171c]/25" />
        <div className="-mx-2 flex flex-col gap-0.5">
          {dishes.map((d, i) => {
            const mine = s.who[i].includes(s.me);
            return (
              <button
                key={d.name}
                type="button"
                aria-pressed={mine}
                onClick={() => {
                  s.setEven(false);
                  s.toggle(i);
                }}
                className={cn(
                  'flex h-10 cursor-pointer items-center gap-2 rounded-xl px-2 text-left text-[13px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#17171c]',
                  mine && !s.even ? 'bg-[#17171c]/7' : 'hover:bg-[#17171c]/4',
                )}
              >
                <span className="min-w-0 flex-1 truncate font-medium">{d.name}</span>
                <span className="flex h-6 items-center">
                  {(s.even ? table : s.who[i]).map((n, x) => (
                    <Avatar key={n} name={n} size={24} className={cn('a-fade border-white!', x > 0 && '-ml-2')} />
                  ))}
                  {!s.even && !s.who[i].length && (
                    <span className="rounded-full bg-[#ffe3e6] px-2 py-1 text-[11px] font-semibold text-[#b4324a]">Whose?</span>
                  )}
                </span>
                <span className="w-9 text-right font-semibold tabular-nums">{usd(d.price)}</span>
              </button>
            );
          })}
        </div>
        <div className="my-3.5 border-t border-dashed border-[#17171c]/25" />
        <span className="flex justify-between text-[13px]">
          <span className="text-[#17171c]/65">Tip</span>
          <span className="font-medium">{usd(TIP)}</span>
        </span>
        <span className="mt-1.5 flex items-baseline justify-between">
          <span className="text-[13px] font-semibold">Paid with Everyday</span>
          <b className="text-[22px] font-semibold tracking-[-0.03em]">{usd(s.all)}</b>
        </span>
      </div>
    </div>
  );
}

/** The people at the table with the amount that grows as you tap. */
export function Eaters({ s, wide }: { s: SplitState; wide?: boolean }) {
  return (
    <div role="radiogroup" aria-label="Whose dishes" className="grid shrink-0 grid-cols-4 gap-2">
      {table.map((n) => {
        const on = s.me === n && !s.even;
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => {
              s.setEven(false);
              s.setMe(n);
            }}
            className={cn(
              'flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-[20px] transition-transform active:scale-95',
              wide ? 'py-4' : 'py-2.5',
              on ? 'glass-choice' : 'glass-compact',
              focusRing,
            )}
          >
            <Avatar name={n} size={wide ? 48 : 36} />
            <span className="max-w-full truncate px-1 text-[12px] text-fg-2">{n === table[0] ? 'You' : firstName(n)}</span>
            <span className={cn('font-semibold tracking-[-0.02em] text-fg tabular-nums', wide ? 'text-[17px]' : 'text-[14px]')}>
              {usd(s.owes(n), true)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export const SplitHow = ({ s, block }: { s: SplitState; block?: boolean }) => (
  <Seg
    options={['By dish', 'Evenly']}
    value={s.even ? 'Evenly' : 'By dish'}
    onChange={(v) => s.setEven(v === 'Evenly')}
    label="How to split"
    block={block}
  />
);

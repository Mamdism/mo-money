import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { holdings, usd, type Holding } from '../data/money';

type Box = Holding & { x: number; y: number; w: number; h: number };

const total = holdings.reduce((a, b) => a + b.value, 0);
/** Share of a tile, with a floor so that the smallest one can still be read. */
const weight = (b: Holding) => Math.max(b.value, total * 0.07);

/** Lays the holdings out so that every tile has the size of its share. */
function pack(list: Holding[], x: number, y: number, w: number, h: number): Box[] {
  if (!list.length) return [];
  if (list.length === 1) return [{ ...list[0], x, y, w, h }];
  const all = list.reduce((a, b) => a + weight(b), 0);
  let cut = 1;
  let part = weight(list[0]);
  while (cut < list.length - 1 && part + weight(list[cut]) / 2 < all / 2) part += weight(list[cut++]);
  const share = part / all;
  return w > h * 1.15
    ? [...pack(list.slice(0, cut), x, y, w * share, h), ...pack(list.slice(cut), x + w * share, y, w * (1 - share), h)]
    : [...pack(list.slice(0, cut), x, y, w, h * share), ...pack(list.slice(cut), x, y + h * share, w, h * (1 - share))];
}

/** Portfolio as a map: size is the share, colour is this year (green up, red down). */
export function PortfolioMap({
  w,
  h,
  value,
  onPick,
  className,
}: {
  w: number;
  h: number;
  value?: string;
  onPick?: (name: string) => void;
  className?: string;
}) {
  const boxes = pack(holdings, 0, 0, w + 6, h + 6);
  return (
    <div className={cn('relative shrink-0', className)} style={{ width: w, height: h }}>
      {boxes.map((b, i) => {
        const on = value === b.name;
        const tight = b.w < 134 || b.h < 84;
        return (
          <button
            key={b.name}
            type="button"
            aria-pressed={on}
            onClick={() => onPick?.(b.name)}
            className={cn(on && "glass-primary", "mo-pop absolute flex cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] p-3.5 text-left transition-[box-shadow,filter] outline-none hover:brightness-105 focus-visible:ring-2 focus-visible:ring-primary")}
            style={
              {
                '--i': i,
                position: 'absolute',
                left: b.x,
                top: b.y,
                width: b.w - 6,
                height: b.h - 6,
                padding: tight ? 10 : undefined,
                background: on ? undefined : `color-mix(in srgb, var(--kit-ink) ${Math.round(5 + (b.value / total) * 34)}%, transparent)`,
                boxShadow: on
                  ? undefined
                  : 'inset 0 1px 1px rgb(255 255 255 / 0.5), inset 0 0 0 1px rgb(255 255 255 / 0.25)',
              } as React.CSSProperties
            }
          >
            <span className="flex min-w-0 flex-col">
              <span className={cn('truncate font-semibold', !on && 'text-fg', tight ? 'text-[12px]' : 'text-[14px]')}>{b.name}</span>
              {!tight && <span className={cn("truncate text-[12px]", on ? "opacity-70" : "text-fg-2/80")}>{b.sub}</span>}
            </span>
            <span className={cn('flex font-semibold tracking-[-0.02em]', !on && 'text-fg', tight ? 'flex-col text-[12px]' : 'items-baseline justify-between gap-2 text-[18px]')}>
              <span>{usd(b.value)}</span>
              <span className={cn('font-semibold tracking-normal', tight ? 'text-[11px]' : 'text-[12px]')}>
                {b.up > 0 ? '+' : '−'}
                {Math.abs(b.up)}%
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

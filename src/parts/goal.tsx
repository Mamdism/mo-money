import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { goalPhoto } from '../data/images';
import { reached, usd, type Goal } from '../data/money';
import { Caption, hue } from './bits';
import { Meter } from './charts';
import { focusRing } from './ui';

/** Savings goal: the photo of what it is for, and a strip of glass with how far it is. */
export function GoalCard({
  goal,
  add = goal.add,
  on,
  onClick,
  className,
}: {
  goal: Goal;
  add?: number;
  on?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const share = Math.round((goal.have / goal.need) * 100);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        'group a-in relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-3xl text-left shadow-[0_8px_24px_-6px_rgb(64_77_153/0.18)] transition-shadow',
        focusRing,
        className,
      )}
    >
      <img
        src={goalPhoto(goal.key)}
        alt=""
        className="absolute inset-0 size-full object-cover object-[85%_50%] transition-transform duration-700 ease-mo group-hover:scale-105"
      />
      {on && <span className="absolute inset-0 rounded-3xl border-[3px] border-white dark:border-white/80" />}
      <Caption className="gap-2.5">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[14px] font-semibold tracking-[-0.01em] text-fg">{goal.name}</span>
          <span className="shrink-0 text-[13px] font-semibold text-fg">{share}%</span>
        </span>
        <Meter value={share} h={6} />
        <span className="flex items-center justify-between gap-2 text-[12px] whitespace-nowrap text-fg-2/80">
          <span>
            {usd(goal.have)} of {usd(goal.need)}
          </span>
          <span className="truncate">{reached(goal, add).text}</span>
        </span>
      </Caption>
    </button>
  );
}

/** The way to a goal: one column a month, filled up to where the savings are by then. */
export function Climb({ goal, h = 96 }: { goal: Goal; h?: number }) {
  const { months } = reached(goal);
  const n = Math.min(12, months);
  const [at, setAt] = React.useState<number>();
  const by = (i: number) => Math.min(goal.need, goal.have + goal.add * Math.round((i * months) / Math.max(1, n)));
  const seen = at === undefined || at > n ? n : at;
  return (
    <div data-own-tip className="flex flex-col gap-2 pt-1" onPointerLeave={() => setAt(undefined)}>
      <div className="flex items-end gap-1.5" style={{ height: h }}>
        {Array.from({ length: n + 1 }, (_, i) => (
          <span key={i} onPointerEnter={() => setAt(i)} className="flex h-full flex-1 items-end rounded-[9px] track">
            <i
              className="block w-full rounded-[9px] transition-[height] duration-500 ease-mo"
              style={{
                height: `${(by(i) / goal.need) * 100}%`,
                background: `linear-gradient(180deg, ${hue(goal.tint)}, ${hue(goal.tint, 40)})`,
                opacity: seen === i ? 1 : 0.62,
              }}
            />
          </span>
        ))}
      </div>
      <span className="flex justify-between text-[12px] text-fg-2/80">
        <span>{seen ? `After ${Math.round((seen * months) / n)} months` : 'Today'}</span>
        <b className="font-semibold text-fg">{usd(by(seen))}</b>
      </span>
    </div>
  );
}

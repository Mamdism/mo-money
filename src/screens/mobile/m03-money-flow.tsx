import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import { ShareIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { kept, kind, moneyIn, usd } from '../../data/money';
import { hue } from '../../parts/bits';
import { River, branches } from '../../parts/river';
import { Card, IconBtn } from '../../parts/ui';

/** m03 Money flow: December as a river that runs down the screen. */
export default function MoneyFlow() {
  const [at, setAt] = React.useState('food');
  const b = branches.find((x) => x.key === at)!;
  const places: [string, number][] = at === 'kept' ? [['Everyday account', kept]] : kind(at).places;
  return (
    <PhoneShell
      back
      tab="overview"
      title="Money flow"
      over="December"
      right={<IconBtn icon={ShareIcon} label="Share" size={40} onClick={() => toast('Picture saved without amounts')} />}
    >
      <River down w={361} h={392} value={at} onPick={setAt} className="-mb-2" />
      <div className="grid shrink-0 grid-cols-3 gap-1.5">
        {branches.map((x) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={x.key === at}
            onClick={() => setAt(x.key)}
            className={cn('flex cursor-pointer flex-col gap-0.5 rounded-[16px] px-3 py-2 text-left', x.key === at ? 'glass-choice' : 'glass-compact')}
          >
            <span className="flex items-center gap-1.5 text-[11px] whitespace-nowrap text-fg-2">
              <i className="size-[7px] shrink-0 rounded-full" style={{ background: hue(x.tint) }} />
              <span className="truncate">{x.label}</span>
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.02em]">{usd(x.spent)}</span>
          </button>
        ))}
      </div>
      <Card key={at} title={b.label} sub={`${Math.round((b.spent / moneyIn) * 100)}% of what came in`} className="shrink-0 gap-3 p-4">
        {places.map(([n, v]) => (
          <span key={n} className="flex items-center gap-3 text-[13px]">
            <span className="w-28 truncate">{n}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full track">
              <i className="mo-grow-x block h-full rounded-full" style={{ width: `${(v / b.spent) * 100}%`, background: hue(b.tint) }} />
            </span>
            <b className="w-12 text-right font-semibold">{usd(v)}</b>
          </span>
        ))}
      </Card>
    </PhoneShell>
  );
}

import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import { AddCircleIcon, CopyIcon, EyeClosedIcon, EyeIcon, SnowflakeIcon, type MoIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { dayText, lookOf, payments, usd } from '../../data/money';
import { go } from '../../data/nav';
import { BankCard, cards } from '../../parts/bank-card';
import { Amount, Line } from '../../parts/bits';
import { Meter } from '../../parts/charts';
import { Card, IconBtn } from '../../parts/ui';

/** m05 Cards: a deck in your hand. Tap a card at the back to bring it forward. */
export default function Cards() {
  const [order, setOrder] = React.useState([0, 1, 2]);
  const [open, setOpen] = React.useState(false);
  const [frozen, setFrozen] = React.useState<Record<string, boolean>>({});
  const c = cards[order[0]];
  const act: [string, MoIcon, () => void, boolean?][] = [
    [open ? 'Hide' : 'Show', open ? EyeClosedIcon : EyeIcon, () => setOpen(!open), open],
    [
      'Copy',
      CopyIcon,
      () => {
        void navigator.clipboard?.writeText(c.number).catch(() => {});
        toast('Card number copied');
      },
    ],
    [
      frozen[c.key] ? 'Unfreeze' : 'Freeze',
      SnowflakeIcon,
      () => {
        setFrozen({ ...frozen, [c.key]: !frozen[c.key] });
        toast(frozen[c.key] ? 'The card works again' : 'Frozen. Nobody can pay with it');
      },
      frozen[c.key],
    ],
  ];
  return (
    <PhoneShell
      tab="cards"
      over={`${usd(c.spent)} in December`}
      title={c.kind}
      right={<IconBtn icon={AddCircleIcon} label="New card" size={40} say="A new online card is ready to use" />}
    >
      <div className="relative h-[326px] shrink-0">
        {cards.map((x, i) => {
          const at = order.indexOf(i);
          return (
            <div
              key={x.key}
              role="button"
              tabIndex={at ? 0 : -1}
              aria-label={`${x.kind} card`}
              onClick={() => at && (setOrder([i, ...order.filter((o) => o !== i)]), setOpen(false))}
              className={cn('absolute left-1/2 transition-transform duration-600 ease-mo', at && 'cursor-pointer')}
              style={{ zIndex: 3 - at, transform: `translateX(-50%) translateY(${98 - at * 49}px) scale(${1 - at * 0.07})`, top: 0 }}
            >
              <BankCard card={x} w={361} open={open && !at} frozen={frozen[x.key]} lean={!at} />
            </div>
          );
        })}
      </div>
      <div className="grid shrink-0 grid-cols-3 gap-2">
        {act.map(([label, Icon, run, on]) => (
          <button
            key={label}
            type="button"
            onClick={run}
            className={cn('mo-icon-trigger flex h-[66px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[22px] text-[12px] font-medium active:scale-95', on ? 'glass-primary' : 'glass-button')}
          >
            <Icon size={20} />
            {label}
          </button>
        ))}
      </div>
      <Card className="shrink-0 gap-3 p-4">
        <span className="flex items-baseline justify-between text-[13px]">
          <span className="text-fg-2/80">Month limit</span>
          <span className="font-semibold">
            {usd(c.spent)} of {usd(c.limit)}
          </span>
        </span>
        <Meter value={(c.spent / c.limit) * 100} h={8} />
      </Card>
      <Card title="Paid with it" className="shrink-0 gap-4 p-4" key={c.key}>
        {payments
          .filter((p) => p.card === c.key)
          .slice(0, 5)
          .map((p) => {
            const l = lookOf(p);
            return (
              <Line
                key={p.id}
                icon={l.icon}
                tint={l.tint}
                size={38}
                title={p.name}
                sub={p.day ? dayText(p.day) : 'Today'}
                right={<Amount n={p.amount} cents />}
                onClick={() => go('m04-payment')}
              />
            );
          })}
      </Card>
    </PhoneShell>
  );
}

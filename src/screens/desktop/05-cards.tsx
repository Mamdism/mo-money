import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import { AddCircleIcon, AirplaneIcon, BanknoteIcon, CopyIcon, EyeClosedIcon, EyeIcon, SnowflakeIcon, GlobeIcon, Smartphone2Icon, CartLarge2Icon } from '@mo-ui-kit/react/icons';
import { DesktopShell } from '../../components';
import { dayText, lookOf, payments, usd } from '../../data/money';
import { BankCard, cards } from '../../parts/bank-card';
import { Amount, Line, Range } from '../../parts/bits';
import { Ring } from '../../parts/charts';
import { Btn, Card, SwitchRow } from '../../parts/ui';

/** 05 Cards: three cards in a fan, the front one can be frozen, shown and limited. */
export default function Cards() {
  const [at, setAt] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [frozen, setFrozen] = React.useState<Record<string, boolean>>({});
  const [limits, setLimits] = React.useState(() => cards.map((c) => c.limit));
  const c = cards[at];
  const list = payments.filter((p) => p.card === c.key).slice(0, 5);
  return (
    <DesktopShell
      active="cards"
      title="Cards"
      sub={`3 cards, ${usd(cards.reduce((a, x) => a + x.spent, 0))} spent in December`}
      right={
        <Btn variant="primary" icon={AddCircleIcon} say="A new online card is ready to use">
          New card
        </Btn>
      }
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <Card className="h-[452px] items-center justify-between overflow-hidden">
          <div className="relative h-[330px] w-full">
            {cards.map((x, i) => {
              const off = (i - at + 3) % 3; // 0 is in front, 1 leans right, 2 leans left
              const side = off === 1 ? 1 : off === 2 ? -1 : 0;
              return (
                <div
                  key={x.key}
                  role="button"
                  tabIndex={off ? 0 : -1}
                  aria-label={`${x.kind} card`}
                  onClick={() => (setAt(i), setOpen(false))}
                  onKeyDown={(e) => e.key === 'Enter' && setAt(i)}
                  className={cn('absolute top-6 left-1/2 rounded-[32px] outline-none transition-transform duration-700 ease-mo focus-visible:ring-2 focus-visible:ring-primary', off && 'cursor-pointer')}
                  style={{
                    zIndex: off ? 1 : 3,
                    transform: `translateX(calc(-50% + ${side * 232}px)) translateY(${off ? 26 : 0}px) rotate(${side * 9}deg) scale(${off ? 0.8 : 1})`,
                  }}
                >
                  <BankCard card={x} w={430} open={open && !off} frozen={frozen[x.key]} lean={!off} />
                </div>
              );
            })}
          </div>
          <div className="z-10 flex items-center gap-2">
            <Btn size="lg" icon={open ? EyeClosedIcon : EyeIcon} onClick={() => setOpen(!open)}>
              {open ? 'Hide the number' : 'Show the number'}
            </Btn>
            <Btn
              size="lg"
              icon={CopyIcon}
              onClick={() => {
                void navigator.clipboard?.writeText(c.number).catch(() => {});
                toast('Card number copied');
              }}
            >
              Copy
            </Btn>
            <Btn
              size="lg"
              variant={frozen[c.key] ? 'primary' : 'glass'}
              icon={SnowflakeIcon}
              onClick={() => {
                setFrozen({ ...frozen, [c.key]: !frozen[c.key] });
                toast(frozen[c.key] ? `${c.kind} works again` : `${c.kind} is frozen. Nobody can pay with it`);
              }}
            >
              {frozen[c.key] ? 'Unfreeze' : 'Freeze'}
            </Btn>
          </div>
        </Card>
        <Card i={1} title={`Paid with ${c.kind}`} className="flex-1" action={<Btn size="sm" to="04-payments">All payments</Btn>}>
          <div className="grid flex-1 grid-cols-2 content-around gap-x-10" key={at}>
            {list.slice(0, 6).map((p) => {
              const l = lookOf(p);
              return <Line key={p.id} icon={l.icon} tint={l.tint} title={p.name} sub={p.day ? dayText(p.day) : 'Today'} right={<Amount n={p.amount} cents />} />;
            })}
          </div>
        </Card>
      </div>
      <div className="flex w-[372px] flex-col gap-4">
        <Card i={2} title="Month limit" sub={c.kind}>
          <div className="flex items-center gap-5 py-1">
            <Ring value={Math.min(100, Math.round((c.spent / limits[at]) * 100))} size={104} stroke={10} />
            <span className="flex flex-col gap-1">
              <span className="text-[30px] leading-none font-semibold tracking-[-0.045em]">{usd(limits[at])}</span>
              <span className="text-[13px] text-fg-2/80">{usd(limits[at] - c.spent)} still free</span>
            </span>
          </div>
          <Range
            label="Month limit"
            min={Math.ceil(c.spent / 50) * 50}
            max={3000}
            step={50}
            value={limits[at]}
            onChange={(n) => setLimits(limits.map((l, i) => (i === at ? n : l)))}
          />
        </Card>
        <Card i={3} title="Where it works" className="flex-1 justify-between" key={at}>
          <SwitchRow title="In shops" sub="Tap or chip" icon={CartLarge2Icon} on={at !== 2} />
          <SwitchRow title="Online" sub="Asks on your phone first" icon={GlobeIcon} on />
          <SwitchRow title="Phone wallet" sub="On this iPhone" icon={Smartphone2Icon} on={at === 0} />
          <SwitchRow title="Cash machines" sub="Up to $300 a day" icon={BanknoteIcon} on={at === 0} />
          <SwitchRow title="In other countries" sub="No fee in 34 of them" icon={AirplaneIcon} on={at !== 1} />
        </Card>
      </div>
    </DesktopShell>
  );
}

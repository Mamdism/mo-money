import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import {
  AddCircleIcon,
  BillListIcon,
  CalendarIcon,
  PiggyBankIcon,
  PlaneIcon,
  RoundTransferHorizontalIcon,
  TicketSaleIcon,
  WalletMoneyIcon,
  type MoIcon,
} from '@mo-ui-kit/react/icons';
import { CountUp, DesktopShell } from '../../components';
import { accounts, bills, goals, budgetAll, dayText, lookAhead, MONTHS, perDay, spending, spentAll, total, usd, worth } from '../../data/money';
import { go } from '../../data/nav';
import { BankCard, cards } from '../../parts/bank-card';
import { Amount } from '../../parts/bits';
import { GoalCard } from '../../parts/goal';
import { Bars, DotMatrix, Lolli, Meter, MiniBars, Spikes, noise } from '../../parts/charts';
import { Btn, Card, Fact, Seg, Stat, Tag, focusRing } from '../../parts/ui';

const ahead = lookAhead();
const spans = { '6 months': 6, Year: 12 };
const spent = [3.4, 3.6, 3.9, 3.5, 4.2, 4.4, 3.9, 4.1, 3.7, 4.0, 3.8, 3.6];
const acts: [string, MoIcon, string | null][] = [
  ['Send', PlaneIcon, '04-payments'],
  ['Split', TicketSaleIcon, '09-split-a-bill'],
  ['Exchange', RoundTransferHorizontalIcon, 'x'],
  ['Add', AddCircleIcon, null],
];

/** 01 Overview: all the money, what is free today and what comes next. */
export default function Overview() {
  const [span, setSpan] = React.useState<keyof typeof spans>('Year');
  const n = spans[span];
  const next = bills.filter((b) => b.on <= 5);
  const line = worth.slice(-n);
  return (
    <DesktopShell active="overview" title="Good morning, Mamdism" sub="Thursday, Dec 24 · 7 days left in the month">
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_392px_304px] grid-rows-[316px_1fr] gap-4">
        <Card className="justify-between">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-[13px] text-fg-2/80">
                All your money <Tag tone="green">+$2,100 since November</Tag>
              </span>
              <span className="text-[48px] leading-none font-semibold tracking-[-0.05em] text-fg">
                <CountUp value={usd(total, true)} />
              </span>
            </div>
            <Seg options={Object.keys(spans)} value={span} onChange={(v) => setSpan(v as keyof typeof spans)} label="Time" />
          </div>
          <Lolli key={span} data={line.map((v) => (v - 24) / 20)} h={86} labels={MONTHS.slice(-n)} pin={`$${line[line.length - 1]}K now`} />
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['Everyday', accounts.everyday, '02-look-ahead'],
                ['Savings', accounts.savings, '07-goals'],
                ['Invested', accounts.invested, '08-investing'],
              ] as const
            ).map(([k, v, to]) => (
              <button
                key={k}
                type="button"
                onClick={() => go(to)}
                className={cn('flex h-12 cursor-pointer items-center justify-between rounded-[16px] px-3.5 text-left glass-compact', focusRing)}
              >
                <span className="text-[12px] text-fg-2/80">{k}</span>
                <span className="text-[15px] font-semibold tracking-[-0.02em] text-fg">{usd(v, v % 1 !== 0)}</span>
              </button>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          <Stat i={1} icon={WalletMoneyIcon} k="Free a day" v={usd(perDay)} sub="until Dec 31" tag={usd(budgetAll - spentAll)} to="06-budgets">
            <MiniBars data={noise(3, 9, 0.9, 0.3)} h={40} className="w-[70px]" />
          </Stat>
          <Stat i={2} icon={BillListIcon} k="Spent" v={usd(spentAll)} sub="in December" tag="−5%" to="04-payments">
            <Spikes data={noise(8, 14, 0.3, 0.9)} h={40} className="w-[70px]" />
          </Stat>
          <Stat i={3} icon={PiggyBankIcon} k="Put aside" v="$1,700" sub="this month" tag="+$200" to="07-goals">
            <DotMatrix data={noise(5, 8, 0.3, 1)} />
          </Stat>
          <Stat i={4} icon={CalendarIcon} k="Tightest day" v={usd(ahead.line[ahead.low])} sub={`on ${dayText(ahead.low)}`} tag="Look" tone="amber" to="02-look-ahead">
            <Spikes data={ahead.line.filter((_, d) => d % 6 === 0).map((v) => v / 8000)} h={40} dot={false} className="w-[70px]" />
          </Stat>
        </div>

        <Card i={5} className="justify-between p-5">
          <BankCard card={cards[0]} w={264} />
          <div className="grid grid-cols-4 gap-2">
            {acts.map(([label, Icon, to]) => (
              <button
                key={label}
                type="button"
                onClick={() => (to === 'x' ? toast('$100 is 92.40 euros today') : to ? go(to) : toast('$100 added from your savings'))}
                className={cn(
                  'mo-icon-trigger flex h-[58px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[16px] text-[11px] font-medium text-fg glass-compact active:scale-95',
                  focusRing,
                )}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </div>
        </Card>

        <Card i={6} title="Spent each month" sub="2026, without savings" action={<Btn size="sm" to="03-money-flow">Money flow</Btn>} className="justify-between">
          <div className="flex gap-9">
            <Fact k="This year" v="$46.1K" />
            <Fact k="A month" v="$3.84K" />
            <Fact k="Calmest month" v="Jan · $3.4K" />
          </div>
          <Bars data={spent} labels={MONTHS} max={6} ticks={3} unit={(v) => `$${v}K`} h={262} />
        </Card>

        <div className="flex min-h-0 flex-col gap-4">
        <Card i={7} title="Budgets" sub={`${usd(spentAll)} of ${usd(budgetAll)}`} action={<Btn size="sm" to="06-budgets">Change</Btn>} className="min-h-0 flex-1 justify-between">
          {spending.slice(0, 3).map((k, i) => {
            const share = Math.round((k.spent / k.budget!) * 100);
            return (
              <button key={k.key} type="button" onClick={() => go('06-budgets')} className={cn('flex cursor-pointer flex-col gap-2 rounded-lg text-left', focusRing)}>
                <span className="flex items-baseline justify-between text-[13px]">
                  <span className="flex items-baseline gap-2">
                    <b className="font-semibold">{k.label}</b>
                    <span className="text-[12px] text-fg-2/75">of {usd(k.budget!)}</span>
                  </span>
                  <span className="flex items-baseline gap-2">
                    {share > 100 && <Tag tone="rose">{usd(k.spent - k.budget!)} over</Tag>}
                    <b className="font-semibold">{usd(k.spent)}</b>
                  </span>
                </span>
                <Meter value={Math.min(100, share)} h={7} i={i} />
              </button>
            );
          })}
        </Card>
          <GoalCard goal={goals[0]} onClick={() => go('07-goals')} className="h-[214px] shrink-0" />
        </div>

        <Card i={8} title="Coming up" sub="Jan 1 to 5" action={<Btn size="sm" to="02-look-ahead">Look ahead</Btn>} className="justify-between gap-2">
          {next.map((b, i) => (
            <button
              key={b.key}
              type="button"
              onClick={() => go('02-look-ahead')}
              className={cn('flex h-[58px] cursor-pointer items-center gap-3 rounded-[18px] px-3.5 text-left', i ? 'glass-compact' : 'glass-primary', focusRing)}
            >
              <span className={cn('w-10 text-[12px] font-semibold', i && 'text-fg')}>{dayText(7 + b.on)}</span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={cn('truncate text-[13px] font-semibold', i && 'text-fg')}>{b.name}</span>
                <span className={cn('text-[11px]', i ? 'text-fg-2/75' : 'opacity-70')}>{b.amount > 0 ? 'Comes in' : 'Goes out by itself'}</span>
              </span>
              {i ? <Amount n={b.amount} className="text-[13px]" /> : <span className="text-[13px] font-semibold">+{usd(b.amount)}</span>}
            </button>
          ))}
        </Card>
      </div>
    </DesktopShell>
  );
}

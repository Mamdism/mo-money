import { BellIcon, PlaneIcon } from '@mo-ui-kit/react/icons';
import { CountUp, PhoneShell } from '../../components';
import { accounts, budgetAll, dayText, lookAhead, lookOf, payments, perDay, spentAll, total, usd, worth } from '../../data/money';
import { ME, go } from '../../data/nav';
import { Amount, Line, hue } from '../../parts/bits';
import { Area, Meter } from '../../parts/charts';
import { Avatar, Btn, Card, IconBtn, Tag } from '../../parts/ui';

const ahead = lookAhead();

/** m01 Overview: the whole amount, what is free today and the latest payments. */
export default function Overview() {
  return (
    <PhoneShell
      tab="overview"
      over="Thursday, Dec 24"
      title="Good morning"
      right={
        <>
          <IconBtn icon={BellIcon} label="Notifications" size={40} dot say="Paper Daily was paid, $12" />
          <Avatar name={ME} size={40} />
        </>
      }
      action={<IconBtn icon={PlaneIcon} label="Send money" size={66} variant="primary" to="m09-send-money" />}
    >
      <Card className="shrink-0 gap-3 p-4">
        <span className="flex items-center justify-between text-[13px] text-fg-2/80">
          All your money <Tag tone="green">+$2,100</Tag>
        </span>
        <span className="text-[40px] leading-none font-semibold tracking-[-0.05em]">
          <CountUp value={usd(total, true)} />
        </span>
        <Area data={worth} unit={(v) => `$${v.toFixed(1)}K`} w={329} h={104} />
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {(
            [
              ['Everyday', accounts.everyday, 'm02-look-ahead', 'blue'],
              ['Savings', accounts.savings, 'm07-goals', 'rose'],
              ['Invested', accounts.invested, 'm08-investing', 'mint'],
            ] as const
          ).map(([k, v, to, t]) => (
            <button key={k} type="button" onClick={() => go(to)} className="flex cursor-pointer flex-col gap-0.5 rounded-[16px] px-3 py-2.5 text-left glass-compact">
              <span className="flex items-center gap-1.5 text-[11px] text-fg-2/80">
                <i className="size-[7px] rounded-full" style={{ background: hue(t) }} />
                {k}
              </span>
              <span className="text-[14px] font-semibold tracking-[-0.02em]">{usd(v)}</span>
            </button>
          ))}
        </div>
      </Card>
      <div className="grid shrink-0 grid-cols-2 gap-4">
        <Card i={1} className="cursor-pointer gap-2 p-4" onClick={() => go('m06-budgets')} role="button" tabIndex={0}>
          <span className="text-[12px] text-fg-2/80">Free to spend</span>
          <span className="text-[30px] leading-none font-semibold tracking-[-0.045em]">
            {usd(perDay)}
            <span className="ml-1 text-[13px] font-medium tracking-normal text-fg-2/80">a day</span>
          </span>
          <Meter value={(spentAll / budgetAll) * 100} className="mt-1.5" />
        </Card>
        <Card i={2} className="cursor-pointer gap-2 p-4" onClick={() => go('m02-look-ahead')} role="button" tabIndex={0}>
          <span className="text-[12px] text-fg-2/80">Tightest day</span>
          <span className="text-[30px] leading-none font-semibold tracking-[-0.045em]">{dayText(ahead.low)}</span>
          <span className="text-[12px] text-fg-2">{usd(ahead.line[ahead.low])} left then</span>
        </Card>
      </div>
      <Card i={3} title="Latest" className="shrink-0 gap-4 p-4" action={<span className="flex gap-1.5"><Btn size="sm" to="m02-look-ahead">Ahead</Btn><Btn size="sm" to="m03-money-flow">December</Btn></span>}>
        {payments.slice(0, 7).map((p) => {
          const l = lookOf(p);
          return (
            <Line
              key={p.id}
              icon={l.icon}
              tint={l.tint}
              size={38}
              title={p.name}
              sub={`${p.day ? dayText(p.day) : 'Today'}, ${p.time}`}
              right={<Amount n={p.amount} cents />}
              onClick={() => go('m04-payment')}
            />
          );
        })}
      </Card>
    </PhoneShell>
  );
}

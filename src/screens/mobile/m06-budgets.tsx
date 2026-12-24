import { toast } from '@mo-ui-kit/react';
import { RestartIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { daysLeft, spending, spentAll, usd } from '../../data/money';
import { Token } from '../../parts/bits';
import { Tube, useBudgets } from '../../parts/tubes';
import { Btn, Card, IconBtn } from '../../parts/ui';

/** m06 Budgets: six tubes that fit a thumb. */
export default function Budgets() {
  const b = useBudgets();
  const free = b.all - spentAll;
  const over = b.over[0];
  const giver = spending.filter((k) => k !== over).sort((x, y) => b.budgets[y.key] - y.spent - (b.budgets[x.key] - x.spent))[0];
  const step = over ? Math.ceil((over.spent - b.budgets[over.key]) / 5) * 5 : 0;
  return (
    <PhoneShell
      back
      tab="overview"
      title="Budgets"
      over={`December, ${daysLeft} days left`}
      right={<IconBtn icon={RestartIcon} label="Put back" size={40} onClick={() => b.setBudgets(Object.fromEntries(spending.map((k) => [k.key, k.budget!])))} />}
    >
      <div className="flex shrink-0 items-end justify-between px-1">
        <span className="flex flex-col gap-1">
          <span className="text-[13px] text-fg-2/80">Still free</span>
          <span className="text-[46px] leading-none font-semibold tracking-[-0.055em]">{usd(free)}</span>
        </span>
        <span className="pb-1 text-right text-[13px] text-fg-2">
          <b className="block text-[18px] font-semibold tracking-[-0.03em] text-fg">{usd(Math.max(0, Math.floor(free / daysLeft)))}</b>a day
        </span>
      </div>
      <div className="flex shrink-0 justify-between">
        {spending.map((k) => (
          <Tube key={k.key} small kind={k} budget={b.budgets[k.key]} onBudget={(n) => b.put(k.key, n)} w={55} h={400} />
        ))}
      </div>
      <Card className="shrink-0 gap-3 p-4">
        {over ? (
          <div className="flex items-center gap-3">
            <Token icon={over.icon} tint={over.tint} size={42} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[13px] font-semibold">{over.label} is over</span>
              <span className="text-[12px] text-fg-2/80">Take {usd(step)} from {giver.label}?</span>
            </span>
            <Btn
              variant="primary"
              onClick={() => {
                b.setBudgets({ ...b.budgets, [over.key]: b.budgets[over.key] + step, [giver.key]: b.budgets[giver.key] - step });
                toast(`${usd(step)} moved to ${over.label}`);
              }}
            >
              Move
            </Btn>
          </div>
        ) : (
          <span className="py-2 text-center text-[13px] text-fg-2">All six are in balance. What is left goes to Japan.</span>
        )}
      </Card>
    </PhoneShell>
  );
}

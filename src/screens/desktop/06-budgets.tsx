import { toast } from '@mo-ui-kit/react';
import { RestartIcon, RoundTransferHorizontalIcon } from '@mo-ui-kit/react/icons';
import { DesktopShell } from '../../components';
import { daysLeft, kind, moneyIn, spending, spentAll, usd } from '../../data/money';
import { Token } from '../../parts/bits';
import { Bars, Split } from '../../parts/charts';
import { Tube, useBudgets } from '../../parts/tubes';
import { Btn, Card, Fact } from '../../parts/ui';

/** 06 Budgets: six glass tubes. Drag a lid to give a budget more or less. */
export default function Budgets() {
  const b = useBudgets();
  const free = b.all - spentAll;
  const over = b.over[0];
  const lack = over ? over.spent - b.budgets[over.key] : 0;
  // the budget with the most room lends the money
  const giver = spending
    .filter((k) => k !== over)
    .sort((x, y) => b.budgets[y.key] - y.spent - (b.budgets[x.key] - x.spent))[0];
  const move = () => {
    const step = Math.ceil(lack / 5) * 5;
    b.setBudgets({ ...b.budgets, [over.key]: b.budgets[over.key] + step, [giver.key]: b.budgets[giver.key] - step });
    toast(`${usd(step)} moved from ${giver.label} to ${over.label}`);
  };
  return (
    <DesktopShell
      active="budgets"
      title="Budgets"
      sub={`December, ${daysLeft} days left`}
      right={
        <Btn icon={RestartIcon} onClick={() => b.setBudgets(Object.fromEntries(spending.map((k) => [k.key, k.budget!])))}>
          Put back
        </Btn>
      }
    >
      <Card className="flex-1 justify-between" title="Drag a lid to change a budget">
        <div className="flex flex-1 items-center justify-between px-3">
          {spending.map((k) => (
            <Tube key={k.key} kind={k} budget={b.budgets[k.key]} onBudget={(n) => b.put(k.key, n)} w={122} h={560} />
          ))}
        </div>
      </Card>
      <div className="flex w-[372px] flex-col gap-4">
        <Card i={1}>
          <span className="text-[13px] text-fg-2/80">Still free this month</span>
          <span className="text-[48px] leading-none font-semibold tracking-[-0.05em]">{usd(free)}</span>
          <Split parts={[spentAll, Math.max(1, free), Math.max(1, moneyIn - b.all)]} h={12} className="my-1" />
          <div className="flex justify-between">
            <Fact k="Spent" v={usd(spentAll)} />
            <Fact k="Budgets" v={usd(b.all)} />
            <Fact k="A day" v={usd(Math.max(0, Math.floor(free / daysLeft)))} />
          </div>
        </Card>
        <Card i={2} title={over ? 'One is over' : 'All in balance'}>
          {over ? (
            <>
              <div className="flex items-center justify-center gap-4 py-1">
                <Token icon={giver.icon} tint={giver.tint} size={54} />
                <span className="flex flex-col items-center gap-1 text-[12px] text-fg-2/80">
                  <RoundTransferHorizontalIcon size={18} />
                  {usd(Math.ceil(lack / 5) * 5)}
                </span>
                <Token icon={over.icon} tint={over.tint} size={54} />
              </div>
              <span className="text-center text-[13px] leading-[1.5] text-fg-2">
                {over.label} is {usd(lack)} over. {giver.label} has the most room.
              </span>
              <Btn variant="primary" size="lg" onClick={move}>
                Move it over
              </Btn>
            </>
          ) : (
            <div className="flex items-center gap-3 text-[13px] leading-[1.5] text-fg-2">
              <Token icon={kind('saved').icon} tint="mint" size={54} />
              No budget is over. What is left on Dec 31 goes to Japan.
            </div>
          )}
        </Card>
        <Card i={3} title="Spent per month" className="flex-1 justify-between">
          <Bars data={[3.9, 4.1, 3.7, 4.0, 3.8, 3.6]} labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']} max={6} ticks={4} unit={(n) => `$${n}K`} h={128} />
        </Card>
      </div>
    </DesktopShell>
  );
}

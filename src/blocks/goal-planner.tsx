import * as React from 'react';
import { goals, usd } from '../data/money';
import { Range } from '../parts/bits';
import { GoalCard } from '../parts/goal';
import { Card } from '../parts/ui';

/** Savings goal with its photo. The slider moves the month you get there. */
export default function GoalPlanner() {
  const [at, setAt] = React.useState(0);
  const [add, setAdd] = React.useState(goals.map((g) => g.add));
  const g = goals[at];
  return (
    <Card className="w-[360px] gap-4 p-3 pb-5">
      <GoalCard goal={g} add={add[at]} onClick={() => setAt((at + 1) % goals.length)} className="h-[310px]" />
      <div className="flex flex-col gap-3 px-2">
        <span className="flex items-baseline justify-between">
          <span className="text-[13px] text-fg-2/80">Each month</span>
          <span className="text-[24px] font-semibold tracking-[-0.03em]">{usd(add[at])}</span>
        </span>
        <Range label="Each month" min={20} max={Math.min(1500, g.need - g.have)} step={10} value={add[at]} onChange={(n) => setAdd(add.map((v, i) => (i === at ? n : v)))} />
      </div>
    </Card>
  );
}

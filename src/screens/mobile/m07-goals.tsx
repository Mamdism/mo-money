import * as React from 'react';
import { toast } from '@mo-ui-kit/react';
import { AddCircleIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { goals, reached, usd } from '../../data/money';
import { Range } from '../../parts/bits';
import { GoalCard } from '../../parts/goal';
import { Btn, Card, IconBtn } from '../../parts/ui';

/** m07 Goals: the chosen goal large, the others below, and a slider that moves the date. */
export default function Goals() {
  const [list, setList] = React.useState(goals);
  const [at, setAt] = React.useState(0);
  const g = list[at];
  const put = (more: Partial<typeof g>) => setList(list.map((x, i) => (i === at ? { ...x, ...more } : x)));
  const max = Math.max(40, Math.min(1500, g.need - g.have));
  return (
    <PhoneShell
      tab="goals"
      over={`${usd(list.reduce((a, x) => a + x.have, 0))} saved`}
      title="Goals"
      right={<IconBtn icon={AddCircleIcon} label="New goal" size={40} say="New goal added. Give it a name and a photo" />}
    >
      <GoalCard goal={g} className="h-[300px] shrink-0" onClick={() => setAt((at + 1) % list.length)} />
      <Card className="shrink-0 gap-3 p-4">
        <span className="flex items-baseline justify-between">
          <span className="text-[13px] text-fg-2/80">Each month</span>
          <span className="text-[24px] font-semibold tracking-[-0.03em]">{usd(g.add)}</span>
        </span>
        <Range label="Each month" min={20} max={max} step={10} value={Math.min(g.add, max)} onChange={(add) => put({ add })} />
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-fg-2">
            There in <b className="font-semibold text-fg">{reached(g).text}</b>
          </span>
          <Btn
            size="sm"
            variant="primary"
            onClick={() => {
              const n = Math.min(50, g.need - g.have);
              put({ have: g.have + n });
              toast(n ? `${usd(n)} moved to ${g.name}` : `${g.name} is full already`);
            }}
          >
            Add $50
          </Btn>
        </div>
      </Card>
      {list.map((x, i) => i !== at && <GoalCard key={x.key} goal={x} className="h-[190px] shrink-0" onClick={() => setAt(i)} />)}
    </PhoneShell>
  );
}

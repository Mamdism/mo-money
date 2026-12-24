import * as React from 'react';
import { toast } from '@mo-ui-kit/react';
import { AddCircleIcon, PiggyBankIcon } from '@mo-ui-kit/react/icons';
import { DesktopShell } from '../../components';
import { accounts, goals, reached, usd } from '../../data/money';
import { Range } from '../../parts/bits';
import { Ring } from '../../parts/charts';
import { Climb, GoalCard } from '../../parts/goal';
import { Btn, Card, Chips, Fact, Hair, SwitchRow } from '../../parts/ui';

/** 07 Goals: what the money is for, in pictures, with the month each one is reached. */
export default function Goals() {
  const [list, setList] = React.useState(goals);
  const [at, setAt] = React.useState(0);
  const g = list[at];
  const r = reached(g);
  const put = (more: Partial<typeof g>) => setList(list.map((x, i) => (i === at ? { ...x, ...more } : x)));
  const each = list.reduce((a, x) => a + x.add, 0);
  const max = Math.max(40, Math.min(1500, g.need - g.have));
  return (
    <DesktopShell
      active="goals"
      title="Goals"
      sub={`${usd(accounts.savings)} saved, ${usd(each)} more each month`}
      right={
        <Btn variant="primary" icon={AddCircleIcon} say="New goal added. Give it a name and a photo">
          New goal
        </Btn>
      }
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.28fr_1fr] grid-rows-2 gap-4">
        {list.map((x, i) => (
          <GoalCard key={x.key} goal={x} on={i === at} onClick={() => setAt(i)} className={i === 0 ? 'row-span-1' : ''} />
        ))}
      </div>
      <Card i={1} className="w-[372px]">
        <div className="flex items-center justify-between">
          <span className="flex flex-col gap-0.5">
            <span className="text-[20px] font-semibold tracking-[-0.03em]">{g.name}</span>
            <span className="text-[12px] text-fg-2/80">{g.sub}</span>
          </span>
          <Ring value={Math.round((g.have / g.need) * 100)} size={68} stroke={7} />
        </div>
        <Hair />
        <span className="flex flex-col gap-1.5 pt-1">
          <span className="text-[13px] text-fg-2/80">You are there in</span>
          <span className="text-[36px] leading-none font-semibold tracking-[-0.045em]">{r.text}</span>
        </span>
        <div className="flex flex-col gap-3 rounded-[20px] p-4 well">
          <span className="flex items-baseline justify-between">
            <span className="text-[13px] text-fg-2/80">Each month</span>
            <span className="text-[22px] font-semibold tracking-[-0.03em] tabular-nums">{usd(g.add)}</span>
          </span>
          <Range label="Each month" min={20} max={max} step={10} value={Math.min(g.add, max)} onChange={(add) => put({ add })} />
        </div>
        <div className="flex justify-between px-1">
          <Fact k="Saved" v={usd(g.have)} />
          <Fact k="To go" v={usd(g.need - g.have)} />
          <Fact k="Months" v={r.months} />
        </div>
        <Climb goal={g} />
        <Hair />
        <SwitchRow key={g.key} title="Round up" sub="A coffee for $6.40 saves $0.60" icon={PiggyBankIcon} on={at === 0} />
        <div className="mt-auto flex flex-col gap-3">
          <span className="text-[13px] font-medium">Add now</span>
          <Chips
            key={`${g.key}${g.have}`}
            className="[&>button]:flex-1"
            options={['$20', '$50', '$100', '$250']}
            value={[]}
            onChange={([v]) => {
              const n = Math.min(Number(v.slice(1)), g.need - g.have);
              put({ have: g.have + n });
              toast(n ? `${usd(n)} moved to ${g.name}` : `${g.name} is full already`);
            }}
          />
        </div>
      </Card>
    </DesktopShell>
  );
}

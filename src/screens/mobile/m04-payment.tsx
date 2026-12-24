import * as React from 'react';
import { toast } from '@mo-ui-kit/react';
import { ShareIcon, UsersGroupRoundedIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { kinds, payments, usd } from '../../data/money';
import { Token } from '../../parts/bits';
import { MiniBars } from '../../parts/charts';
import { Btn, Card, Chips, Faces, Field, Hair, IconBtn, KV, Toggle } from '../../parts/ui';

const p = payments.find((x) => x.id === 5)!;

/** m04 Payment: one payment with its kind, a note and a way to split it. */
export default function Payment() {
  const [kind, setKind] = React.useState('Food');
  const k = kinds.find((x) => x.label === kind)!;
  return (
    <PhoneShell
      back
      title="Payment"
      over="Tuesday, Dec 22"
      right={<IconBtn icon={ShareIcon} label="Share" size={40} say="Receipt copied" />}
      dock={
        <Btn variant="primary" size="lg" className="h-14 flex-1" icon={UsersGroupRoundedIcon} to="m10-split-a-bill">
          Split with the table
        </Btn>
      }
    >
      <Card className="shrink-0 items-center gap-2 pt-7 pb-6 text-center">
        <Token icon={k.icon} tint={k.tint} size={76} />
        <span className="mt-2 text-[16px] font-semibold">{p.name}</span>
        <span className="text-[56px] leading-none font-semibold tracking-[-0.06em]">{usd(-p.amount)}</span>
        <span className="text-[13px] text-fg-2/80">Paid at {p.time} with Everyday</span>
      </Card>
      <Card i={1} className="shrink-0 p-4">
        <span className="text-[13px] text-fg-2/80">Counts as</span>
        <Chips
          options={['Food', 'Fun', 'Shopping', 'Home']}
          value={[kind]}
          onChange={([v]) => {
            setKind(v);
            toast(`Now counts as ${v}`);
          }}
          className="[&>button]:flex-1"
        />
        <Field value="Dinner for four" label="Note" />
      </Card>
      <Card i={2} className="shrink-0 gap-3.5 p-4">
        <div className="flex items-center justify-between">
          <span className="flex flex-col gap-0.5">
            <span className="text-[14px] font-semibold">Eighth time here</span>
            <span className="text-[12px] text-fg-2/80">$135 on most days</span>
          </span>
          <MiniBars data={[0.6, 0.45, 0.52, 0.7, 0.48, 0.55, 0.5, 1]} h={40} className="w-20" />
        </div>
        <Hair />
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-fg-2/80">With</span>
          <Faces names={['Clara Weiss', 'Leo Brandt', 'Amara Okafor']} size={30} />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-fg-2/80">Count in the budget</span>
          <Toggle label="Count in the budget" />
        </div>
        <KV k="Card" v="Everyday, 6340" />
      </Card>
    </PhoneShell>
  );
}

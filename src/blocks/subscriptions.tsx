import * as React from 'react';
import { toast } from '@mo-ui-kit/react';
import { subs, usd } from '../data/money';
import { Token } from '../parts/bits';
import { Card, Tag, Toggle } from '../parts/ui';

/** Subscriptions with the day they were last used. Switch one off to see what a year without it saves. */
export default function Subscriptions() {
  const [off, setOff] = React.useState<string[]>([]);
  const cost = (list: typeof subs) => -list.reduce((a, b) => a + b.amount, 0);
  const cut = cost(subs.filter((b) => off.includes(b.key)));
  const now = cost(subs) - cut;
  return (
    <Card title="Subscriptions" className="w-[360px]" action={<Tag tone={cut ? 'green' : 'gray'}>{cut ? `${usd(cut * 12)} saved a year` : `${usd(now * 12)} a year`}</Tag>}>
      <span className="text-[40px] leading-none font-semibold tracking-[-0.05em]">
        {usd(now)}
        <span className="ml-1.5 text-[14px] font-medium tracking-normal text-fg-2/80">a month</span>
      </span>
      {subs.map((b) => {
        const stopped = off.includes(b.key);
        return (
          <div key={b.key} className="flex items-center gap-3">
            <Token icon={b.icon} tint={b.tint} size={38} className={stopped ? 'opacity-40' : ''} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className={`truncate text-[13px] font-semibold ${stopped ? 'text-fg-2/70 line-through' : ''}`}>{b.name}</span>
              <span className={`text-[12px] ${/weeks|19/.test(b.used!) ? 'font-medium text-amber' : 'text-fg-2/75'}`}>Used {b.used!.toLowerCase()}</span>
            </span>
            <span className="text-[13px] font-semibold">{usd(-b.amount)}</span>
            <Toggle
              label={`Keep ${b.name}`}
              onChange={(on) => {
                setOff(on ? off.filter((k) => k !== b.key) : [...off, b.key]);
                toast(on ? `${b.name} stays` : `${b.name} ends after this month`);
              }}
            />
          </div>
        );
      })}
    </Card>
  );
}

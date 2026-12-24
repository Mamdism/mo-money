import * as React from 'react';
import { ArrowRightIcon, DownloadMinimalisticIcon } from '@mo-ui-kit/react/icons';
import { DesktopShell } from '../../components';
import { kept, kind, moneyIn, spentAll, usd } from '../../data/money';
import { Token, hue } from '../../parts/bits';
import { Meter } from '../../parts/charts';
import { KEPT, River, branches } from '../../parts/river';
import { Btn, Card, Fact, Hair, Pick } from '../../parts/ui';

const notes: Record<string, string> = {
  home: 'The same as in November.',
  food: 'Cooking more: $64 less than in November.',
  shopping: '$24 over. The coat made the difference.',
  fun: 'The concert is almost half of it.',
  around: 'The train pass saved about $40 in tickets.',
  subs: 'Two of them were not opened for weeks.',
  saved: 'Japan got the largest part.',
  invested: 'On the third, like every month.',
  kept: 'Free until the next salary on Jan 1.',
};

/** 03 Money flow: a month as a river, from the salary to the last coffee. */
export default function MoneyFlow() {
  const [at, setAt] = React.useState('food');
  const b = branches.find((x) => x.key === at)!;
  const k = at === 'kept' ? null : kind(at);
  const places: [string, number][] = k ? k.places : [['Everyday account', kept]];
  return (
    <DesktopShell
      active="flow"
      title="Money flow"
      sub={`${usd(moneyIn)} came in, ${usd(spentAll)} was spent, ${usd(1700)} was put aside`}
      left={<Pick options={['December', 'All accounts in December']} align="left" />}
      right={
        <Btn icon={DownloadMinimalisticIcon} say="December saved as a PDF">
          Save as PDF
        </Btn>
      }
    >
      <Card className="flex-1">
        <River w={888} h={700} value={at} onPick={setAt} />
      </Card>
      <Card i={1} className="w-[368px]" key={at}>
        <div className="flex items-center gap-3">
          {k && <Token icon={k.icon} tint={k.tint} size={48} />}
          <span className="flex flex-col">
            <span className="text-[20px] font-semibold tracking-[-0.03em]">{b.label}</span>
            <span className="text-[12px] text-fg-2/80">{Math.round((b.spent / moneyIn) * 100)}% of what came in</span>
          </span>
        </div>
        <span className="mt-1 text-[48px] leading-none font-semibold tracking-[-0.05em]">{usd(b.spent)}</span>
        <span className="text-[13px] leading-[1.5] text-fg-2">{notes[at]}</span>
        <Hair />
        <div className="flex flex-col gap-5 pt-1">
          {places.map(([name, n], i) => (
            <span key={name} className="flex flex-col gap-2 text-[13px]">
              <span className="flex justify-between">
                <span className="font-medium">{name}</span>
                <b className="font-semibold">{usd(n)}</b>
              </span>
              <span className="block h-2 overflow-hidden rounded-full track">
                <i
                  className="mo-grow-x block h-full rounded-full"
                  style={{ width: `${(n / b.spent) * 100}%`, background: hue(b.tint), opacity: 0.85 - i * 0.14 }}
                />
              </span>
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-4">
          {k?.budget && (
            <div className="flex flex-col gap-3 rounded-[20px] p-4 well">
              <div className="flex justify-between">
                <Fact k="Budget" v={usd(k.budget)} />
                <Fact k={k.spent > k.budget ? 'Over' : 'Left'} v={usd(Math.abs(k.budget - k.spent))} className="text-right" />
              </div>
              <Meter value={Math.min(100, (k.spent / k.budget) * 100)} />
            </div>
          )}
          <Btn
            variant="primary"
            size="lg"
            after={ArrowRightIcon}
            to={at === KEPT.key ? '02-look-ahead' : at === 'saved' ? '07-goals' : at === 'invested' ? '08-investing' : '04-payments'}
          >
            {at === 'kept' ? 'Look ahead' : at === 'saved' ? 'Open goals' : at === 'invested' ? 'Open investing' : 'See the payments'}
          </Btn>
        </div>
      </Card>
    </DesktopShell>
  );
}

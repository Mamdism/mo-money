import * as React from 'react';
import { AddCircleIcon } from '@mo-ui-kit/react/icons';
import { CountUp, DesktopShell } from '../../components';
import { accounts, holdings, usd } from '../../data/money';
import { Range, Token } from '../../parts/bits';
import { Area, Gauge } from '../../parts/charts';
import { PortfolioMap } from '../../parts/map';
import { Btn, Card, Fact, Seg, Tag } from '../../parts/ui';

const spans: Record<string, [number[], string[]]> = {
  '6 months': [
    [22.1, 22.9, 22.4, 23.8, 24.9, 25.2, 26.2],
    ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ],
  Year: [
    [16.4, 16.9, 18.2, 17.6, 19.8, 21.1, 22.1, 22.9, 22.4, 23.8, 24.9, 25.2, 26.2],
    ['Dec', 'Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'],
  ],
};
/** Money in ten years at 5% a year, when `add` goes in each month. */
const later = (add: number, years = 10) => {
  const r = 0.05 / 12;
  const g = (1 + r) ** (years * 12);
  return accounts.invested * g + add * ((g - 1) / r);
};

/** 09 Investing: the portfolio as a map, its value and what ten calm years could do. */
export default function Investing() {
  const [span, setSpan] = React.useState('Year');
  const [at, setAt] = React.useState('World fund');
  const [add, setAdd] = React.useState(600);
  const h = holdings.find((x) => x.name === at)!;
  const [data, labels] = spans[span];
  return (
    <DesktopShell
      active="investing"
      title="Investing"
      sub="6 holdings, next buy on Jan 3"
      left={<Seg options={Object.keys(spans)} value={span} onChange={setSpan} label="Time" />}
      right={
        <Btn variant="primary" icon={AddCircleIcon} say="$600 for the world fund is planned for Jan 3">
          Buy more
        </Btn>
      }
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_372px] grid-rows-[1fr_300px] gap-4">
        <Card
          title="What you own"
          sub="Size is its share, colour is this year"
          action={
            <span className="flex items-center gap-2 text-[13px]">
              <Token icon={h.icon} tint={h.up < 0 ? 'rose' : 'mint'} size={28} />
              <b className="font-semibold">{h.name}</b>
              <span className="text-fg-2/80">{((h.value / accounts.invested) * 100).toFixed(1)}%</span>
            </span>
          }
        >
          <PortfolioMap w={884} h={344} value={at} onPick={setAt} />
        </Card>
        <Card i={1} title="How bold it is" className="justify-between">
          <div className="flex flex-1 items-center justify-center">
            <Gauge value={57} size={230} sub="of 7, balanced">
              4
            </Gauge>
          </div>
          <div className="flex justify-between">
            <Fact k="Worst year" v="−18%" />
            <Fact k="Best year" v="+31%" />
            <Fact k="Fees" v="0.18%" />
          </div>
        </Card>
        <Card i={2} className="justify-between">
          <div className="flex items-start justify-between">
            <span className="flex flex-col gap-1.5">
              <span className="text-[13px] text-fg-2/80">Worth today</span>
              <span className="flex items-center gap-3 text-[40px] leading-none font-semibold tracking-[-0.05em]">
                <CountUp value={usd(accounts.invested)} />
                <Tag tone="green">+$2,600 from growth</Tag>
              </span>
            </span>
            <div className="flex gap-9">
              <Fact k="Put in this year" v="$7,200" />
              <Fact k="Paid out to you" v="$214" />
            </div>
          </div>
          <Area key={span} data={data} labels={labels} unit={(n) => `$${n.toFixed(1)}K`} w={884} h={148} />
        </Card>
        <Card i={3} title="In ten years" sub="At 5% a year" className="justify-between">
          <span className="flex flex-col gap-1.5">
            <span className="text-[44px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{usd(Math.round(later(add) / 100) * 100)}</span>
            <span className="text-[13px] text-fg-2/80">{usd(Math.round((later(add) - accounts.invested - add * 120) / 100) * 100)} of it is growth</span>
          </span>
          <div className="flex flex-col gap-3 rounded-[20px] p-4 well">
            <span className="flex items-baseline justify-between">
              <span className="text-[13px] text-fg-2/80">Each month</span>
              <span className="text-[20px] font-semibold tracking-[-0.03em]">{usd(add)}</span>
            </span>
            <Range label="Each month" min={0} max={2000} step={50} value={add} onChange={setAdd} />
          </div>
          <span className="text-[12px] text-fg-2/75">An example, not a promise. Markets go down too.</span>
        </Card>
      </div>
    </DesktopShell>
  );
}

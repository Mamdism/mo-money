import * as React from 'react';
import { AddCircleIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { accounts, holdings, usd } from '../../data/money';
import { Area } from '../../parts/charts';
import { PortfolioMap } from '../../parts/map';
import { Card, Fact, IconBtn, Tag } from '../../parts/ui';

/** m09 Investing: the value on top, the map of what you own below. */
export default function Investing() {
  const [at, setAt] = React.useState('World fund');
  const h = holdings.find((x) => x.name === at)!;
  return (
    <PhoneShell
      back
      tab="overview"
      title="Investing"
      over="Next buy on Jan 3"
      right={<IconBtn icon={AddCircleIcon} label="Buy more" size={40} say="$600 for the world fund is planned for Jan 3" />}
    >
      <Card className="shrink-0 gap-3 p-4">
        <span className="flex items-center justify-between text-[13px] text-fg-2/80">
          Worth today <Tag tone="green">+$2,600 from growth</Tag>
        </span>
        <span className="text-[40px] leading-none font-semibold tracking-[-0.05em]">{usd(accounts.invested)}</span>
        <Area
          data={[16.4, 18.2, 17.6, 19.8, 21.1, 22.4, 24.9, 26.2]}
          labels={['Dec', 'Apr', 'Aug', 'Dec']}
          unit={(n) => `$${n.toFixed(1)}K`}
          w={329}
          h={100}
        />
      </Card>
      <PortfolioMap w={361} h={346} value={at} onPick={setAt} />
      <Card className="shrink-0 flex-row justify-between p-4">
        <Fact k={h.name} v={usd(h.value)} sub={h.sub} />
        <Fact k="Share" v={`${((h.value / accounts.invested) * 100).toFixed(1)}%`} />
        <Fact
          k="This year"
          v={<span className={h.up < 0 ? 'text-rose' : 'text-green'}>{`${h.up > 0 ? '+' : '−'}${Math.abs(h.up)}%`}</span>}
        />
      </Card>
    </PhoneShell>
  );
}

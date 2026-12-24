import * as React from 'react';
import { accounts, holdings, usd } from '../data/money';
import { PortfolioMap } from '../parts/map';
import { Card, Tag } from '../parts/ui';

/** Holdings as a map: size is the share, colour is how the year went. */
export default function PortfolioMapBlock() {
  const [at, setAt] = React.useState('World fund');
  const h = holdings.find((x) => x.name === at)!;
  return (
    <Card title={h.name} sub={`${((h.value / accounts.invested) * 100).toFixed(1)}% of ${usd(accounts.invested)}`} action={<Tag tone={h.up < 0 ? 'rose' : 'green'}>{`${h.up > 0 ? '+' : '−'}${Math.abs(h.up)}% this year`}</Tag>} className="w-[560px]">
      <PortfolioMap w={520} h={300} value={at} onPick={setAt} />
    </Card>
  );
}

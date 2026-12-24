import * as React from 'react';
import { bills } from '../data/money';
import { BillCalendar } from '../parts/bill-calendar';
import { Amount, Line } from '../parts/bits';
import { Card } from '../parts/ui';

/** A month with every bill on its day. */
export default function BillCalendarBlock() {
  const [day, setDay] = React.useState(2);
  const here = bills.filter((b) => b.on === day).slice(0, 1);
  return (
    <Card title="January 2027" sub="10 days with bills" className="w-[400px]">
      <BillCalendar day={day} onDay={setDay} cell={50} />
      <div className="flex h-[60px] items-center rounded-[20px] px-3 well">
        {here.map((b) => (
          <Line key={b.key} icon={b.icon} tint={b.tint} title={b.name} sub={`Jan ${b.on}, every month`} right={<Amount n={b.amount} />} className="w-full" />
        ))}
        {!here.length && <span className="w-full text-center text-[13px] text-fg-2/80">Nothing due on January {day}</span>}
      </div>
    </Card>
  );
}

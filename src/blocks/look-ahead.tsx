import { dayText, usd } from '../data/money';
import { AheadChart, useAhead } from '../parts/ahead';
import { Card, Tag, Toggle } from '../parts/ui';

/** The next 90 days of an account. Drag the handle, or switch a plan and watch the line move. */
export default function LookAhead() {
  const a = useAhead(21);
  return (
    <Card className="w-[620px]">
      <div className="flex items-start justify-between">
        <span className="flex flex-col gap-1.5">
          <span className="text-[13px] text-fg-2/80">{a.day ? `On ${dayText(a.day, true)} you have` : 'Today you have'}</span>
          <span className="text-[44px] leading-none font-semibold tracking-[-0.055em] tabular-nums">{usd(a.value)}</span>
        </span>
        <span className="flex flex-col items-end gap-2 text-[13px]">
          <Tag tone={a.forecast.line[a.forecast.low] < 500 ? 'rose' : 'green'}>
            Tightest: {dayText(a.forecast.low)}, {usd(a.forecast.line[a.forecast.low])}
          </Tag>
          <span className="flex items-center gap-2 font-medium">
            Fly in March
            <Toggle on={false} label="Fly in March" onChange={(laterTrip) => a.setWhat({ laterTrip })} />
          </span>
        </span>
      </div>
      <AheadChart forecast={a.forecast} day={a.day} onDay={a.setDay} w={580} h={264} floor={200} />
    </Card>
  );
}

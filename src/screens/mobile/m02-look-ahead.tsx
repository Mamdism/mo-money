import { AirplaneIcon, CaseMinimalisticIcon, CupHotIcon, DumbbellIcon, RestartIcon, type MoIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { dayText, usd, type WhatIf } from '../../data/money';
import { AheadChart, useAhead } from '../../parts/ahead';
import { Amount, Line, Token } from '../../parts/bits';
import { Card, IconBtn, Tag, Toggle } from '../../parts/ui';

const ideas: [keyof WhatIf, string, MoIcon, string][] = [
  ['laterTrip', 'Flights in March', AirplaneIcon, 'violet'],
  ['thrifty', '$10 less a day', CupHotIcon, 'amber'],
  ['noGym', 'Stop the gym', DumbbellIcon, 'red'],
  ['noStudio', 'No studio work', CaseMinimalisticIcon, 'blue'],
];

/** m02 Look ahead: pull the handle to a day and read the account on it. */
export default function LookAhead() {
  const a = useAhead(21);
  const near = a.forecast.moments.filter((m) => m.day > a.day).slice(0, 3);
  const low = a.forecast.line[a.forecast.low];
  return (
    <PhoneShell
      tab="ahead"
      over="The next 90 days"
      title="Look ahead"
      right={<IconBtn icon={RestartIcon} label="Start over" size={40} onClick={() => (a.setDay(0), a.setWhat({}))} />}
    >
      <Card className="shrink-0 gap-3 px-4 pt-4 pb-3">
        <div className="flex items-start justify-between">
          <span className="flex flex-col gap-1">
            <span className="text-[12px] text-fg-2/80">{a.day ? `On ${dayText(a.day, true)}` : 'Today'}</span>
            <span className="text-[44px] leading-none font-semibold tracking-[-0.055em] tabular-nums">{usd(a.value)}</span>
          </span>
          <button type="button" onClick={() => a.setDay(a.forecast.low)} className="flex cursor-pointer flex-col items-end gap-1.5 text-[12px] text-fg-2/80">
            Tightest day
            <Tag tone={low < 500 ? 'rose' : low < 1200 ? 'amber' : 'green'}>
              {dayText(a.forecast.low)}, {usd(low)}
            </Tag>
          </button>
        </div>
        <AheadChart forecast={a.forecast} day={a.day} onDay={a.setDay} w={329} h={268} tokens={22} floor={1100} />
      </Card>
      <Card i={1} title="What if" className="shrink-0 p-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
          {ideas.map(([key, title, icon, t]) => (
            <span key={key} className="flex items-center gap-2">
              <Token icon={icon} tint={t} size={28} />
              <span className="min-w-0 flex-1 text-[12px] leading-tight font-medium">{title}</span>
              <Toggle key={String(!!a.what[key])} on={!!a.what[key]} label={title} onChange={(v) => a.setWhat({ ...a.what, [key]: v })} />
            </span>
          ))}
        </div>
      </Card>
      <Card i={2} title={a.day ? `After ${dayText(a.day)}` : 'Next'} className="shrink-0 gap-4 p-4">
        {near.map((m) => (
          <Line
            key={m.name + m.day}
            icon={m.icon}
            tint={m.tint}
            size={38}
            title={m.name}
            sub={dayText(m.day, true)}
            right={<Amount n={m.amount} />}
            onClick={() => a.setDay(m.day)}
          />
        ))}
        {!near.length && <span className="text-[13px] text-fg-2/80">Nothing is planned after this day.</span>}
      </Card>
    </PhoneShell>
  );
}

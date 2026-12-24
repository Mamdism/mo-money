import { AirplaneIcon, CaseMinimalisticIcon, CupHotIcon, DumbbellIcon, RestartIcon, type MoIcon } from '@mo-ui-kit/react/icons';
import { DesktopShell } from '../../components';
import { AHEAD, dayText, usd, type WhatIf } from '../../data/money';
import { AheadChart, useAhead } from '../../parts/ahead';
import { Amount, Line, Token } from '../../parts/bits';
import { Btn, Card, Chips, Fact, Tag, Toggle } from '../../parts/ui';

const ideas: [keyof WhatIf, string, string, MoIcon, string][] = [
  ['laterTrip', 'Book the flights in March', 'Not on Jan 14', AirplaneIcon, 'violet'],
  ['thrifty', 'Spend $10 less a day', 'Coffee, lunches, taxis', CupHotIcon, 'amber'],
  ['noGym', 'Stop the gym', '$38 each month', DumbbellIcon, 'red'],
  ['noStudio', 'No studio work', '$1,250 less each month', CaseMinimalisticIcon, 'blue'],
];
const jumps: Record<string, number> = { Today: 0, 'New year': 8, 'In a month': 31, 'In 90 days': AHEAD };

/** 02 Look ahead: drag through the next 90 days and see the account on each of them. */
export default function LookAhead() {
  const a = useAhead(21);
  const near = a.forecast.moments.filter((m) => m.day > a.day).slice(0, 5);
  const low = a.forecast.line[a.forecast.low];
  const goneBy = a.forecast.moments.filter((m) => m.day <= a.day);
  const sum = (up: boolean) => goneBy.filter((m) => m.amount > 0 === up).reduce((x, m) => x + m.amount, 0);
  return (
    <DesktopShell
      active="ahead"
      title="Look ahead"
      sub="Your everyday account for the next 90 days"
      left={
        <Chips
          key={a.day}
          options={Object.keys(jumps)}
          value={Object.keys(jumps).filter((k) => jumps[k] === a.day)}
          onChange={([k]) => a.setDay(jumps[k])}
        />
      }
      right={
        <Btn icon={RestartIcon} onClick={() => (a.setWhat({}), a.setDay(0))}>
          Start over
        </Btn>
      }
      className="flex-col"
    >
      <Card className="h-[474px] justify-between">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] text-fg-2/80">{a.day ? `On ${dayText(a.day, true)} you have` : 'Today you have'}</span>
            <span className="text-[56px] leading-none font-semibold tracking-[-0.05em] tabular-nums text-fg">{usd(a.value)}</span>
          </div>
          <div className="flex gap-9 pt-1">
            <Fact k="Against today" v={<span className={a.diff < 0 ? 'text-rose' : 'text-green'}>{a.diff > 0 ? '+' : ''}{usd(a.diff)}</span>} />
            <Fact k="Comes in by then" v={usd(sum(true))} />
            <Fact k="Bills by then" v={usd(-sum(false))} />
            <button type="button" onClick={() => a.setDay(a.forecast.low)} className="cursor-pointer rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <Fact
                k="Tightest day"
                v={
                  <span className="flex items-center gap-2">
                    {usd(low)}
                    <Tag tone={low < 500 ? 'rose' : low < 1200 ? 'amber' : 'green'}>{dayText(a.forecast.low)}</Tag>
                  </span>
                }
              />
            </button>
          </div>
        </div>
        <AheadChart forecast={a.forecast} day={a.day} onDay={a.setDay} w={1272} h={338} />
      </Card>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr] gap-4">
        <Card i={1} title="What if" sub="The line moves with you" className="justify-between">
          <div className="grid flex-1 grid-cols-2 content-around gap-x-7">
            {ideas.map(([key, title, sub, icon, t]) => (
              <div key={key} className="flex items-center gap-2.5">
                <Token icon={icon} tint={t} size={40} />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-[13px] font-semibold">{title}</span>
                  <span className="truncate text-[12px] text-fg-2/75">{sub}</span>
                </span>
                <Toggle key={String(!!a.what[key])} on={!!a.what[key]} label={title} onChange={(v) => a.setWhat({ ...a.what, [key]: v })} />
              </div>
            ))}
          </div>
        </Card>
        <Card i={2} title={a.day ? `After ${dayText(a.day)}` : 'Next'} sub="Tap one to go there" className="justify-between">
          <div className="grid flex-1 grid-cols-2 grid-rows-2 content-around items-center gap-x-7">
            {near.slice(0, 4).map((m) => (
              <Line
                key={m.name + m.day}
                icon={m.icon}
                tint={m.tint}
                size={40}
                title={m.name}
                sub={dayText(m.day, true)}
                right={<Amount n={m.amount} />}
                onClick={() => a.setDay(m.day)}
              />
            ))}
            {!near.length && <span className="col-span-2 text-center text-[13px] text-fg-2/80">Nothing is planned after this day.</span>}
          </div>
        </Card>
      </div>
    </DesktopShell>
  );
}

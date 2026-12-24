import * as React from 'react';
import { toast } from '@mo-ui-kit/react';
import { BillListIcon, DangerCircleIcon, RepeatIcon, WalletMoneyIcon, DownloadMinimalisticIcon, MagnifierIcon, RestartIcon, UsersGroupRoundedIcon } from '@mo-ui-kit/react/icons';
import { DesktopShell } from '../../components';
import { dayText, kinds, lookOf, payments, usd } from '../../data/money';
import { go } from '../../data/nav';
import { Amount, Token } from '../../parts/bits';
import { DotMatrix, MiniBars, Spikes, noise } from '../../parts/charts';
import { Avatar, Btn, Card, Chips, Field, Hair, KV, Pick, Row, Stat, Tag, Toggle } from '../../parts/ui';

const cols = '40px 1fr 150px 116px 92px 104px';
const filters: Record<string, (p: (typeof payments)[number]) => boolean> = {
  All: () => true,
  'Money in': (p) => p.amount > 0,
  'With people': (p) => !!p.with,
  Subscriptions: (p) => p.kind === 'subs',
};

/** 04 Payments: every payment, with the chosen one open beside the list. */
export default function Payments() {
  const [filter, setFilter] = React.useState('All');
  const [card, setCard] = React.useState('All cards');
  const [text, setText] = React.useState('');
  const [id, setId] = React.useState(5);
  const [moved, setMoved] = React.useState<Record<number, string>>({});
  const list = payments
    .map((p) => ({ ...p, kind: moved[p.id] ?? p.kind }))
    .filter((p) => filters[filter](p) && (card === 'All cards' || p.card === card) && p.name.toLowerCase().includes(text.toLowerCase()));
  const days = [...new Set(list.map((p) => p.day))];
  const p = { ...payments.find((x) => x.id === id)!, kind: moved[id] ?? payments.find((x) => x.id === id)!.kind };
  const look = lookOf(p);
  return (
    <DesktopShell
      active="payments"
      title="Payments"
      sub={`${list.length} since Dec 10`}
      left={<Chips options={Object.keys(filters)} onChange={([f]) => setFilter(f)} />}
      right={
        <>
          <Pick options={['All cards', 'Everyday', 'Shared', 'Online', 'Account']} onChange={setCard} />
          <Btn icon={DownloadMinimalisticIcon} say={`${list.length} payments saved as a CSV file`}>
            Export
          </Btn>
        </>
      }
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="grid h-[104px] shrink-0 grid-cols-4 gap-4">
          <Stat icon={BillListIcon} k="Spent" v="$3,594" sub="in December" tag="−5%">
            <Spikes data={noise(8, 14, 0.3, 0.9)} h={36} className="w-[64px]" />
          </Stat>
          <Stat i={1} icon={WalletMoneyIcon} k="Came in" v="$6,650" sub="2 sources" tag="+$42">
            <MiniBars data={noise(2, 8, 0.4, 0.9)} h={36} className="w-[64px]" />
          </Stat>
          <Stat i={2} icon={UsersGroupRoundedIcon} k="With people" v="$188" sub="not split yet" tag="1 open" tone="amber">
            <DotMatrix data={noise(4, 7, 0.3, 1)} rows={3} />
          </Stat>
          <Stat i={3} icon={RepeatIcon} k="Subscriptions" v="$94" sub="6 a month" tag="2 unused" tone="rose">
            <MiniBars data={[0.4, 0.15, 0.17, 0.05, 0.12, 0.13]} h={36} className="w-[64px]" />
          </Stat>
        </div>
      <Card className="min-h-0 flex-1 gap-2 p-4">
        <Field icon={MagnifierIcon} placeholder="Find a shop, a person or a note" onValue={setText} className="mb-1" />
        <Row cols={cols} head>
          <span />
          <span>Name</span>
          <span>Kind</span>
          <span>Paid with</span>
          <span>Time</span>
          <span className="text-right">Amount</span>
        </Row>
        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto [scrollbar-width:none]">
          {days.map((d) => {
            const here = list.filter((x) => x.day === d);
            return (
              <React.Fragment key={d}>
                <div className="flex shrink-0 items-center justify-between px-3 pt-2.5 pb-1 text-[12px]">
                  <span className="font-semibold">{d === 0 ? 'Today' : d === -1 ? 'Yesterday' : dayText(d, true)}</span>
                  {here.length > 1 && <span className="text-fg-2/75">{usd(here.reduce((a, x) => a + x.amount, 0), true)}</span>}
                </div>
                {here.map((x) => {
                  const l = lookOf(x);
                  return (
                    <Row
                      key={x.id}
                      cols={cols}
                      on={x.id === id}
                      onClick={() => setId(x.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && setId(x.id)}
                      className="h-[50px]"
                    >
                      <Token icon={l.icon} tint={l.tint} size={34} />
                      <span className="flex items-center gap-2 truncate font-semibold">
                        {x.name}
                        {x.pending && <Tag tone="amber">On its way</Tag>}
                      </span>
                      <span className="text-fg-2">{l.label}</span>
                      <span className="text-fg-2">{x.card}</span>
                      <span className="text-fg-2 tabular-nums">{x.time}</span>
                      <Amount n={x.amount} cents />
                    </Row>
                  );
                })}
              </React.Fragment>
            );
          })}
          {!list.length && <span className="m-auto text-[13px] text-fg-2/80">Nothing found. Try a shorter word.</span>}
        </div>
      </Card>
      </div>
      <Card i={1} className="w-[372px] items-stretch" key={id}>
        <div className="flex flex-col items-center gap-2 pt-3 text-center">
          <Token icon={look.icon} tint={look.tint} size={68} />
          <span className="mt-1 text-[15px] font-semibold">{p.name}</span>
          <span className="text-[44px] leading-none font-semibold tracking-[-0.05em]">
            {p.amount > 0 ? '+' : ''}
            {usd(p.amount, true)}
          </span>
          <span className="text-[12px] text-fg-2/80">
            {p.day ? dayText(p.day, true) : 'Today'} at {p.time}
          </span>
        </div>
        {p.note && <div className="rounded-[18px] px-4 py-3 text-center text-[13px] well">{p.note}</div>}
        <Hair />
        <div className="flex flex-col gap-3.5">
          <KV k="Paid with" v={p.card} />
          {p.amount < 0 && (
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-fg-2/80">Kind</span>
              <Pick
                size="sm"
                options={kinds.filter((k) => k.budget).map((k) => k.label)}
                value={look.label}
                onChange={(v) => {
                  setMoved({ ...moved, [id]: kinds.find((k) => k.label === v)!.key });
                  toast(`${p.name} now counts as ${v}`);
                }}
              />
            </div>
          )}
          {p.with && (
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-fg-2/80">With</span>
              <span className="flex items-center gap-2 font-medium">
                <Avatar name={p.with} size={24} />
                {p.with}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-fg-2/80">Count in the budget</span>
            <Toggle label="Count in the budget" />
          </div>
        </div>
        {['food', 'around'].includes(p.kind) && (
        <div className="flex items-center justify-between rounded-[18px] px-4 py-3.5 well">
          <span className="flex flex-col gap-0.5">
            <span className="text-[13px] font-semibold">{usd(Math.abs(p.amount) * 0.72)} on most days</span>
            <span className="text-[12px] text-fg-2/80">The last eight times</span>
          </span>
          <MiniBars data={noise(p.id, 8, 0.4, 0.8)} h={36} className="w-24" />
        </div>
        )}
        <div className="mt-auto flex flex-col gap-2">
          {p.amount < 0 ? (
            <Btn variant="primary" size="lg" icon={UsersGroupRoundedIcon} onClick={() => go('09-split-a-bill')}>
              Split it
            </Btn>
          ) : (
            <Btn variant="primary" size="lg" say="Sent. It arrives in a few seconds">
              Send money
            </Btn>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Btn className="h-11" icon={RestartIcon} say="Paid again with Everyday">
              Pay again
            </Btn>
            <Btn className="h-11" icon={DangerCircleIcon} say="We are looking into it and write back today">
              Something off
            </Btn>
          </div>
        </div>
      </Card>
    </DesktopShell>
  );
}

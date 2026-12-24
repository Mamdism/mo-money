import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import { CopyIcon, PlaneIcon, RestartIcon } from '@mo-ui-kit/react/icons';
import { DesktopShell, Tick } from '../../components';
import { firstName, table, usd } from '../../data/money';
import { Eaters, Receipt, SplitHow, useSplit } from '../../parts/split';
import { Avatar, Btn, Card, Faces, KV } from '../../parts/ui';

/** 11 Split a bill: choose a person, tap what they had, ask everyone at once. */
export default function SplitABill() {
  const s = useSplit();
  const [asked, setAsked] = React.useState(false);
  const back = s.all - s.owes(table[0]) - (s.free * s.all) / s.bill;
  return (
    <DesktopShell
      active="payments"
      title="Split a bill"
      sub="Osteria Nove, Dec 22"
      left={<SplitHow s={s} />}
      right={
        <>
          <Btn icon={RestartIcon} to="04-payments">
            Back to payments
          </Btn>
          <Btn
            icon={CopyIcon}
            onClick={() => {
              void navigator.clipboard?.writeText('example.com/split/osteria-nove').catch(() => {});
              toast('Link to this bill copied');
            }}
          >
            Copy link
          </Btn>
        </>
      }
    >
      <Card className="w-[520px] items-center justify-center overflow-hidden">
        <Receipt s={s} w={456} className="-rotate-1" />
      </Card>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <Card i={1} title="Who had what" sub={s.even ? 'Everybody pays the same' : `Tap a dish for ${s.me === table[0] ? 'yourself' : firstName(s.me)}`}>
          <Eaters s={s} wide />
        </Card>
        <Card i={2} className="flex-1 justify-between">
          <div className="flex items-start justify-between">
            <span className="flex flex-col gap-1.5">
              <span className="text-[13px] text-fg-2/80">You get back</span>
              <span className="text-[56px] leading-none font-semibold tracking-[-0.055em] tabular-nums">{usd(back, true)}</span>
            </span>
            <Faces names={table.slice(1)} size={40} />
          </div>
          <div className="flex h-14 w-full gap-1.5">
            {[...table, ''].map((n, i) => {
              const v = n ? s.owes(n) : (s.free * s.all) / s.bill;
              return (
                <span
                  key={n || 'free'}
                  className={cn('flex min-w-0 items-center justify-center overflow-hidden rounded-[16px] transition-[flex-grow] duration-500 ease-mo', !n && 'border border-dashed border-ink/40')}
                  style={{
                    flexGrow: v,
                    flexBasis: 0,
                    background: n ? `color-mix(in srgb, var(--kit-ink) ${[100, 70, 46, 28][i]}%, transparent)` : undefined,
                  }}
                >
                  {v > 9 && n && <Avatar name={n} size={34} />}
                </span>
              );
            })}
          </div>
          <div className="flex flex-col gap-3">
            {table.slice(1).map((n) => (
              <div key={n} className="flex items-center gap-3">
                <Avatar name={n} size={36} />
                <span className="flex-1 text-[14px] font-medium">{n}</span>
                <span className="text-[14px] font-semibold tabular-nums">{usd(s.owes(n), true)}</span>
                <span className={cn('flex w-[84px] items-center justify-end gap-1.5 text-[12px]', asked ? 'font-semibold text-green' : 'text-fg-2/75')}>
                  {asked && <Tick size={12} />}
                  {asked ? 'Asked' : 'Not asked'}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <KV k={s.free ? 'Still without a name' : 'Every dish has a name'} v={s.free ? usd(s.free) : usd(0)} />
            <Btn
              variant="primary"
              size="lg"
              icon={PlaneIcon}
              className={cn('w-full', s.free && 'opacity-45')}
              disabled={!!s.free}
              onClick={() => {
                setAsked(true);
                toast('Clara, Leo and Amara got their part');
              }}
            >
              {s.free ? 'Give every dish a name first' : asked ? 'Ask again' : 'Ask all three'}
            </Btn>
          </div>
        </Card>
      </div>
    </DesktopShell>
  );
}

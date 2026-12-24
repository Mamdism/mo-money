import * as React from 'react';
import { CupHotIcon, ShareIcon } from '@mo-ui-kit/react/icons';
import { toast } from '@mo-ui-kit/react';
import { CountUp, DesktopShell } from '../../components';
import { goalPhoto } from '../../data/images';
import { MONTHS, usd } from '../../data/money';
import { Caption, Token, hue } from '../../parts/bits';
import { YearDots, dayCost, dayName } from '../../parts/year';
import { Btn, Card, Seg } from '../../parts/ui';

const top: [string, number, string][] = [
  ['Home', 21360, 'blue'],
  ['Food', 9120, 'amber'],
  ['Travel', 5480, 'violet'],
  ['Shopping', 4310, 'rose'],
  ['Getting around', 2190, 'teal'],
];

/** 12 Year in money: 2026 on one page, a dot for every day. */
export default function YearInMoney() {
  const [show, setShow] = React.useState('Everything');
  const [day, setDay] = React.useState<number>();
  return (
    <DesktopShell
      active="year"
      title="Your year in money"
      sub="2026, until today"
      right={
        <Btn
          variant="primary"
          icon={ShareIcon}
          onClick={() => {
            void navigator.clipboard?.writeText('example.com/2026').catch(() => {});
            toast('Link copied. Amounts stay hidden');
          }}
        >
          Share without amounts
        </Btn>
      }
    >
      <div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-[1fr_372px] gap-4">
        <Card className="justify-between">
          <span className="text-[13px] text-fg-2/80">Of every dollar you kept</span>
          <span className="text-[104px] leading-none font-semibold tracking-[-0.07em]">
            <CountUp value="26" />
            <span className="ml-1 text-[36px] tracking-[-0.03em]">cents</span>
          </span>
          <span className="flex gap-[5px]">
            {Array.from({ length: 25 }, (_, i) => (
              <i key={i} className={`h-9 flex-1 rounded-full ${i < 6.5 ? 'bg-ink' : 'bg-ink/14'}`} />
            ))}
          </span>
          <span className="text-[13px] text-fg-2">$20,420 of $78,600. In 2025 it was 19 cents.</span>
        </Card>
        <Card i={1} className="justify-between" title="Where most of it went">
          <div className="flex flex-1 flex-col justify-around pt-1">
            {top.map(([n, v, t], i) => (
              <span key={n} className="flex flex-col gap-1.5">
                <span className="flex justify-between text-[13px]">
                  <span className="font-medium">{n}</span>
                  <b className="font-semibold">{usd(v)}</b>
                </span>
                <span className="h-2.5 overflow-hidden rounded-full track">
                  <i
                    className="mo-grow-x block h-full rounded-full"
                    style={{ '--i': i, width: `${(v / top[0][1]) * 100}%`, background: `linear-gradient(90deg, ${hue(t, 45)}, ${hue(t)})` } as React.CSSProperties}
                  />
                </span>
              </span>
            ))}
          </div>
        </Card>
        <Card i={2} className="justify-between">
          <span className="flex items-center justify-between text-[13px] text-fg-2/80">
            Café Lumen <Token icon={CupHotIcon} tint="amber" size={40} />
          </span>
          <span className="grid grid-cols-[repeat(14,1fr)] gap-[5px]">
            {Array.from({ length: 112 }, (_, i) => (
              <i key={i} className="mo-pop aspect-square rounded-full" style={{ '--i': i / 12, background: hue('amber', 30 + ((i * 37) % 70)) } as React.CSSProperties} />
            ))}
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-[32px] leading-none font-semibold tracking-[-0.04em]">112 coffees</span>
            <span className="text-[13px] text-fg-2">Your most visited place, mostly before nine.</span>
          </span>
        </Card>
        <div className="a-in relative overflow-hidden rounded-3xl shadow-[0_8px_24px_-6px_rgb(64_77_153/0.18)]">
          <img src={goalPhoto('rainy')} alt="" className="absolute inset-0 size-full object-cover" />
          <Caption className="gap-1">
            <span className="text-[20px] font-semibold tracking-[-0.03em]">Nine days in Lagos</span>
            <span className="text-[13px] text-fg-2">Your best spent $1,640, back in June</span>
          </Caption>
        </div>
        <Card
          i={3}
          className="col-span-4 justify-between"
          title="Every day of it"
          sub={day === undefined ? 'A darker dot is a more expensive day' : `${dayName(day)}: ${usd(dayCost(day))}`}
          action={<Seg options={['Everything', 'Weekends', 'Over $150']} value={show} onChange={setShow} label="Days" />}
        >
          <YearDots show={show} at={day} onAt={setDay} />
          <span className="flex justify-between px-1 text-[12px] text-fg-2/75">
            {MONTHS.map((m) => (
              <span key={m} className="flex-1">
                {m}
              </span>
            ))}
          </span>
        </Card>
      </div>
    </DesktopShell>
  );
}

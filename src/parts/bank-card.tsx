import * as React from 'react';
import { cn } from '@mo-ui-kit/react';
import { SnowflakeIcon } from '@mo-ui-kit/react/icons';
import { LogoMark } from '../components/logo';
import { ME } from '../data/nav';

export interface CardLook {
  key: string;
  name: string;
  kind: string;
  number: string;
  exp: string;
  code: string;
  /** Spent with it this month and its limit. */
  spent: number;
  limit: number;
  background: string;
  ink: string;
}
// prettier-ignore
export const cards: CardLook[] = [
  { key: 'Everyday', name: ME, kind: 'Everyday', number: '4821 0077 1852 6340', exp: '09/29', code: '418', spent: 1012, limit: 2000, ink: '#fff',
    background: 'radial-gradient(80% 100% at 100% 0%, #4b4c58 0%, rgb(75 76 88 / 0) 70%), linear-gradient(130deg, #25262d, #0d0d10)' },
  { key: 'Shared', name: 'Mamdism & Clara', kind: 'Shared', number: '4821 0077 9034 1187', exp: '03/28', code: '902', spent: 528, limit: 1200, ink: '#17171c',
    background: 'radial-gradient(70% 100% at 0% 0%, #ffffff 0%, rgb(255 255 255 / 0) 70%), linear-gradient(130deg, #eeeef2, #c9cad3)' },
  { key: 'Online', name: ME, kind: 'Online only', number: '4821 0077 5520 7716', exp: '12/27', code: '066', spent: 274, limit: 400, ink: '#fff',
    background: 'radial-gradient(80% 100% at 0% 100%, #a5a6b2 0%, rgb(165 166 178 / 0) 70%), linear-gradient(130deg, #7d7e8a, #55565f)' },
];

/** Bank card. It leans towards the pointer, shows or hides its numbers and frosts over when frozen. */
export function BankCard({
  card,
  open,
  frozen,
  lean = true,
  w = 320,
  className,
}: {
  card: CardLook;
  /** Shows the whole number. */
  open?: boolean;
  frozen?: boolean;
  lean?: boolean;
  w?: number;
  className?: string;
}) {
  const [at, setAt] = React.useState<[number, number]>([0.5, 0.5]);
  const s = w / 320;
  return (
    <div className={cn('shrink-0', className)} style={{ width: w, perspective: 900 }}>
      <div
        onPointerMove={(e) => {
          if (!lean) return;
          const r = e.currentTarget.getBoundingClientRect();
          setAt([(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]);
        }}
        onPointerLeave={() => setAt([0.5, 0.5])}
        className="relative overflow-hidden transition-transform duration-300 ease-out"
        style={{
          height: w / 1.586,
          borderRadius: 24 * s,
          padding: 20 * s,
          color: card.ink,
          background: card.background,
          transform: `rotateY(${(at[0] - 0.5) * 14}deg) rotateX(${(0.5 - at[1]) * 12}deg)`,
          boxShadow: '0 22px 40px -20px rgb(40 34 80 / 0.55), inset 0 1px 1px rgb(255 255 255 / 0.55), inset 0 0 0 1px rgb(255 255 255 / 0.14)',
        }}
      >
        <span
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(45% 60% at ${at[0] * 100}% ${at[1] * 100}%, rgb(255 255 255 / 0.22), rgb(255 255 255 / 0))` }}
        />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="flex items-center" style={{ gap: 9 * s }}>
              <LogoMark size={28 * s} />
              <span className="font-semibold tracking-[-0.02em]" style={{ fontSize: 15 * s }}>
                {card.kind}
              </span>
            </span>
            <svg width={34 * s} height={27 * s} viewBox="0 0 34 27" fill="none" aria-hidden>
              <rect x="0.5" y="0.5" width="33" height="26" rx="6" fill="#e9d3a0" stroke="#fff" strokeOpacity="0.5" />
              <path d="M0 9h11M0 18h11M23 9h11M23 18h11M11 1v25M23 1v25" stroke="#8c6b2d" strokeOpacity="0.55" />
            </svg>
          </div>
          <div className="flex flex-col" style={{ gap: 10 * s }}>
            <span className="font-medium whitespace-nowrap tabular-nums" style={{ fontSize: 19 * s, letterSpacing: '0.05em' }}>
              {open ? card.number : `••••  ••••  ••••  ${card.number.slice(-4)}`}
            </span>
            <span className="flex justify-between" style={{ fontSize: 12 * s, opacity: 0.82 }}>
              <span>{card.name}</span>
              <span className="tabular-nums">
                {card.exp}
                {open && ` · ${card.code}`}
              </span>
            </span>
          </div>
        </div>
        <span
          aria-hidden={!frozen}
          className={cn(
            'absolute inset-0 flex items-center justify-center transition-opacity duration-500',
            frozen ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
          style={{ background: 'linear-gradient(120deg, rgb(235 244 255 / 0.72), rgb(214 230 255 / 0.5))', backdropFilter: 'blur(7px)' }}
        >
          <span className="flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-[13px] font-semibold text-[#1b2a4a]">
            <SnowflakeIcon size={16} /> Frozen
          </span>
        </span>
      </div>
    </div>
  );
}

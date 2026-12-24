import { noise } from './charts';
import { hue } from './bits';

const START = Date.UTC(2026, 0, 1);
/** Days of 2026 until December 24. */
export const DAYS = 358;
const rough = noise(5, DAYS, 0.1, 0.4);
const date = (d: number) => new Date(START + d * 864e5);
const big: Record<number, number> = { 158: 640, 159: 310, 161: 280, 226: 420, 299: 380, 349: 290, 356: 206 };

export const dayName = (d: number) => date(d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
/** Spent on a day, without the rent. */
export const dayCost = (d: number) => big[d] ?? Math.round(12 + rough[d] ** 2 * (date(d).getUTCDay() % 6 ? 170 : 260));

/** A dot for every day of the year: weeks run from left to right, weekdays from top to bottom. */
export function YearDots({ show, at, onAt }: { show: string; at?: number; onAt: (d?: number) => void }) {
  const first = (date(0).getUTCDay() + 6) % 7;
  return (
    <div data-own-tip className="grid flex-1 grid-flow-col grid-cols-[repeat(53,1fr)] grid-rows-7 content-center justify-items-center gap-y-[7px]" onPointerLeave={() => onAt(undefined)}>
      {Array.from({ length: first }, (_, i) => (
        <span key={`x${i}`} />
      ))}
      {Array.from({ length: 365 }, (_, d) => {
        const cost = d < DAYS ? dayCost(d) : 0;
        const lit = d < DAYS && (show === 'Everything' || (show === 'Weekends' ? date(d).getUTCDay() % 6 === 0 : cost > 150));
        const share = Math.min(1, cost / 260);
        return (
          <span key={d} onPointerEnter={() => d < DAYS && onAt(d)} className="flex size-[24px] items-center justify-center">
            <i
              className="rounded-full transition-[background,transform] duration-300"
              style={{
                width: 12 + share * 11,
                height: 12 + share * 11,
                transform: at === d ? 'scale(1.35)' : undefined,
                background: lit
                  ? `linear-gradient(140deg, ${hue(share > 0.75 ? 'red' : 'violet', 26 + share * 74)}, ${hue(share > 0.75 ? 'amber' : 'blue', 26 + share * 74)})`
                  : hue('ink', 8),
              }}
            />
          </span>
        );
      })}
    </div>
  );
}

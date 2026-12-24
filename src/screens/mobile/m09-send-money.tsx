import { cn } from '@mo-ui-kit/react';
import { BackspaceIcon, PlaneIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell, Tick } from '../../components';
import { accounts, firstName, usd } from '../../data/money';
import { KEYS, people, useSend } from '../../parts/send';
import { Avatar, Btn, focusRing } from '../../parts/ui';

/** m10 Send money: pick a face, type a number, send. */
export default function SendMoney() {
  const s = useSend();
  return (
    <PhoneShell
      back
      title="Send money"
      over={`${usd(accounts.everyday, true)} in Everyday`}
      className="pb-[104px]"
      dock={
        s.sent ? (
          <Btn size="lg" className="h-14 flex-1" onClick={s.again}>
            Send again
          </Btn>
        ) : (
          <Btn variant="primary" size="lg" className={cn('h-14 flex-1', !s.ok && 'opacity-45')} disabled={!s.ok} icon={PlaneIcon} onClick={s.send}>
            {`Send ${usd(s.amount, s.amount % 1 !== 0)} to ${firstName(s.to)}`}
          </Btn>
        )
      }
    >
      <div className="-mx-4 flex shrink-0 gap-3.5 overflow-x-auto px-4 py-1 [scrollbar-width:none]">
        {people.map(([n]) => (
          <button key={n} type="button" aria-pressed={n === s.to} onClick={() => s.setTo(n)} className={cn('flex shrink-0 cursor-pointer flex-col items-center gap-1.5 rounded-2xl', focusRing)}>
            <span className={cn('rounded-full p-[3px] transition-shadow', n === s.to && 'shadow-[0_0_0_2.5px_var(--kit-ink)]')}>
              <Avatar name={n} size={56} />
            </span>
            <span className={cn('text-[12px]', n === s.to ? 'font-semibold text-fg' : 'text-fg-2/80')}>{firstName(n)}</span>
          </button>
        ))}
      </div>
      {s.sent ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <span className="a-in relative">
            <Avatar name={s.to} size={132} />
            <span className="absolute -right-1 -bottom-1 flex size-12 items-center justify-center rounded-full glass-primary" style={{ position: 'absolute' }}>
              <Tick size={22} />
            </span>
          </span>
          <span className="text-[28px] leading-tight font-semibold tracking-[-0.04em]">
            {usd(s.sent, s.sent % 1 !== 0)} is with {firstName(s.to)}
          </span>
          <span className="text-[13px] text-fg-2/80">It took about a second.</span>
        </div>
      ) : (
        <>
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
            <span className="text-[82px] leading-none font-semibold tracking-[-0.065em] tabular-nums">${s.text || '0'}</span>
            <span className={cn('text-[13px]', s.tooMuch ? 'font-medium text-danger' : 'text-fg-2/80')}>
              {s.tooMuch ? 'More than you have in Everyday' : people.find((p) => p[0] === s.to)![1]}
            </span>
          </div>
          <div className="grid shrink-0 grid-cols-3 gap-2">
            {KEYS.map((k) => (
              <button
                key={k}
                type="button"
                aria-label={k === 'back' ? 'Delete' : k}
                onClick={() => s.press(k)}
                className={cn('flex h-[62px] cursor-pointer items-center justify-center rounded-[22px] text-[24px] font-medium transition-transform active:scale-94 glass-compact', focusRing)}
              >
                {k === 'back' ? <BackspaceIcon size={24} /> : k}
              </button>
            ))}
          </div>
        </>
      )}
    </PhoneShell>
  );
}

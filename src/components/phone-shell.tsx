import * as React from 'react';
import { TooltipProvider, cn } from '@mo-ui-kit/react';
import { ArrowLeftIcon } from '@mo-ui-kit/react/icons';
import { TABS, go } from '../data/nav';
import { IconBtn, focusRing } from '../parts/ui';
import { Atmosphere } from './atmosphere';

/** iOS status bar (time, signal, battery). */
export function StatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[54px] text-fg">
      <span className="absolute top-[17px] left-12 text-[17px] font-semibold tracking-[-0.01em]">9:41</span>
      <div className="absolute top-[21px] right-9 flex items-center gap-1.5">
        <div className="flex items-end gap-0.5">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
          ))}
        </div>
        <span className="relative h-3 w-[25px] rounded-[3.5px] border border-current/40">
          <span className="absolute top-[1px] left-[1px] h-2 w-[19px] rounded-[2px] bg-current" />
        </span>
      </div>
    </div>
  );
}

/** Floating glass tab bar from TABS in src/data/nav.ts, with room for one round button beside it. */
export function TabBar({ tab, action }: { tab?: string; action?: React.ReactNode }) {
  return (
    <div className="absolute inset-x-4 bottom-[30px] z-20 flex items-center justify-between gap-3">
      <nav className="flex h-[66px] flex-1 items-center justify-around rounded-[33px] p-1.5 glass-rail">
        {TABS.map(({ key, label, icon: Icon, to }) => {
          const on = key === tab;
          return (
            <button
              key={key}
              type="button"
              onClick={() => go(to)}
              aria-current={on ? 'page' : undefined}
              className={cn(
                'mo-icon-trigger flex h-[54px] max-w-[88px] min-w-[55px] flex-1 cursor-pointer flex-col items-center justify-center gap-[3px] rounded-[27px]',
                on ? 'glass-choice text-fg' : 'text-fg-2/75',
                focusRing,
              )}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          );
        })}
      </nav>
      {action}
    </div>
  );
}

export interface PhoneShellProps {
  tab?: string;
  /** Round button beside the tab bar. */
  action?: React.ReactNode;
  /** Bar pinned to the bottom instead of the tab bar (pay, add to bag). */
  dock?: React.ReactNode;
  title?: React.ReactNode;
  over?: React.ReactNode;
  /** Large title on the left, or a centred title with a back button. */
  back?: boolean;
  right?: React.ReactNode;
  overlay?: React.ReactNode;
  bare?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/** iPhone frame, 393 × 852: status bar, header, scrolling body, then the tab bar or a dock. */
export function PhoneShell({
  tab,
  action,
  dock,
  title,
  over,
  back,
  right,
  overlay,
  bare,
  className,
  children,
}: PhoneShellProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="mo-kit relative isolate mx-auto h-[852px] w-[393px] overflow-hidden font-sans text-fg">
        <Atmosphere />
        <StatusBar />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[62px] backdrop-blur-xl [mask-image:linear-gradient(black_70%,transparent)]" />
        <div
          data-scroll
          className={cn(
            'absolute inset-0 flex flex-col gap-4 overflow-x-hidden overflow-y-auto overscroll-contain px-4 pt-[58px] [scrollbar-width:none]',
            bare ? 'pb-10' : 'pb-[118px]',
            className,
          )}
        >
          {(title || back) &&
            (back ? (
              <header className="flex h-11 shrink-0 items-center justify-between gap-3">
                <IconBtn icon={ArrowLeftIcon} label="Back" size={40} to="back" />
                <div className="flex min-w-0 flex-col items-center">
                  <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg">{title}</span>
                  {over && <span className="text-[11px] text-fg-2/75">{over}</span>}
                </div>
                {right ?? <span className="size-10" />}
              </header>
            ) : (
              <header className="flex shrink-0 items-end justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-0.5">
                  {over && <span className="text-[12px] text-fg-2/80">{over}</span>}
                  <span className="text-[28px] leading-[1.1] font-semibold tracking-[-0.03em] text-fg">{title}</span>
                </div>
                <div className="flex shrink-0 items-center gap-2">{right}</div>
              </header>
            ))}
          {children}
        </div>
        {!bare && <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[150px] phone-fade" />}
        {!bare &&
          (dock ? (
            <div className="absolute inset-x-4 bottom-[30px] z-20 flex items-center gap-2">{dock}</div>
          ) : (
            <TabBar tab={tab} action={action} />
          ))}
        {overlay}
        <div className="pointer-events-none absolute bottom-2 left-1/2 z-50 h-[5px] w-[134px] -translate-x-1/2 rounded-[3px] bg-fg" />
      </div>
    </TooltipProvider>
  );
}

/** Bottom sheet over a dimmed screen. */
export function Sheet({
  title,
  height,
  children,
  onClose,
}: {
  title?: React.ReactNode;
  height?: number;
  children: React.ReactNode;
  onClose?: () => void;
}) {
  const close = onClose ?? (() => go('back'));
  return (
    <>
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className="a-fade absolute inset-0 z-30 scrim"
        style={{ position: 'absolute' }}
      />
      <div
        className="a-sheet absolute inset-x-0 bottom-0 z-40 flex flex-col gap-4 rounded-t-[36px] px-5 pt-3 pb-10 glass-popover"
        style={{ position: 'absolute', height }}
      >
        <span className="mx-auto h-1 w-9 shrink-0 rounded-full bg-ink/20" />
        {title && <span className="text-[20px] font-semibold tracking-[-0.02em] text-fg">{title}</span>}
        {children}
      </div>
    </>
  );
}

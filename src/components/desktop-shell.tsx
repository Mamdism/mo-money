import * as React from 'react';
import { Tooltip, TooltipProvider, cn } from '@mo-ui-kit/react';
import { AltArrowDownIcon, BellIcon, MagnifierIcon, type MoIcon } from '@mo-ui-kit/react/icons';
import { ME, RAIL, SEARCH, SETTINGS, go } from '../data/nav';
import { Avatar, IconBtn, focusRing } from '../parts/ui';
import { Atmosphere } from './atmosphere';
import { Logo } from './logo';

function NavButton({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: MoIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Tooltip content={label} side="right">
      <button
        type="button"
        aria-label={label}
        aria-current={active ? 'page' : undefined}
        onClick={onClick}
        className={cn(
          'mo-icon-trigger flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors',
          active ? 'glass-choice text-fg' : 'text-fg-3/82 hover:bg-white/50 dark:hover:bg-white/8',
          focusRing,
        )}
      >
        <Icon size={20} />
      </button>
    </Tooltip>
  );
}

/** Navigation rail, filled from RAIL in src/data/nav.ts. */
export function Rail({ active }: { active?: string }) {
  return (
    <nav className="relative flex h-full w-15 shrink-0 flex-col items-center">
      <button
        type="button"
        aria-label="Home"
        onClick={() => go(RAIL[0].to)}
        className={cn('mt-[7px] cursor-pointer rounded-2xl', focusRing)}
      >
        <Logo size={39} />
      </button>
      <div className="mt-6 flex w-15 flex-col items-center gap-1.5 rounded-[32px] py-2 glass-rail glass-deep">
        {RAIL.map((n) => (
          <NavButton key={n.key} icon={n.icon} label={n.label} active={active === n.key} onClick={() => go(n.to)} />
        ))}
      </div>
      <div className="mt-auto flex w-15 flex-col items-center gap-2 rounded-[32px] pt-[7px] pb-[8px] glass-rail glass-deep">
        <NavButton
          icon={SETTINGS.icon}
          label={SETTINGS.label}
          active={active === SETTINGS.key}
          onClick={() => go(SETTINGS.to)}
        />
        <Avatar name={ME} size={34} />
      </div>
    </nav>
  );
}

export interface DesktopShellProps {
  active?: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  /** Row under the title: tabs on the left, buttons on the right. */
  left?: React.ReactNode;
  right?: React.ReactNode;
  overlay?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** Desktop page, 1440 × 900: glass rail, title, search and account, then the page body. */
export function DesktopShell({ active, title, sub, left, right, overlay, className, children }: DesktopShellProps) {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="mo-kit relative isolate flex h-dvh min-h-[900px] w-full min-w-[1440px] gap-7 overflow-hidden py-5 pr-6 pl-4 font-sans text-fg">
        <Atmosphere />
        <Rail active={active} />
        <main className="flex min-w-0 flex-1 flex-col gap-4 pt-[2px] pb-3">
          <header className="flex h-[38px] shrink-0 items-center justify-between gap-6">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <span className="shrink-0 text-[24px] font-semibold tracking-[-0.025em] whitespace-nowrap text-fg">{title}</span>
              <span className="truncate text-[13px] text-fg-2/83">{sub}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {SEARCH && (
                <button
                  type="button"
                  onClick={() => go(SEARCH)}
                  className={cn('flex h-[38px] w-70 cursor-pointer items-center gap-2 rounded-full px-3.5 glass-field', focusRing)}
                >
                  <MagnifierIcon size={15} className="shrink-0 text-fg-2/80" />
                  <span className="flex-1 text-left text-[13px] text-fg-2/62">Search</span>
                  <span className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-fg-2/80 well">⌘K</span>
                </button>
              )}
              <IconBtn icon={BellIcon} label="Notifications" dot say="You are all caught up" />
              <button
                type="button"
                onClick={() => go(SETTINGS.to)}
                className={cn('flex h-[38px] cursor-pointer items-center gap-2 rounded-full pr-3 pl-1.5 glass-button', focusRing)}
              >
                <Avatar name={ME} size={26} />
                <span className="text-[13px] font-semibold text-fg">{ME}</span>
                <AltArrowDownIcon size={14} />
              </button>
            </div>
          </header>
          {(left || right) && (
            <div className="relative z-20 flex h-9 shrink-0 items-center justify-between gap-4">
              <div className="flex items-center gap-2">{left}</div>
              <div className="flex items-center gap-2">{right}</div>
            </div>
          )}
          <div className={cn('flex min-h-0 flex-1 gap-4', className)}>{children}</div>
        </main>
        {overlay}
      </div>
    </TooltipProvider>
  );
}

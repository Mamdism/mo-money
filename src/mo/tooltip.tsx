import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
/* ——— Tooltip ——— */
export const TooltipProvider = TooltipPrimitive.Provider;

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Keyboard shortcut shown next to the text. */
  shortcut?: string;
  delay?: number;
}

export function Tooltip({ content, children, side = 'top', shortcut, delay = 250 }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={8}
            className="z-50 flex items-center gap-2 rounded-[10px] bg-[rgb(18_18_20/0.88)] px-2.5 py-1.5 font-mo text-[12.5px] font-medium text-white shadow-mo-sm backdrop-blur-md data-[state=delayed-open]:animate-[mo-in_0.18s_var(--mo-ease)]"
          >
            {content}
            {shortcut && <span className="rounded-[5px] bg-white/15 px-1.5 text-[11px] text-white/80">{shortcut}</span>}
            <TooltipPrimitive.Arrow className="fill-[rgb(18_18_20/0.88)]" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

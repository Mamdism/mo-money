import { cn } from '@mo-ui-kit/react';
import light from '../assets/atmosphere-light.jpg';

/** Pastel backdrop behind the glass (light) / deep night glow (dark). Fills its positioned parent. */
export function Atmosphere({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}>
      <img src={light} alt="" className="size-full object-cover dark:hidden" />
      <div className="hidden size-full atmosphere-dark dark:block" />
    </div>
  );
}

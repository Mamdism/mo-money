import * as React from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from './cn';

const useId = React.useId;

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: 'sm' | 'md';
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, description, size = 'md', className, id, ...props },
  ref,
) {
  const auto = useId();
  const sid = id ?? auto;
  const sw = (
    <SwitchPrimitive.Root
      ref={ref}
      id={sid}
      className={cn(
        'mo-focus relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-[rgb(18_18_20/0.12)] transition-colors duration-300 data-[state=checked]:bg-mo-primary disabled:opacity-45',
        size === 'md' ? 'h-[26px] w-11' : 'h-5 w-9',
        !label && className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'block rounded-full bg-mo-knob shadow-[0_2px_6px_rgb(0_0_0/0.2)] transition-transform duration-[350ms] ease-mo',
          size === 'md'
            ? 'size-5 translate-x-[3px] data-[state=checked]:translate-x-[21px]'
            : 'size-4 translate-x-0.5 data-[state=checked]:translate-x-[18px]',
        )}
      />
    </SwitchPrimitive.Root>
  );
  if (!label) return sw;
  return (
    <div className={cn('flex items-center justify-between gap-4 font-mo', className)}>
      <label htmlFor={sid} className="cursor-pointer select-none">
        <span className="block text-[14px] text-mo-fg">{label}</span>
        {description && <span className="mt-0.5 block text-[12.5px] text-mo-fg-3">{description}</span>}
      </label>
      {sw}
    </div>
  );
});

import * as React from 'react';

export type IconAnimation =
  | 'ring' | 'spin' | 'wiggle' | 'bounce' | 'rise' | 'nudge' | 'nudge-left' | 'fly'
  | 'pop' | 'beat' | 'shake' | 'tilt' | 'blink' | 'float' | 'flip' | 'draw' | 'parts' | 'none';

export type IconTrigger = 'hover' | 'loop' | 'mount' | 'none';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'ref'> {
  /** Pixel size (width and height). Default 20. */
  size?: number | string;
  /** Stroke width of the Linear icon. Default 1.5. */
  strokeWidth?: number;
  /** Which animation plays. Defaults to the one picked for this icon (bell rings, a toggle slides its knob…). `parts` moves only a piece of the icon, on icons that have one. */
  animation?: IconAnimation;
  /** When it plays. `hover` also fires when a parent with `.mo-icon-trigger` is hovered (all Mo buttons are). */
  trigger?: IconTrigger;
  /** Play the animation now (controlled). Useful for success states or notifications. */
  active?: boolean;
  /** Accessible label. Without it the icon is decorative (aria-hidden). */
  label?: string;
}

export type MoIcon = React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>> & {
  iconName: string;
  defaultAnimation: IconAnimation;
};

export function createIcon(name: string, body: string, defaultAnimation: string): MoIcon {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 20, strokeWidth, animation, trigger = 'hover', active, label, className, style, ...rest },
    ref,
  ) {
    const anim = animation ?? (defaultAnimation as IconAnimation);
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className ? `mo-icon ${className}` : 'mo-icon'}
        data-icon={name}
        data-anim={anim === 'none' ? undefined : anim}
        data-trigger={anim === 'none' ? 'none' : trigger}
        data-active={active ? 'true' : undefined}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        style={style}
        {...rest}
      >
        <g className="mo-icon-g" dangerouslySetInnerHTML={{ __html: strokeWidth ? body.replace(/stroke-width="[\d.]+"/g, `stroke-width="${strokeWidth}"`) : body }} />
      </svg>
    );
  }) as MoIcon;
  Icon.displayName = name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()) + 'Icon';
  Icon.iconName = name;
  Icon.defaultAnimation = defaultAnimation as IconAnimation;
  return Icon;
}

import * as React from 'react';
import { Switch, cn, toast } from '@mo-ui-kit/react';
import { AddCircleIcon, AltArrowDownIcon, HeartIcon, MinusCircleIcon, StarIcon, type MoIcon } from '@mo-ui-kit/react/icons';
import { face } from '../data/images';
import { go } from '../data/nav';
import { Tick } from '../components/motion';

export const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white/60 dark:focus-visible:ring-offset-black/60';

/* ------------------------------------------------------------------ surfaces */

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  sub?: React.ReactNode;
  action?: React.ReactNode;
  /** Stagger order of the entrance. */
  i?: number;
}

/** Glass card with an optional header row. */
export function Card({ title, sub, action, i, className, children, style, ...rest }: CardProps) {
  return (
    <div
      className={cn('a-in relative flex min-w-0 flex-col gap-3.5 rounded-3xl p-5 glass-card', className)}
      style={{ '--i': i ?? 0, ...style } as React.CSSProperties}
      {...rest}
    >
      {(title || action) && (
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="truncate text-[15px] font-semibold tracking-[-0.01em] text-fg">{title}</span>
            {sub && <span className="shrink-0 text-[12px] text-fg-2/70">{sub}</span>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export const Hair = ({ className }: { className?: string }) => <div className={cn('h-px w-full shrink-0 hair', className)} />;

/* ------------------------------------------------------------------- buttons */

export interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'glass' | 'primary' | 'plain' | 'well';
  size?: 'sm' | 'md' | 'lg';
  icon?: MoIcon;
  after?: MoIcon;
  /** Screen to open. */
  to?: string;
  /** Short confirmation shown in a toast. */
  say?: string;
}

export function Btn({
  variant = 'glass',
  size = 'md',
  icon: Icon,
  after: After,
  to,
  say,
  className,
  children,
  onClick,
  ...rest
}: BtnProps) {
  const s = {
    sm: 'h-8 px-3 gap-1.5 text-[12px]',
    md: 'h-9 px-3.5 gap-1.5 text-[13px]',
    lg: 'h-12 px-5 gap-2 text-[14px]',
  }[size];
  const ic = { sm: 13, md: 15, lg: 18 }[size];
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        if (say) toast(say);
        if (to) go(to);
      }}
      className={cn(
        'mo-icon-trigger inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium whitespace-nowrap transition-transform duration-300 ease-mo active:scale-[.97]',
        variant === 'glass' && 'glass-button text-fg',
        variant === 'primary' && 'glass-primary font-semibold',
        variant === 'plain' && 'text-fg hover:bg-ink/5',
        variant === 'well' && 'well text-fg',
        s,
        focusRing,
        className,
      )}
      {...rest}
    >
      {Icon && <Icon size={ic} className="shrink-0" />}
      {children && <span>{children}</span>}
      {After && <After size={ic} className="shrink-0" />}
    </button>
  );
}

export interface IconBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: MoIcon;
  label: string;
  size?: number;
  variant?: 'glass' | 'primary' | 'well' | 'plain';
  to?: string;
  say?: string;
  dot?: boolean;
}

export function IconBtn({
  icon: Icon,
  label,
  size = 38,
  variant = 'glass',
  to,
  say,
  dot,
  className,
  onClick,
  ...rest
}: IconBtnProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        onClick?.(e);
        if (say) toast(say);
        if (to) go(to);
      }}
      className={cn(
        'mo-icon-trigger relative flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 ease-mo active:scale-90',
        variant === 'glass' && 'glass-button text-fg',
        variant === 'primary' && 'glass-primary',
        variant === 'well' && 'well text-fg',
        variant === 'plain' && 'text-fg-2 hover:bg-ink/6',
        focusRing,
        className,
      )}
      style={{ width: size, height: size }}
      {...rest}
    >
      <Icon size={Math.round(size * 0.44)} />
      {dot && (
        <span className="absolute top-[22%] right-[24%] size-[7px] rounded-full border-[1.5px] border-white bg-danger dark:border-white/20" />
      )}
    </button>
  );
}

/** Rounded square that holds an icon. */
export function Tile({ icon: Icon, size = 34, className }: { icon: MoIcon; size?: number; className?: string }) {
  return (
    <span
      className={cn('flex shrink-0 items-center justify-center text-fg well', className)}
      style={{ width: size, height: size, borderRadius: size * 0.32 }}
    >
      <Icon size={Math.round(size * 0.5)} />
    </span>
  );
}

/* ---------------------------------------------------------------------- text */

const tones = {
  green: 'bg-green-soft text-green',
  rose: 'bg-rose-soft text-rose',
  amber: 'bg-amber-soft text-amber',
  violet: 'bg-violet-soft text-violet',
  blue: 'bg-blue-soft text-blue',
  gray: 'well text-fg-2',
  ink: 'inkpad',
};
export type Tone = keyof typeof tones;

export function Tag({
  tone = 'gray',
  dot,
  icon: Icon,
  className,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  icon?: MoIcon;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex h-[22px] w-fit shrink-0 items-center gap-1 rounded-full px-2 text-[11px] font-semibold tracking-normal whitespace-nowrap',
        tones[tone],
        className,
      )}
    >
      {dot && <span className="size-[5px] shrink-0 rounded-full bg-current" />}
      {Icon && <Icon size={12} className="shrink-0" />}
      <span>{children}</span>
    </span>
  );
}

/** One tone per status word. Add the words of your kit here. */
export const statusTone: Record<string, Tone> = {
  Paid: 'green',
  Delivered: 'green',
  Active: 'green',
  Fulfilled: 'green',
  Published: 'green',
  'In stock': 'green',
  Approved: 'green',
  Recovered: 'green',
  Live: 'green',
  VIP: 'violet',
  Pending: 'amber',
  Packing: 'amber',
  'Low stock': 'amber',
  Review: 'amber',
  Unfulfilled: 'amber',
  Scheduled: 'blue',
  Waiting: 'amber',
  Returning: 'amber',
  Shipped: 'blue',
  'In transit': 'blue',
  New: 'blue',
  Emailed: 'blue',
  Inspecting: 'blue',
  Refunded: 'gray',
  Draft: 'gray',
  Ended: 'gray',
  Closed: 'gray',
  Failed: 'rose',
  'Sold out': 'rose',
  Late: 'rose',
  Rejected: 'rose',
  Returned: 'rose',
  'At risk': 'rose',
};
export const Status = ({ children }: { children: string }) => (
  <Tag tone={statusTone[children] ?? 'gray'} dot>
    {children}
  </Tag>
);

export function KV({
  k,
  v,
  strong,
  className,
}: {
  k: React.ReactNode;
  v: React.ReactNode;
  strong?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('flex shrink-0 items-center justify-between gap-4', className)}>
      <span className={cn('text-[13px]', strong ? 'font-semibold text-fg' : 'text-fg-2/80')}>{k}</span>
      <span
        className={cn('text-right text-[13px] text-fg', strong ? 'text-[17px] font-semibold tracking-[-0.02em]' : 'font-medium')}
      >
        {v}
      </span>
    </div>
  );
}

export function Stars({ value, size = 12, className }: { value: number; size?: number; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-[2px] text-ink', className)} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} data-star width={size} height={size} viewBox="0 0 12 12" aria-hidden>
          <path
            d="M6 .9 7.5 4.1 11 4.6 8.5 7.1 9.1 10.6 6 8.9 2.9 10.6 3.5 7.1 1 4.6 4.5 4.1Z"
            fill="currentColor"
            opacity={n <= Math.round(value) ? 1 : 0.18}
          />
        </svg>
      ))}
    </span>
  );
}

/** Amount with one less and one more. */
export function Qty({ value = 1, onChange }: { value?: number; onChange?: (n: number) => void }) {
  const [n, setN] = React.useState(value);
  const put = (v: number) => {
    setN(Math.max(1, v));
    onChange?.(Math.max(1, v));
  };
  return (
    <div className="flex h-8 shrink-0 items-center gap-0.5 rounded-full px-1 glass-field">
      <button
        type="button"
        aria-label="One less"
        onClick={() => put(n - 1)}
        className={cn('flex size-6 cursor-pointer items-center justify-center rounded-full text-fg-2 active:scale-85', focusRing)}
      >
        <MinusCircleIcon size={15} />
      </button>
      <span key={n} className="a-bump w-5 text-center text-[13px] font-semibold text-fg">
        {n}
      </span>
      <button
        type="button"
        aria-label="One more"
        onClick={() => put(n + 1)}
        className={cn('flex size-6 cursor-pointer items-center justify-center rounded-full text-fg-2 active:scale-85', focusRing)}
      >
        <AddCircleIcon size={15} />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------- people */

export const Avatar = ({ name, size = 32, className }: { name: string; size?: number; className?: string }) =>
  face(name) ? (
    <img
      src={face(name)}
      alt={name}
      className={cn('shrink-0 rounded-full border-[1.5px] border-white/90 object-cover dark:border-white/15', className)}
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className={cn('flex shrink-0 items-center justify-center rounded-full font-semibold text-fg-2 well', className)}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {name
        .split(' ')
        .map((w) => w[0])
        .join('')}
    </span>
  );

export const Faces = ({ names, size = 26 }: { names: string[]; size?: number }) => (
  <div className="flex shrink-0 items-center">
    {names.map((n, i) => (
      <Avatar key={n} name={n} size={size} className={i ? '-ml-2' : ''} />
    ))}
  </div>
);

export function PersonRow({
  name,
  sub,
  right,
  size = 36,
  onClick,
  className,
}: {
  name: string;
  sub?: React.ReactNode;
  right?: React.ReactNode;
  size?: number;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <div onClick={onClick} className={cn('flex shrink-0 items-center gap-2.5', onClick && 'cursor-pointer', className)}>
      <Avatar name={name} size={size} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-[13px] font-semibold text-fg">{name}</span>
        {sub && <span className="truncate text-[12px] text-fg-2/75">{sub}</span>}
      </div>
      {right}
    </div>
  );
}

/* ------------------------------------------------------------------ controls */

/** Segmented control. The glass pill slides to the selected option; arrow keys work too. */
export function Seg({
  options,
  value,
  onChange,
  label = 'View',
  block,
  className,
}: {
  options: string[];
  value?: string;
  onChange?: (v: string) => void;
  label?: string;
  block?: boolean;
  className?: string;
}) {
  const [own, setOwn] = React.useState(value ?? options[0]);
  const now = onChange && value !== undefined ? value : own;
  const row = React.useRef<HTMLDivElement>(null);
  const [pill, setPill] = React.useState<{ left: number; width: number } | null>(null);
  React.useLayoutEffect(() => {
    const el = row.current?.querySelector<HTMLElement>('[aria-checked="true"]');
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [now]);
  const put = (v: string) => {
    setOwn(v);
    onChange?.(v);
  };
  return (
    <div
      ref={row}
      role="radiogroup"
      aria-label={label}
      onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (options.indexOf(now) + step + options.length) % options.length;
        put(options[next]);
        row.current?.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
      }}
      className={cn('relative flex h-9 shrink-0 items-center gap-0.5 rounded-full p-[3px] glass-field', className)}
    >
      {pill && (
        <span
          aria-hidden
          data-pill
          className="absolute top-[3px] h-[30px] rounded-full transition-[left,width] duration-350 ease-mo glass-choice"
          style={{ ...pill, position: 'absolute' }}
        />
      )}
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === now}
          tabIndex={o === now ? 0 : -1}
          onClick={() => put(o)}
          className={cn(
            'relative flex h-[30px] shrink-0 cursor-pointer items-center justify-center rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-colors',
            block && 'flex-1 px-1',
            o === now ? 'text-fg' : 'text-fg-3/75 hover:text-fg',
            focusRing,
          )}
        >
          <span>{o}</span>
        </button>
      ))}
    </div>
  );
}

/** Filter chips. `multi` lets several stay on. */
export function Chips({
  options,
  value,
  onChange,
  multi,
  className,
}: {
  options: (string | [string, string | number])[];
  value?: string[];
  onChange?: (v: string[]) => void;
  multi?: boolean;
  className?: string;
}) {
  const name = (o: string | [string, string | number]) => (Array.isArray(o) ? o[0] : o);
  const [on, setOn] = React.useState<string[]>(value ?? [name(options[0])]);
  return (
    <div className={cn('flex shrink-0 items-center gap-1.5', className)}>
      {options.map((o) => {
        const k = name(o);
        const sel = on.includes(k);
        return (
          <button
            key={k}
            type="button"
            aria-pressed={sel}
            onClick={() => {
              const next = multi ? (sel ? on.filter((x) => x !== k) : [...on, k]) : [k];
              setOn(next);
              onChange?.(next);
            }}
            className={cn(
              'flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[12px] font-medium whitespace-nowrap transition-transform active:scale-95',
              sel ? 'glass-primary' : 'glass-compact text-fg',
              focusRing,
            )}
          >
            <span>{k}</span>
            {Array.isArray(o) && <span className={sel ? 'opacity-60' : 'text-fg-2/60'}>{o[1]}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** Button that opens a list of options and shows the picked one. */
export function Pick({
  options,
  value,
  icon: Icon,
  onChange,
  size = 'md',
  align = 'right',
  field,
  className,
}: {
  options: string[];
  value?: string;
  icon?: MoIcon;
  onChange?: (v: string) => void;
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'right';
  field?: boolean;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [now, setNow] = React.useState(value ?? options[0]);
  const box = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', off);
    return () => document.removeEventListener('pointerdown', off);
  }, [open]);
  return (
    <div
      ref={box}
      className={cn('relative shrink-0', open && 'z-40', className)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex w-full cursor-pointer items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-fg',
          field ? 'rounded-[19px] px-4 glass-field' : 'rounded-full px-3 glass-button',
          { sm: 'h-8', md: 'h-9', lg: 'h-11' }[size],
          focusRing,
        )}
      >
        {Icon && <Icon size={14} className="shrink-0" />}
        <span className={field ? 'flex-1 text-left' : ''}>{now}</span>
        <AltArrowDownIcon size={12} className={cn('shrink-0 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div
          role="listbox"
          className={cn(
            'a-fade absolute top-full z-40 mt-2 flex min-w-full flex-col rounded-[20px] p-1.5 glass-popover',
            align === 'right' ? 'right-0' : 'left-0',
          )}
          style={{ position: 'absolute' }}
        >
          {options.map((o) => (
            <button
              key={o}
              type="button"
              role="option"
              aria-selected={o === now}
              onClick={() => {
                setNow(o);
                setOpen(false);
                onChange?.(o);
              }}
              className="flex h-9 cursor-pointer items-center justify-between gap-6 rounded-[14px] px-3 text-left text-[13px] font-medium whitespace-nowrap text-fg hover:bg-ink/6"
            >
              <span>{o}</span>
              {o === now && <Tick size={12} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Check({
  on: init = false,
  onChange,
  label,
  size = 18,
  round,
}: {
  on?: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
  size?: number;
  round?: boolean;
}) {
  const [on, setOn] = React.useState(init);
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={label ?? 'Select'}
      onClick={(e) => {
        e.stopPropagation();
        setOn(!on);
        onChange?.(!on);
      }}
      className={cn(
        'flex shrink-0 cursor-pointer items-center justify-center transition-transform active:scale-85',
        on ? 'glass-primary' : 'glass-field',
        focusRing,
      )}
      style={{ width: size, height: size, borderRadius: round ? size : size * 0.34 }}
    >
      {on && <Tick size={Math.round(size * 0.66)} />}
    </button>
  );
}

export function Toggle({ on = true, label, onChange }: { on?: boolean; label: string; onChange?: (v: boolean) => void }) {
  return <Switch size="sm" defaultChecked={on} aria-label={label} onCheckedChange={onChange} />;
}

export function SwitchRow({ title, sub, on, icon }: { title: string; sub?: string; on?: boolean; icon?: MoIcon }) {
  return (
    <div className="flex shrink-0 items-center gap-3">
      {icon && <Tile icon={icon} />}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[13px] font-medium text-fg">{title}</span>
        {sub && <span className="truncate text-[12px] text-fg-2/70">{sub}</span>}
      </div>
      <Toggle on={on} label={title} />
    </div>
  );
}

/** Text field with an optional label, icon and something on the right. */
export function Field({
  label,
  value,
  placeholder,
  icon: Icon,
  right,
  area,
  type = 'text',
  onValue,
  className,
}: {
  label?: string;
  value?: string;
  placeholder?: string;
  icon?: MoIcon;
  right?: React.ReactNode;
  area?: number;
  type?: string;
  onValue?: (v: string) => void;
  className?: string;
}) {
  const cls =
    'min-w-0 flex-1 bg-transparent text-[13px] font-medium text-fg outline-none placeholder:font-normal placeholder:text-fg-2/55';
  return (
    <label className={cn('flex min-w-0 shrink-0 flex-col gap-1.5', className)}>
      {label && <span className="text-[12px] font-medium text-fg-2/80">{label}</span>}
      <span
        className={cn(
          'flex items-center gap-2 rounded-[19px] px-4 glass-field focus-within:ring-2 focus-within:ring-primary/60',
          !area && 'h-11',
        )}
      >
        {Icon && <Icon size={16} className="shrink-0 text-fg-2/75" />}
        {area ? (
          <textarea
            rows={area}
            defaultValue={value}
            placeholder={placeholder}
            onChange={(e) => onValue?.(e.target.value)}
            className={cn(cls, 'resize-none py-3 leading-[1.5]')}
          />
        ) : (
          <input
            type={type}
            defaultValue={value}
            placeholder={placeholder}
            onChange={(e) => onValue?.(e.target.value)}
            className={cls}
          />
        )}
        {right}
      </span>
    </label>
  );
}

/** Line of a table. `cols` is a CSS grid template shared by the head and every row. */
export function Row({
  cols,
  head,
  on,
  className,
  children,
  ...rest
}: { cols: string; head?: boolean; on?: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'grid shrink-0 items-center gap-3 px-3',
        head
          ? 'h-8 text-[12px] text-fg-2/65'
          : 'rounded-2xl text-[13px] text-fg transition-colors hover:bg-white/45 dark:hover:bg-white/5',
        rest.onClick && 'cursor-pointer',
        on && 'glass-choice',
        className,
      )}
      style={{ gridTemplateColumns: cols }}
      {...rest}
    >
      {children}
    </div>
  );
}

/** The key/value block with a small label above a number. */
export const Fact = ({ k, v, sub, className }: { k: string; v: React.ReactNode; sub?: React.ReactNode; className?: string }) => (
  <div className={cn('flex min-w-0 flex-col gap-1', className)}>
    <span className="truncate text-[12px] text-fg-2/70">{k}</span>
    <span className="text-[16px] font-semibold tracking-[-0.02em] whitespace-nowrap text-fg">{v}</span>
    {sub && <span className="truncate text-[11px] text-fg-2/70">{sub}</span>}
  </div>
);

/** Small card for one number: a line icon, a change, the number and a tiny chart beside it. */
export function Stat({
  icon,
  k,
  v,
  sub,
  tag,
  tone = 'green',
  to,
  i,
  children,
}: {
  icon: MoIcon;
  k: string;
  v: React.ReactNode;
  sub?: React.ReactNode;
  tag?: string;
  tone?: Tone;
  to?: string;
  i?: number;
  /** The tiny chart. */
  children?: React.ReactNode;
}) {
  return (
    <Card
      i={i}
      className={cn('justify-between gap-2 p-4', to && 'cursor-pointer')}
      {...(to ? { role: 'button', tabIndex: 0, onClick: () => go(to), onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && go(to) } : {})}
    >
      <span className="flex items-center gap-2">
        <Tile icon={icon} size={26} />
        <span className="min-w-0 flex-1 truncate text-[12px] text-fg-2">{k}</span>
        {tag && <Tag tone={tone}>{tag}</Tag>}
      </span>
      <span className="flex items-end justify-between gap-3">
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-[25px] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap text-fg">{v}</span>
          {sub && <span className="truncate text-[11px] text-fg-2/75">{sub}</span>}
        </span>
        {children}
      </span>
    </Card>
  );
}

import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import { EyeClosedIcon, EyeIcon, SnowflakeIcon } from '@mo-ui-kit/react/icons';
import { BankCard, cards } from '../parts/bank-card';
import { Btn, Card, focusRing } from '../parts/ui';

/** Bank card that leans to the pointer, shows its number, freezes and comes in three looks. */
export default function BankCardBlock() {
  const [at, setAt] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [frozen, setFrozen] = React.useState(false);
  return (
    <Card className="w-[380px] gap-4">
      <BankCard card={cards[at]} w={340} open={open} frozen={frozen} />
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {cards.map((c, i) => (
            <button
              key={c.key}
              type="button"
              aria-label={c.kind}
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={cn('size-8 cursor-pointer rounded-full border-2 border-white transition-shadow dark:border-white/20', i === at && 'shadow-[0_0_0_2px_var(--kit-ink)]', focusRing)}
              style={{ background: c.background }}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Btn icon={open ? EyeClosedIcon : EyeIcon} onClick={() => setOpen(!open)}>
            {open ? 'Hide' : 'Show'}
          </Btn>
          <Btn
            icon={SnowflakeIcon}
            variant={frozen ? 'primary' : 'glass'}
            onClick={() => {
              setFrozen(!frozen);
              toast(frozen ? 'The card works again' : 'Frozen. Nobody can pay with it');
            }}
          >
            {frozen ? 'Unfreeze' : 'Freeze'}
          </Btn>
        </div>
      </div>
    </Card>
  );
}

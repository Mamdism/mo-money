import * as React from 'react';
import { cn, toast } from '@mo-ui-kit/react';
import { PlaneIcon } from '@mo-ui-kit/react/icons';
import { PhoneShell } from '../../components';
import { table, usd } from '../../data/money';
import { Eaters, Receipt, SplitHow, useSplit } from '../../parts/split';
import { Btn } from '../../parts/ui';

/** m11 Split a bill: choose a face, tap the dishes on the receipt. */
export default function SplitABill() {
  const s = useSplit();
  const [asked, setAsked] = React.useState(false);
  const back = s.all - s.owes(table[0]);
  return (
    <PhoneShell
      back
      title="Split a bill"
      over="Osteria Nove"
      dock={
        <Btn
          variant="primary"
          size="lg"
          className={cn('h-14 flex-1', s.free && 'opacity-60')}
          disabled={!!s.free}
          icon={s.free ? undefined : PlaneIcon}
          onClick={() => {
            setAsked(true);
            toast('Clara, Leo and Amara got their part');
          }}
        >
          {s.free ? `${usd(s.free)} has no name yet` : asked ? 'Ask again' : `Ask for ${usd(back, true)}`}
        </Btn>
      }
    >
      <SplitHow s={s} block />
      <Eaters s={s} />
      <Receipt s={s} w={345} className="mx-auto rotate-[0.6deg]" />
    </PhoneShell>
  );
}

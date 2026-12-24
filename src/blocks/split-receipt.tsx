import { Eaters, Receipt, SplitHow, useSplit } from '../parts/split';

/** Choose a person and tap what they had. The amounts follow, with the tip shared fairly. */
export default function SplitReceipt() {
  const s = useSplit();
  return (
    <div className="flex w-[380px] flex-col gap-4">
      <SplitHow s={s} block />
      <Eaters s={s} />
      <Receipt s={s} w={380} />
    </div>
  );
}

import { spentAll, spending, usd } from '../data/money';
import { Tube, useBudgets } from '../parts/tubes';
import { Card } from '../parts/ui';

const four = spending.slice(1, 5);

/** Budgets as glass tubes. Drag a lid up or down. */
export default function BudgetTubes() {
  const b = useBudgets();
  return (
    <Card title="Budgets" className="w-[440px]" action={<span className="text-[13px] text-fg-2">{usd(b.all - spentAll)} free</span>}>
      <div className="flex justify-between pt-1">
        {four.map((k) => (
          <Tube key={k.key} kind={k} budget={b.budgets[k.key]} onBudget={(n) => b.put(k.key, n)} w={88} h={270} />
        ))}
      </div>
    </Card>
  );
}

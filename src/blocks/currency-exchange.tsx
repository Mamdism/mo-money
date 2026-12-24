import { Exchange } from '../parts/exchange';
import { Card } from '../parts/ui';

/** Two currencies with the rate of the last twelve weeks. */
export default function CurrencyExchange() {
  return (
    <Card title="Exchange" className="w-[380px]">
      <Exchange w={340} />
    </Card>
  );
}

import * as React from 'react';
import { River } from '../parts/river';
import { Card } from '../parts/ui';

/** A month of money as a river. Move over a branch to follow it. */
export default function MoneyRiver() {
  const [at, setAt] = React.useState('food');
  return (
    <Card title="Where December went" className="w-[660px]">
      <River w={620} h={420} value={at} onPick={setAt} />
    </Card>
  );
}

import * as React from 'react';

export interface BlockEntry {
  id: string;
  /** Id of the same component in the Mo Ui Kit store. */
  store: string;
  title: string;
  group: string;
  width: number;
  height: number;
  Component: React.LazyExoticComponent<() => React.JSX.Element>;
}

/** Stand-alone components, cut from the screens. Each one works on its own.
 *  Keep one entry per line: the site tools read id, store, width and height from here. */
// prettier-ignore
export const blocks: BlockEntry[] = [
  { id: 'look-ahead', store: 'c-look-ahead', title: 'Look ahead', group: 'Planning', width: 620, height: 384, Component: React.lazy(() => import('./look-ahead')) },
  { id: 'money-river', store: 'c-money-river', title: 'Money river', group: 'Planning', width: 660, height: 493, Component: React.lazy(() => import('./money-river')) },
  { id: 'budget-tubes', store: 'c-budget-tubes', title: 'Budget tubes', group: 'Planning', width: 440, height: 392, Component: React.lazy(() => import('./budget-tubes')) },
  { id: 'goal-planner', store: 'c-goal-planner', title: 'Goal planner', group: 'Planning', width: 360, height: 417, Component: React.lazy(() => import('./goal-planner')) },
  { id: 'bank-card', store: 'c-bank-card', title: 'Bank card', group: 'Cards and payments', width: 380, height: 306, Component: React.lazy(() => import('./bank-card')) },
  { id: 'split-receipt', store: 'c-split-receipt', title: 'Split a receipt', group: 'Cards and payments', width: 380, height: 658, Component: React.lazy(() => import('./split-receipt')) },
  { id: 'currency-exchange', store: 'c-currency-exchange', title: 'Currency exchange', group: 'Cards and payments', width: 380, height: 335, Component: React.lazy(() => import('./currency-exchange')) },
  { id: 'bill-calendar', store: 'c-bill-calendar', title: 'Bill calendar', group: 'Bills and investing', width: 400, height: 442, Component: React.lazy(() => import('./bill-calendar')) },
  { id: 'subscriptions', store: 'c-subscriptions', title: 'Subscriptions', group: 'Bills and investing', width: 360, height: 428, Component: React.lazy(() => import('./subscriptions')) },
  { id: 'portfolio-map', store: 'c-portfolio-map', title: 'Portfolio map', group: 'Bills and investing', width: 560, height: 376, Component: React.lazy(() => import('./portfolio-map')) },
];

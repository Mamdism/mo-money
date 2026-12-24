import {
  BillListIcon,
  CardIcon,
  GraphUpIcon,
  HomeIcon,
  LayersIcon,
  MapPointWaveIcon,
  Routing2Icon,
  StarsMinimalisticIcon,
  TelescopeIcon,
  type MoIcon,
} from '@mo-ui-kit/react/icons';

/** Name on the gallery page. */
export const NAME = 'Mo Money';

export interface Place {
  key: string;
  label: string;
  icon: MoIcon;
  /** File name of the screen it opens. */
  to: string;
}
/** Rail on the left of every desktop screen. */
export const RAIL: Place[] = [
  { key: 'overview', label: 'Overview', icon: HomeIcon, to: '01-overview' },
  { key: 'ahead', label: 'Look ahead', icon: TelescopeIcon, to: '02-look-ahead' },
  { key: 'flow', label: 'Money flow', icon: Routing2Icon, to: '03-money-flow' },
  { key: 'payments', label: 'Payments', icon: BillListIcon, to: '04-payments' },
  { key: 'cards', label: 'Cards', icon: CardIcon, to: '05-cards' },
  { key: 'budgets', label: 'Budgets', icon: LayersIcon, to: '06-budgets' },
  { key: 'goals', label: 'Goals', icon: MapPointWaveIcon, to: '07-goals' },
  { key: 'investing', label: 'Investing', icon: GraphUpIcon, to: '08-investing' },
];
/** Tab bar of the phone: four or five places. */
export const TABS: Place[] = [
  { key: 'overview', label: 'Home', icon: HomeIcon, to: 'm01-overview' },
  { key: 'ahead', label: 'Ahead', icon: TelescopeIcon, to: 'm02-look-ahead' },
  { key: 'cards', label: 'Cards', icon: CardIcon, to: 'm05-cards' },
  { key: 'goals', label: 'Goals', icon: MapPointWaveIcon, to: 'm07-goals' },
];
/** Below the rail. Leave `to` on a real screen. */
export const SETTINGS: Place = { key: 'year', label: 'Your year', icon: StarsMinimalisticIcon, to: '10-year-in-money' };
/** Screen that opens from the search field and with cmd/ctrl + K. Empty: no search field. */
export const SEARCH = '04-payments';
/** Signed-in person (portrait in src/assets/people). */
export const ME = 'Mamdism';

/** Opens a screen: go('03-product') or go('m03-product'). go('back') steps back. */
export function go(id: string) {
  // a component shown on its own has nowhere to go
  if (window.location.hash.startsWith('#block/')) return;
  if (id === 'back') return window.history.back();
  window.location.hash = `${/^m\d/.test(id) ? 'mobile' : 'desktop'}/${id}`;
}

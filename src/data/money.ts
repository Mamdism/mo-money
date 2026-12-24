import {
  AirplaneIcon,
  Bag4Icon,
  BillListIcon,
  BoltIcon,
  Book2Icon,
  BusIcon,
  CaseMinimalisticIcon,
  ClapperboardPlayIcon,
  CloudStorageIcon,
  CpuBoltIcon,
  CrownMinimalisticIcon,
  DumbbellIcon,
  ForkKnifeIcon,
  GiftIcon,
  GraphUpIcon,
  HomeSmileIcon,
  LeafIcon,
  MusicNote2Icon,
  PaletteRoundIcon,
  PiggyBankIcon,
  RepeatIcon,
  SquareAcademicCapIcon,
  StethoscopeIcon,
  TicketIcon,
  WalletMoneyIcon,
  WiFiRouterIcon,
  type MoIcon,
} from '@mo-ui-kit/react/icons';

/** "$1,240" or, with cents, "$1,240.50". A minus sign goes before the dollar sign. */
export const usd = (n: number, cents = false) =>
  `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', cents ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 })}`;

/* ------------------------------------------------------------------- days */

/** The kit lives on Thursday, December 24, 2026. Days are counted from there. */
const TODAY = Date.UTC(2026, 11, 24);
export const dateOf = (day: number) => new Date(TODAY + day * 864e5);
export const dayText = (day: number, weekday = false) =>
  dateOf(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC', ...(weekday && { weekday: 'short' }) });

/* --------------------------------------------------------------- accounts */

export const accounts = { everyday: 2842.5, savings: 14390, invested: 26180 };
export const total = accounts.everyday + accounts.savings + accounts.invested;
/** Everything together at the end of each month, in thousands. The last one is today. */
export const worth = [31.2, 31.9, 32.4, 33.8, 33.1, 34.6, 36.2, 37.4, 37.9, 39.8, 41.3, 43.4];
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ------------------------------------------------------------- categories */

export interface Kind {
  key: string;
  label: string;
  /** For narrow places. */
  short?: string;
  icon: MoIcon;
  /** Colour token without the prefix: blue, amber, rose ... */
  tint: string;
  /** Out this month. */
  spent: number;
  /** Set for the month; only for spending. */
  budget?: number;
  /** Where it went; adds up to `spent`. */
  places: [string, number][];
}
// prettier-ignore
export const kinds: Kind[] = [
  { key: 'home', label: 'Home', icon: HomeSmileIcon, tint: 'blue', spent: 1780, budget: 1800, places: [['Rent', 1640], ['Energy', 96], ['Internet', 44]] },
  { key: 'food', label: 'Food', icon: ForkKnifeIcon, tint: 'amber', spent: 742, budget: 900, places: [['Norr groceries', 412], ['Osteria Nove', 188], ['Café Lumen', 86], ['Lunches', 56]] },
  { key: 'shopping', label: 'Shopping', icon: Bag4Icon, tint: 'rose', spent: 524, budget: 500, places: [['Winter coat', 290], ['Gifts', 164], ['Books', 70]] },
  { key: 'fun', label: 'Fun', icon: TicketIcon, tint: 'violet', spent: 268, budget: 400, places: [['Concert', 120], ['Climbing hall', 64], ['Cinema', 48], ['Games', 36]] },
  { key: 'around', label: 'Getting around', short: 'Trips', icon: BusIcon, tint: 'teal', spent: 186, budget: 240, places: [['Train pass', 89], ['Taxis', 61], ['Bike repair', 36]] },
  { key: 'subs', label: 'Subscriptions', short: 'Subs', icon: RepeatIcon, tint: 'red', spent: 94, budget: 100, places: [['Gym Norden', 38], ['Nightfilm', 16], ['Pixel tools', 14], ['Three more', 26]] },
  { key: 'saved', label: 'Saved', icon: PiggyBankIcon, tint: 'mint', spent: 1100, places: [['Japan', 500], ['Rainy days', 400], ['New bike', 120], ['Studio desk', 80]] },
  { key: 'invested', label: 'Invested', icon: GraphUpIcon, tint: 'navy', spent: 600, places: [['World fund', 400], ['Green energy', 200]] },
];
export const kind = (key: string) => kinds.find((k) => k.key === key)!;
export const spending = kinds.filter((k) => k.budget);
export const income: [string, number][] = [
  ['Salary', 5400],
  ['Studio work', 1250],
];
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const moneyIn = sum(income.map((x) => x[1]));
export const spentAll = sum(spending.map((k) => k.spent));
export const budgetAll = sum(spending.map((k) => k.budget!));
/** What is still in the account from this month. */
export const kept = moneyIn - sum(kinds.map((k) => k.spent));
/** Days left in December and what is free on each of them. */
export const daysLeft = 7;
export const perDay = Math.floor((budgetAll - spentAll) / daysLeft);

/* --------------------------------------------------------------- payments */

export interface Payment {
  id: number;
  name: string;
  kind: string;
  /** Days from today; 0 is today. */
  day: number;
  time: string;
  amount: number;
  card: 'Everyday' | 'Shared' | 'Online' | 'Account';
  with?: string;
  note?: string;
  pending?: boolean;
}
// prettier-ignore
export const payments: Payment[] = [
  { id: 1, name: 'Café Lumen', kind: 'food', day: 0, time: '08:52', amount: -6.4, card: 'Everyday', pending: true, note: 'Flat white and a cardamom bun' },
  { id: 2, name: 'Paper Daily', kind: 'subs', day: 0, time: '06:00', amount: -12, card: 'Online', note: 'Monthly, next on Jan 24' },
  { id: 3, name: 'Norr groceries', kind: 'food', day: -1, time: '18:24', amount: -84.2, card: 'Shared', with: 'Clara Weiss', note: 'Everything for the 24th' },
  { id: 4, name: 'Kite & Paper', kind: 'shopping', day: -1, time: '16:10', amount: -84, card: 'Everyday', note: 'Gifts, last ones' },
  { id: 5, name: 'Osteria Nove', kind: 'food', day: -2, time: '21:47', amount: -188, card: 'Everyday', with: 'Leo Brandt', note: 'Dinner for four, not split yet' },
  { id: 6, name: 'Taxi home', kind: 'around', day: -2, time: '22:15', amount: -18.5, card: 'Everyday' },
  { id: 7, name: 'Tunebox', kind: 'subs', day: -4, time: '06:00', amount: -11, card: 'Online', note: 'Monthly, next on Jan 20' },
  { id: 8, name: 'Clara Weiss', kind: 'in', day: -4, time: '12:31', amount: 42, card: 'Account', with: 'Clara Weiss', note: 'Her half of the tree' },
  { id: 9, name: 'Hall 9 concert', kind: 'fun', day: -5, time: '19:02', amount: -120, card: 'Online', with: 'Clara Weiss', note: 'Two tickets for Feb 12' },
  { id: 10, name: 'Climbing hall', kind: 'fun', day: -6, time: '17:40', amount: -32, card: 'Everyday' },
  { id: 11, name: 'Norden coats', kind: 'shopping', day: -8, time: '13:15', amount: -290, card: 'Everyday', note: 'Two years of warranty' },
  { id: 12, name: 'Nightfilm', kind: 'subs', day: -10, time: '06:00', amount: -16, card: 'Online', note: 'Monthly, next on Jan 14' },
  { id: 13, name: 'Fjord studio', kind: 'in', day: -13, time: '09:30', amount: 1250, card: 'Account', note: 'Invoice 041, paid on time' },
  { id: 14, name: 'Train pass', kind: 'around', day: -14, time: '08:05', amount: -89, card: 'Everyday', note: 'Whole city, all of December' },
];
export const lookOf = (p: Payment): { icon: MoIcon; tint: string; label: string } =>
  p.kind === 'in' ? { icon: WalletMoneyIcon, tint: 'mint', label: 'Money in' } : kind(p.kind);

/* ------------------------------------------------------------------ bills */

export interface Bill {
  key: string;
  name: string;
  /** Day of the month. */
  on: number;
  amount: number;
  icon: MoIcon;
  tint: string;
  sub?: boolean;
  /** Last used, for subscriptions. */
  used?: string;
}
// prettier-ignore
export const bills: Bill[] = [
  { key: 'salary', name: 'Salary', on: 1, amount: 5400, icon: WalletMoneyIcon, tint: 'mint' },
  { key: 'rent', name: 'Rent', on: 2, amount: -1640, icon: HomeSmileIcon, tint: 'blue' },
  { key: 'save', name: 'Savings', on: 3, amount: -1100, icon: PiggyBankIcon, tint: 'teal' },
  { key: 'invest', name: 'World fund', on: 3, amount: -600, icon: GraphUpIcon, tint: 'navy' },
  { key: 'gym', name: 'Gym Norden', on: 5, amount: -38, icon: DumbbellIcon, tint: 'red', sub: true, used: '19 days ago' },
  { key: 'energy', name: 'Energy', on: 8, amount: -96, icon: BoltIcon, tint: 'blue' },
  { key: 'pixel', name: 'Pixel tools', on: 9, amount: -14, icon: PaletteRoundIcon, tint: 'violet', sub: true, used: 'Yesterday' },
  { key: 'studio', name: 'Studio work', on: 11, amount: 1250, icon: CaseMinimalisticIcon, tint: 'mint' },
  { key: 'net', name: 'Internet', on: 12, amount: -44, icon: WiFiRouterIcon, tint: 'blue' },
  { key: 'film', name: 'Nightfilm', on: 14, amount: -16, icon: ClapperboardPlayIcon, tint: 'rose', sub: true, used: '6 weeks ago' },
  { key: 'cloud', name: 'Cloud drive', on: 18, amount: -3, icon: CloudStorageIcon, tint: 'blue', sub: true, used: 'Today' },
  { key: 'tune', name: 'Tunebox', on: 20, amount: -11, icon: MusicNote2Icon, tint: 'violet', sub: true, used: 'Today' },
  { key: 'paper', name: 'Paper Daily', on: 24, amount: -12, icon: Book2Icon, tint: 'amber', sub: true, used: 'This morning' },
];
export const subs = bills.filter((b) => b.sub);

/* ------------------------------------------------------------- look ahead */

export interface Moment {
  day: number;
  name: string;
  amount: number;
  icon: MoIcon;
  tint: string;
}
export interface WhatIf {
  noStudio?: boolean;
  noGym?: boolean;
  laterTrip?: boolean;
  thrifty?: boolean;
}
export const AHEAD = 90;
const once: Moment[] = [
  { day: 21, name: 'Flights to Osaka', amount: -1180, icon: AirplaneIcon, tint: 'violet' },
  { day: 27, name: 'Dentist', amount: -240, icon: StethoscopeIcon, tint: 'rose' },
  { day: 36, name: 'Income tax', amount: -1900, icon: BillListIcon, tint: 'red' },
  { day: 58, name: 'Clara, birthday', amount: -120, icon: GiftIcon, tint: 'amber' },
  { day: 70, name: 'Japanese course', amount: -260, icon: SquareAcademicCapIcon, tint: 'blue' },
];
/** Balance of the everyday account for the next 90 days, day 0 is today, and everything that moves it. */
export function lookAhead(w: WhatIf = {}) {
  const line = [accounts.everyday];
  const moments: Moment[] = [];
  for (let day = 1; day <= AHEAD; day++) {
    const d = dateOf(day);
    const today: Moment[] = bills
      .filter((b) => b.on === d.getUTCDate() && !(w.noStudio && b.key === 'studio') && !(w.noGym && b.key === 'gym'))
      .map((b) => ({ day, name: b.name, amount: b.amount, icon: b.icon, tint: b.tint }));
    for (const o of once) if ((w.laterTrip && o.amount === -1180 ? 71 : o.day) === day) today.push({ ...o, day });
    moments.push(...today);
    // groceries, coffee, trains: a little more on Fridays and Saturdays
    const usual = [44, 46, 42, 50, 54, 78, 82][d.getUTCDay()] - (w.thrifty ? 10 : 0);
    line.push(line[day - 1] - usual + sum(today.map((m) => m.amount)));
  }
  const low = line.reduce((a, v, i) => (v < line[a] ? i : a), 0);
  return { line, moments, low };
}
/** The two weeks before today, oldest first. */
export const behind = [2745, 3940, 3882, 3838, 3800, 3760, 3446, 3410, 3372, 3240, 3262, 3235, 3029, 2861];

/* ------------------------------------------------------------------ goals */

export interface Goal {
  key: string;
  name: string;
  sub: string;
  have: number;
  need: number;
  /** Each month. */
  add: number;
  tint: string;
}
// prettier-ignore
export const goals: Goal[] = [
  { key: 'japan', name: 'Japan in spring', sub: 'With Clara, 16 days', have: 3640, need: 5200, add: 500, tint: 'rose' },
  { key: 'rainy', name: 'Rainy days', sub: 'Four months of living', have: 9000, need: 12000, add: 400, tint: 'teal' },
  { key: 'bike', name: 'New bike', sub: 'Steel, 54 cm', have: 1440, need: 1600, add: 120, tint: 'amber' },
  { key: 'desk', name: 'Studio desk', sub: 'Oak, by the window', have: 310, need: 900, add: 80, tint: 'violet' },
];
/** Month a goal is reached when `add` goes in each month, from January 2027. */
export function reached(g: Goal, add = g.add) {
  const months = Math.ceil((g.need - g.have) / add);
  const d = new Date(Date.UTC(2026, 11 + months, 3));
  return { months, text: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }) };
}

/* -------------------------------------------------------------- investing */

export interface Holding {
  name: string;
  sub: string;
  value: number;
  /** Change this year, in percent. */
  up: number;
  icon: MoIcon;
}
// prettier-ignore
export const holdings: Holding[] = [
  { name: 'World fund', sub: '1,600 companies', value: 11240, up: 14.2, icon: GraphUpIcon },
  { name: 'Tech fund', sub: '100 companies', value: 5610, up: 26.8, icon: CpuBoltIcon },
  { name: 'Bonds', sub: 'States, 7 years', value: 3950, up: 3.1, icon: BillListIcon },
  { name: 'Green energy', sub: 'Wind and sun', value: 3180, up: -6.4, icon: LeafIcon },
  { name: 'Gold', sub: '0.31 ounces', value: 1420, up: 21.5, icon: CrownMinimalisticIcon },
  { name: 'Cash', sub: 'Waiting', value: 780, up: 2, icon: WalletMoneyIcon },
];

/* ----------------------------------------------------------- split a bill */

export interface Dish {
  name: string;
  price: number;
  /** Who had it. */
  who: string[];
}
export const table = ['Mamdism', 'Clara Weiss', 'Leo Brandt', 'Amara Okafor'];
// prettier-ignore
export const dishes: Dish[] = [
  { name: 'Burrata', price: 16, who: ['Mamdism', 'Clara Weiss'] },
  { name: 'Tagliatelle', price: 24, who: ['Mamdism'] },
  { name: 'Saffron risotto', price: 26, who: ['Clara Weiss'] },
  { name: 'Sea bass', price: 34, who: ['Leo Brandt'] },
  { name: 'Mushroom pizza', price: 22, who: ['Amara Okafor'] },
  { name: 'Bottle of Barbera', price: 38, who: ['Mamdism', 'Leo Brandt'] },
  { name: 'Tiramisu', price: 10, who: [] },
];
export const TIP = 18;
export const firstName = (n: string) => n.split(' ')[0];

/* --------------------------------------------------------------- currency */

/** How much one dollar buys. */
export const rates: Record<string, { rate: number; name: string; sign: string }> = {
  JPY: { rate: 151.2, name: 'Japanese yen', sign: '¥' },
  EUR: { rate: 0.92, name: 'Euro', sign: '€' },
  GBP: { rate: 0.79, name: 'British pound', sign: '£' },
  TRY: { rate: 42.6, name: 'Turkish lira', sign: '₺' },
};

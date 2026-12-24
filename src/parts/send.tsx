import * as React from 'react';
import { accounts } from '../data/money';

/** People you send money to, and what it was for last time. */
export const people: [string, string][] = [
  ['Clara Weiss', 'You owe her $36 for tickets'],
  ['Leo Brandt', 'Last: $18, taxi'],
  ['Amara Okafor', 'Last: $40, her birthday'],
  ['Noah Ferreira', 'Last: $12, climbing'],
  ['Elena Novak', 'Last: $75, the old lamp'],
  ['Karim Haddad', 'Last: $9, two coffees'],
  ['Sofia Marino', 'Last: $30, flowers'],
  ['Peter Lund', 'Garden, $25 a month'],
  ['Diego Alvarez', 'New, not used yet'],
];
export const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'];

/** Amount typed on a keypad, the person it goes to and the moment after it is sent. */
export function useSend(first = '36') {
  const [to, setTo] = React.useState(people[0][0]);
  const [text, setText] = React.useState(first);
  const [sent, setSent] = React.useState(0);
  const amount = Number(text) || 0;
  const tooMuch = amount > accounts.everyday;
  const ok = amount > 0 && !tooMuch;
  return {
    to,
    setTo: (n: string) => {
      setTo(n);
      setSent(0);
    },
    text,
    amount,
    tooMuch,
    ok,
    sent,
    press: (k: string) =>
      setText((t) => {
        if (k === 'back') return t.slice(0, -1);
        const next = t === '0' && k !== '.' ? k : t + k;
        return /^\d{0,5}(\.\d{0,2})?$/.test(next) ? next : t;
      }),
    setText,
    send: () => ok && setSent(amount),
    again: () => {
      setSent(0);
      setText('');
    },
  };
}

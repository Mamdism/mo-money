import { twMerge } from 'tailwind-merge';

/** Joins class names and resolves Tailwind conflicts, so a className you pass always wins over the default. */
export function cn(...parts: Array<unknown>): string {
  return twMerge(parts.filter((p) => typeof p === 'string' && p).join(' '));
}

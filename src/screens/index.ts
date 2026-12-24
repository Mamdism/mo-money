import * as React from 'react';

export interface ScreenEntry {
  kind: 'desktop' | 'mobile';
  id: string;
  num: string;
  title: string;
  Component: React.LazyExoticComponent<() => React.JSX.Element>;
}

type Mod = { default: () => React.JSX.Element };
const files = import.meta.glob<Mod>('./{desktop,mobile}/*.tsx');

/** Every screen, read from the two folders and sorted by number. */
export const screens: ScreenEntry[] = Object.keys(files)
  .sort()
  .map((path) => {
    const [, kind, id] = path.match(/\.\/(\w+)\/(.+)\.tsx$/)!;
    const [, num, name] = id.match(/^m?(\d+)-(.+)$/)!;
    const title = name.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
    return { kind: kind as ScreenEntry['kind'], id, num, title, Component: React.lazy(files[path]) };
  });

const urls = import.meta.glob<string>('../assets/*/*.{jpg,png,webp}', { eager: true, import: 'default', query: '?url' });

/** Pictures of one folder in src/assets, by file name without its ending. */
export const pictures = (dir: string): Record<string, string> =>
  Object.fromEntries(
    Object.entries(urls)
      .filter(([p]) => p.includes(`/${dir}/`))
      .map(([p, u]) => [
        p
          .split('/')
          .pop()!
          .replace(/\.\w+$/, ''),
        u,
      ]),
  );

const people = pictures('people');
/** Portrait by full name. */
export const face = (name: string) => people[name.toLowerCase().replace(/ /g, '-')];

const goalPhotos = pictures('goals');
/** Photo of a savings goal by its key. */
export const goalPhoto = (key: string) => goalPhotos[key];

import * as React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { Toaster, TooltipProvider } from '@mo-ui-kit/react';
import { screens, type ScreenEntry } from './screens';
import { blocks } from './blocks';
import { Atmosphere } from './components';
import { NAME, SEARCH } from './data/nav';

const query = new URLSearchParams(window.location.search);
const bare = query.has('bare');
document.documentElement.classList.toggle('still', query.has('still'));

function useHash() {
  const [hash, setHash] = React.useState(() => window.location.hash.slice(1));
  React.useEffect(() => {
    // keep the current screen up while the next one loads
    const on = () => React.startTransition(() => setHash(window.location.hash.slice(1)));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

function Gallery({ list }: { list: ScreenEntry[] }) {
  const groups: [string, ScreenEntry[]][] = [
    ['Desktop · 1440 × 900', list.filter((s) => s.kind === 'desktop')],
    ['iOS · 393 × 852', list.filter((s) => s.kind === 'mobile')],
  ];
  return (
    <div className="mo-kit relative isolate min-h-dvh px-10 py-12 font-sans text-fg">
      <div className="fixed inset-0 -z-10 bg-[#eef0f8] dark:bg-[#0b0c11]" />
      <h1 className="text-[32px] font-semibold tracking-[-0.02em]">{NAME}: React screens</h1>
      <p className="mt-1 text-[14px] text-fg-2/80">
        {list.length} screens built with @mo-ui-kit/react and Tailwind CSS, in light and dark.
      </p>
      {groups.map(([title, items]) => (
        <section key={title} className="mt-10">
          <h2 className="mb-4 text-[15px] font-semibold">{title}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
            {items.map((s) => (
              <a key={s.id} href={`#${s.kind}/${s.id}`} className="rounded-2xl px-4 py-3 glass-card">
                <span className="text-[12px] text-fg-2/70">{s.num}</span>
                <span className="mt-0.5 block text-[14px] font-medium">{s.title}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
      <section className="mt-10">
        <h2 className="mb-4 text-[15px] font-semibold">Components</h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3">
          {blocks.map((b) => (
            <a key={b.id} href={`#block/${b.id}`} className="rounded-2xl px-4 py-3 glass-card">
              <span className="text-[12px] text-fg-2/70">{b.group}</span>
              <span className="mt-0.5 block text-[14px] font-medium">{b.title}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function App() {
  const hash = useHash();
  const [dark, setDark] = React.useState(() => query.get('theme') === 'dark');
  React.useEffect(() => void document.documentElement.classList.toggle('dark', dark), [dark]);
  const entry = screens.find((s) => `${s.kind}/${s.id}` === hash);
  const block = blocks.find((b) => `block/${b.id}` === hash);
  React.useEffect(() => {
    // tells the page that frames this app which screen is open
    if (window.parent !== window)
      window.parent.postMessage({ mo: 'route', route: hash, title: entry?.title ?? '' }, window.location.origin);
  }, [hash, entry]);
  React.useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (SEARCH && (e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        window.location.hash = `desktop/${SEARCH}`;
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);
  return (
    <>
      <React.Suspense fallback={null}>
        {block ? (
          <TooltipProvider delayDuration={200}>
            <div className="mo-kit relative isolate flex min-h-dvh items-center justify-center overflow-hidden p-10 font-sans text-fg">
              <Atmosphere />
              <block.Component />
            </div>
          </TooltipProvider>
        ) : entry ? (
          <div key={hash} className="live-in">
            {entry.kind === 'mobile' && !bare ? (
              <div className="flex min-h-dvh items-center justify-center bg-[#dfe2ee] dark:bg-black">
                <div className="overflow-hidden rounded-[48px] shadow-[0_40px_120px_-40px_rgb(40_50_100/0.45)]">
                  <entry.Component />
                </div>
              </div>
            ) : (
              <entry.Component />
            )}
          </div>
        ) : (
          <Gallery list={screens} />
        )}
      </React.Suspense>
      <Toaster position={entry?.kind === 'mobile' ? 'top-center' : 'bottom-center'} />
      {!bare && (
        <button
          type="button"
          onClick={() => setDark(!dark)}
          className="fixed right-4 bottom-4 z-50 cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium glass-button"
          style={{ position: 'fixed' }}
        >
          {dark ? 'Light mode' : 'Dark mode'}
        </button>
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);

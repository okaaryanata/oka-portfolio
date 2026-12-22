import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { ReactNode } from 'react';
import { demoLinks } from './demoLinks';
import type { DemoId } from './demoLinks';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './icons';
import { homeSections, useSectionTab } from './useSectionTab';
import type { SectionTabs } from './useSectionTab';
const homeLinks = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
] as const;
// A page other than home or the demos: its own section tabs and a way back to the portfolio.
export interface Subpage {
  links: readonly (readonly [id: string, label: string])[];
  sections: SectionTabs;
  label: string;
}
export function Layout({
  children,
  demo,
  subpage,
}: {
  children: ReactNode;
  demo?: DemoId;
  subpage?: Subpage;
}) {
  const [theme, setTheme] = useState(
    () =>
      document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null),
    nav = useRef<HTMLElement>(null),
    menuButton = useRef<HTMLButtonElement>(null);
  const section = useSectionTab(header, subpage?.sections || homeSections);
  const links = demo ? demoLinks : subpage ? subpage.links : homeLinks;
  const away = Boolean(demo || subpage);
  const active = demo || section;
  useEffect(() => {
    if (!open) return;
    // The links come before the menu button, so Tab from the button would skip them.
    nav.current?.querySelector('a')?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const outside = (event: MouseEvent) => {
      // The tapped icon is replaced mid-click, so use the path recorded when the click started.
      if (header.current && !event.composedPath().includes(header.current)) setOpen(false);
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('click', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('click', outside);
    };
  }, [open]);
  // On phones the demo tabs scroll sideways, so keep the chosen one in view.
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>('[aria-current]');
    if (demo && nav.current && link)
      nav.current.scrollLeft = link.offsetLeft - (nav.current.clientWidth - link.offsetWidth) / 2;
  }, [demo]);
  // The pill behind the current tab slides to the next one. It starts in place the first time.
  useLayoutEffect(() => {
    const bar = nav.current;
    if (demo || !bar) return;
    const place = (slide: boolean) => {
      const link = bar.querySelector<HTMLElement>('[aria-current]');
      if (!link) {
        bar.dataset.pill = 'off';
        return;
      }
      const shown = bar.dataset.pill === 'on' || bar.dataset.pill === 'slide';
      bar.style.setProperty('--pill-left', link.offsetLeft + 'px');
      bar.style.setProperty('--pill-width', link.offsetWidth + 'px');
      bar.dataset.pill = slide && shown ? 'slide' : 'on';
    };
    place(true);
    // The tabs change width when the font arrives or the window does.
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) place(false);
      first = false;
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, [active, demo]);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.dataset.theme = next;
    };
    // The page fades between themes where the browser can, instead of flashing.
    if (
      'startViewTransition' in document &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem('oka-theme', next);
    } catch {
      /* The selected theme still applies for this page. */
    }
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header ref={header} className={demo ? 'top demo-top' : open ? 'top open' : 'top'}>
        <div className="wrap bar">
          <a className="brand" href={away ? 'index.html' : '#main'}>
            <span className="mark">
              <img src="/favicon.png?v=2" alt="" width="32" height="32" />
            </span>
            Oka Aryanata
          </a>
          <nav
            ref={nav}
            id="site-nav"
            aria-label={demo ? 'Project navigation' : subpage ? subpage.label : 'Main navigation'}
          >
            {links.map(([id, label]) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              type="button"
              className="round"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            {!demo && (
              <button
                ref={menuButton}
                type="button"
                className="round burger"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="site-nav"
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </button>
            )}
          </div>
        </div>
      </header>
      {children}
      <footer>
        <div className="wrap">
          <span>{demo ? 'Oka Aryanata · Software Engineer' : 'Anak Agung Gede Oka Aryanata'}</span>
          <a href={demo ? 'index.html#projects' : subpage ? 'index.html#work' : '#main'}>
            {away ? 'Back to portfolio' : 'Back to top'}
          </a>
        </div>
      </footer>
    </>
  );
}

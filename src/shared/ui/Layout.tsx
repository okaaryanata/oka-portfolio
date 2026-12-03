import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { demoLinks } from './demoLinks';
import type { DemoId } from './demoLinks';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './icons';
import { useSectionTab } from './useSectionTab';
const homeLinks = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
] as const;
export function Layout({ children, demo }: { children: ReactNode; demo?: DemoId }) {
  const [theme, setTheme] = useState(
    () =>
      document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null),
    nav = useRef<HTMLElement>(null),
    menuButton = useRef<HTMLButtonElement>(null);
  const section = useSectionTab(header);
  const links = demo ? demoLinks : homeLinks;
  const active = demo || section;
  useEffect(() => {
    if (!open) return;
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
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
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
          <a className="brand" href={demo ? 'index.html' : '#main'}>
            <span className="mark">
              <img src="/favicon.png?v=2" alt="" width="32" height="32" />
            </span>
            Oka Aryanata
          </a>
          <nav ref={nav} id="site-nav" aria-label={demo ? 'Project navigation' : 'Main navigation'}>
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
          <a href={demo ? 'index.html#projects' : '#main'}>
            {demo ? 'Back to portfolio' : 'Back to top'}
          </a>
        </div>
      </footer>
    </>
  );
}

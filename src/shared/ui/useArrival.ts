import { useEffect } from 'react';
// The pieces of a page that come into place as you scroll to them, on their own or as a row.
const pieces = [
  '.head',
  '.card',
  '.lane',
  '.about',
  '.timeline > li',
  '.skills',
  '.credentials',
  '.contact',
  '.case > .wrap > article',
  '.office-summary .wrap > div',
  '.office-steps > li',
  '.office-cards > article',
  '.office-night > *',
  '.problem-list > li',
  '.cpu-chart',
  '.office-cpu > *',
  '.office-table',
  '.office-diagram',
  '.office-shots > .shot',
  '.office-away > *',
  '.office-server',
  '.office-setup > li',
  '.office-results.wide',
].join();
const steps = Array.from({ length: 21 }, (_, step) => step / 20);
// Each piece below the screen waits unseen, then comes into place once, when enough of it is on
// screen to notice. The browser says what is on screen, because in an embedded page the window's
// height and an observer's margins can't. With reduced motion nothing waits.
export function useArrival() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const waiting = new Set<HTMLElement>();
    const checked = new Set<HTMLElement>();
    const settle = (piece: HTMLElement) => {
      waiting.delete(piece);
      observer.unobserve(piece);
      delete piece.dataset.arrive;
    };
    const finish = ({ target }: AnimationEvent) => {
      if (target instanceof HTMLElement && target.dataset.arrive === 'now')
        delete target.dataset.arrive;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        let turn = 0;
        for (const { boundingClientRect: box, intersectionRect, target } of entries) {
          const piece = target as HTMLElement;
          const first = !checked.has(piece);
          checked.add(piece);
          if (first) {
            // What is on screen or above it when the page opens stays as it is.
            if (intersectionRect.height > 0 || box.top <= 0) observer.unobserve(piece);
            else {
              waiting.add(piece);
              piece.dataset.arrive = 'waiting';
            }
          } else if (intersectionRect.height >= Math.min(72, box.height / 2)) {
            settle(piece);
            piece.dataset.arrive = 'now';
            piece.style.setProperty('--turn', String(Math.min(turn, 4)));
            turn += 1;
          }
        }
        // Pieces that a jump down the page went past are simply there on the way back up.
        for (const piece of waiting) if (piece.getBoundingClientRect().bottom < 0) settle(piece);
      },
      { threshold: steps },
    );
    for (const piece of document.querySelectorAll<HTMLElement>(
      'main > section :is(' + pieces + ')',
    ))
      if (!piece.parentElement?.closest(pieces)) observer.observe(piece);
    document.addEventListener('animationend', finish);
    return () => {
      observer.disconnect();
      document.removeEventListener('animationend', finish);
      for (const piece of waiting) delete piece.dataset.arrive;
    };
  }, []);
}

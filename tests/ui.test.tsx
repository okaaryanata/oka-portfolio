import { test, expect, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, fireEvent, waitFor, within, act } from '@testing-library/react';
import { Sudoku } from '../src/features/sudoku/Sudoku';
import { Queens } from '../src/features/queens/Queens';
import { Maze } from '../src/features/maze/Maze';
import { Booking } from '../src/features/booking/Booking';
import { DeliveryTrace } from '../src/features/portfolio/DeliveryTrace';
import { Home } from '../src/pages/Home';
import { Projects } from '../src/pages/Projects';
import { Office } from '../src/pages/Office';
import { kinds, problems, stages } from '../src/features/portfolio/problems';
import { Contact } from '../src/features/portfolio/Contact';
import { Layout } from '../src/shared/ui/Layout';
import { CatViewer } from '../src/features/cats/CatViewer';
import { validateBoard, solveBoard, sample } from '../src/features/sudoku/model';
const solution =
  '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
const solved = () =>
  Array.from({ length: 9 }, (_, r) => [...solution.slice(r * 9, r * 9 + 9)].map(Number));
test('all 81 Sudoku cells sanitize digits, select clues and navigate without crossing row edges', () => {
  render(<Sudoku />);
  fireEvent.click(screen.getByText('Clear'));
  const cells = screen.getAllByRole<HTMLInputElement>('textbox');
  expect(cells).toHaveLength(81);
  for (let i = 0; i < 81; i++) {
    const cell = cells[i];
    fireEvent.change(cell, { target: { value: 'x7!2' } });
    expect(cell.value).toBe('7');
    cell.focus();
    expect(cell.selectionEnd).toBe(1);
    const row = Math.floor(i / 9),
      col = i % 9;
    for (const [key, target] of [
      ['ArrowLeft', col ? i - 1 : i],
      ['ArrowRight', col < 8 ? i + 1 : i],
      ['ArrowUp', row ? i - 9 : i],
      ['ArrowDown', row < 8 ? i + 9 : i],
    ] as const) {
      cell.focus();
      fireEvent.keyDown(cell, { key });
      expect(document.activeElement).toBe(cells[target]);
    }
    fireEvent.change(cell, { target: { value: '0' } });
    expect(cell.value).toBe('');
  }
});
test.each(Array.from({ length: 9 }, (_, i) => i))(
  'Sudoku box %i rejects duplicates before a network request',
  (box) => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    render(<Sudoku />);
    fireEvent.click(screen.getByText('Clear'));
    const cells = screen.getAllByRole('textbox'),
      top = Math.floor(box / 3) * 27 + (box % 3) * 3;
    for (const i of [top, top + 10]) fireEvent.change(cells[i], { target: { value: '7' } });
    fireEvent.click(screen.getByText('Solve puzzle'));
    expect(screen.getByRole('status')).toHaveTextContent('3×3 box');
    expect(fetch).not.toHaveBeenCalled();
  },
);
test('Sudoku solves all nine boxes and restores the original clues', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(new Response(JSON.stringify({ board: solved() }))),
  );
  render(<Sudoku />);
  const original = screen.getAllByRole<HTMLInputElement>('textbox').map((i) => i.value);
  fireEvent.click(screen.getByText('Solve puzzle'));
  await screen.findByText('Solved. Reset restores your clues.');
  expect(
    screen
      .getAllByRole<HTMLInputElement>('textbox')
      .map((i) => i.value)
      .join(''),
  ).toBe(solution);
  fireEvent.click(screen.getByText('Reset clues'));
  expect(screen.getAllByRole<HTMLInputElement>('textbox').map((i) => i.value)).toEqual(original);
});
test('Sudoku recovers from API failures and clear cancels a pending response', async () => {
  let finish: (response: Response) => void = () => {};
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ error: { message: 'no solution' } }), { status: 422 }),
      )
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = resolve;
          }),
      ),
  );
  render(<Sudoku />);
  fireEvent.click(screen.getByText('Solve puzzle'));
  await screen.findByText('no solution');
  expect(screen.getByText('Solve puzzle')).not.toBeDisabled();
  fireEvent.click(screen.getByText('Solve puzzle'));
  fireEvent.click(screen.getByText('Clear'));
  await act(async () => {
    finish(new Response(JSON.stringify({ board: solved() })));
    await Promise.resolve();
  });
  expect(screen.getAllByRole<HTMLInputElement>('textbox').every((i) => i.value === '')).toBe(true);
});
test('Sudoku validates malformed payloads and reports backend errors', async () => {
  for (const invalid of [
    null,
    {},
    [[0]],
    Array.from({ length: 9 }, () => Array<number>(9).fill(10)),
  ])
    expect(validateBoard(invalid)).not.toBe('');
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ error: { message: 'unsolvable' } }), { status: 422 }),
      ),
  );
  await expect(
    solveBoard(
      Array.from({ length: 9 }, (_, r) => [...sample.slice(r * 9, r * 9 + 9)].map(Number)),
    ),
  ).rejects.toThrow('unsolvable');
});
test('8-Queens preserves 64 squares through completion and supports reset/size changes', async () => {
  const { container } = render(<Queens />);
  fireEvent.click(screen.getByText('Solve'));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Solution found'));
  expect(container.querySelectorAll('.square')).toHaveLength(64);
  expect(
    [...container.querySelectorAll('.square')].filter((s) => s.textContent === '♛'),
  ).toHaveLength(8);
  fireEvent.click(screen.getByText('Reset'));
  expect([...container.querySelectorAll('.square')].every((s) => !s.textContent)).toBe(true);
  fireEvent.click(screen.getByRole('radio', { name: '4' }));
  expect(container.querySelectorAll('.square')).toHaveLength(16);
});
test('changing a maze cancels an active search without stale completion', async () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
  vi.useFakeTimers();
  try {
    render(<Maze />);
    fireEvent.click(screen.getByText('Run BFS and A*'));
    fireEvent.click(screen.getByRole('button', { name: 'Open, row 1, column 1' }));
    await act(() => vi.runAllTimersAsync());
    expect(screen.getByRole('status')).toHaveTextContent('Grid updated');
    expect(screen.getByText('Run BFS and A*')).not.toBeDisabled();
  } finally {
    vi.useRealTimers();
  }
});
test('booking confirms the first arrival and reset cancels pending claims', async () => {
  vi.useFakeTimers();
  try {
    render(<Booking />);
    fireEvent.click(screen.getByText('Start race'));
    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(screen.getByText('Customer B: Confirmed')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Reset'));
    await act(() => vi.runAllTimersAsync());
    expect(screen.queryByText(/Customer .*: /)).not.toBeInTheDocument();
    expect(screen.getByText('Available')).toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});
test('the home page shows the agent office case study and all seven projects at once, each demo link opening its own demo', () => {
  const { container } = render(<Home />);
  const titles = [...container.querySelectorAll('.card h3')].map((title) => title.textContent);
  expect(titles).toEqual([
    'AI agent office on a VPS',
    'IM Chat Demo',
    'Kaarya',
    'Maze & Pathfinding',
    'N-Queens Visualizer',
    'Booking Conflict Simulator',
    'Sudoku Solver',
    'Cat GIFs',
  ]);
  for (const [name, target] of [
    ['Try the chat demo', 'chat-section'],
    ['Try the maze', 'maze-section'],
    ['Try N-Queens', 'queens-section'],
    ['Run the booking demo', 'booking-section'],
    ['Open full solver', 'sudoku-section'],
    ['Open GIF viewer', 'cats-section'],
  ])
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', 'projects.html#' + target);
  expect(screen.getByRole('link', { name: 'Open Kaarya' })).toHaveAttribute(
    'href',
    'https://kaarya.id',
  );
  expect(screen.getByText('Coming soon')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Read the case study' })).toHaveAttribute(
    'href',
    'office.html',
  );
  expect(
    screen.queryByRole('button', { name: /(Next|Previous) projects/ }),
  ).not.toBeInTheDocument();
});
test('the home page keeps every section anchor that other links point to', () => {
  const { container } = render(<Home />);
  for (const id of [
    'summary',
    'work',
    'experience',
    'skills',
    'certifications',
    'projects',
    'contact',
    'deployment-case-study',
    'im-chat',
    'sudoku',
    'cat-gifs',
    'kaarya',
    'agent-office',
  ])
    expect(container.querySelector('#' + id), id).not.toBeNull();
});
function placeSections(reached: string[]) {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    return { top: reached.includes(this.id) ? 0 : 5000, bottom: 0, height: 0 } as DOMRect;
  });
}
const currentLinks = () =>
  [...document.querySelectorAll('header nav a[aria-current]')].map((link) => link.textContent);
test('the header tab follows the section being read and groups related sections', () => {
  const reached: string[] = [];
  placeSections(reached);
  render(<Home />);
  expect(currentLinks()).toEqual([]);
  for (const [section, tab] of [
    ['work', 'Work'],
    ['deployment-case-study', 'Work'],
    ['experience', 'Experience'],
    ['projects', 'Projects'],
    ['skills', 'Skills'],
    ['certifications', 'Skills'],
    ['contact', 'Contact'],
  ]) {
    reached.push(section);
    fireEvent.scroll(window);
    expect(currentLinks(), section).toEqual([tab]);
  }
});
test('Contact is the current tab at the bottom of the page', () => {
  placeSections(['work']);
  vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(3000);
  vi.stubGlobal('scrollY', 3000 - window.innerHeight);
  try {
    render(<Home />);
    expect(currentLinks()).toEqual(['Contact']);
  } finally {
    vi.stubGlobal('scrollY', 0);
  }
});
test('the phone menu opens, closes on Escape with focus returned, and closes after a choice', () => {
  render(<Layout>Content</Layout>);
  const button = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(
    screen.getAllByRole('link', { name: 'Experience' })[0].closest('nav')?.querySelector('a'),
  ).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(button).toHaveFocus();
  fireEvent.click(button);
  fireEvent.click(screen.getByRole('link', { name: 'Experience' }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(button);
  fireEvent.click(document.body);
  expect(button).toHaveAttribute('aria-expanded', 'false');
});
const prefersReducedMotion = (reduced: boolean) =>
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: reduced })),
  );
test('the delivery trace shows the finished state without animation under reduced motion', () => {
  prefersReducedMotion(true);
  const { container } = render(<DeliveryTrace />);
  expect(container.querySelector('.trace')).toHaveAttribute('data-step', '3');
  fireEvent.click(screen.getByRole('button', { name: 'Replay' }));
  expect(container.querySelector('.trace')).toHaveAttribute('data-step', '3');
});
test('the delivery trace plays from sending to read and can be replayed', async () => {
  prefersReducedMotion(false);
  vi.useFakeTimers();
  try {
    const { container } = render(<DeliveryTrace />);
    const step = () => container.querySelector('.trace')!.getAttribute('data-step');
    expect(step()).toBe('0');
    await act(() => vi.advanceTimersByTimeAsync(1000));
    expect(step()).toBe('1');
    await act(() => vi.advanceTimersByTimeAsync(2000));
    expect(step()).toBe('3');
    fireEvent.click(screen.getByRole('button', { name: 'Replay' }));
    expect(step()).toBe('0');
  } finally {
    vi.useRealTimers();
  }
});
test('the menu stays open when the tapped icon is swapped out during the click', () => {
  const { container } = render(<Layout>Content</Layout>);
  const button = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(button);
  // A browser applies the click while it bubbles, so the tapped icon is gone before it ends.
  const icon = document.createElement('i');
  icon.addEventListener('click', () => icon.remove());
  container.querySelector('header')!.append(icon);
  fireEvent.click(icon);
  expect(button).toHaveAttribute('aria-expanded', 'true');
});
test('opening the home page at a section scrolls to it', () => {
  const scrolled: string[] = [];
  vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(function (this: Element) {
    scrolled.push(this.id);
  });
  history.replaceState(null, '', '#projects');
  render(<Home />);
  expect(scrolled).toEqual(['projects']);
});
test('changing demo moves focus to its heading, but opening the page does not', () => {
  history.replaceState(null, '', '#queens-section');
  render(<Projects />);
  expect(document.body).toHaveFocus();
  go('#booking-section');
  expect(screen.getByRole('heading', { name: 'Booking conflict' })).toHaveFocus();
});
const shownDemos = () =>
  [...document.querySelectorAll<HTMLElement>('main section.demo:not([hidden])')].map((s) => s.id);
function go(hash: string) {
  act(() => {
    history.replaceState(null, '', hash || location.pathname);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}
test('the projects page shows only the demo named in the address and colours its tab', () => {
  history.replaceState(null, '', '#queens-section');
  render(<Projects />);
  expect(shownDemos()).toEqual(['queens-section']);
  expect(currentLinks()).toEqual(['N-Queens']);
  go('#booking-section');
  expect(shownDemos()).toEqual(['booking-section']);
  expect(currentLinks()).toEqual(['Booking']);
  go('#main');
  expect(shownDemos()).toEqual(['booking-section']);
  go('');
  expect(shownDemos()).toEqual(['maze-section']);
});
test('an unknown address falls back to pathfinding without starting the other demos', () => {
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  history.replaceState(null, '', '#nothing');
  const { container } = render(<Projects />);
  expect(shownDemos()).toEqual(['maze-section']);
  expect(container.querySelector('#chat-app')).toBeNull();
  expect(container.querySelector('#sudoku-app')).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});
test('what was typed in a demo survives switching to another and back', () => {
  history.replaceState(null, '', '#sudoku-section');
  render(<Projects />);
  fireEvent.change(screen.getByLabelText('Row 1, column 3'), { target: { value: '4' } });
  go('#queens-section');
  go('#sudoku-section');
  expect(screen.getByLabelText('Row 1, column 3')).toHaveValue('4');
});
test('each demo links to its neighbours', () => {
  history.replaceState(null, '', '#queens-section');
  render(<Projects />);
  expect(screen.getByRole('link', { name: 'Previous: Pathfinding' })).toHaveAttribute(
    'href',
    '#maze-section',
  );
  expect(screen.getByRole('link', { name: 'Next: Booking' })).toHaveAttribute(
    'href',
    '#booking-section',
  );
});
test('the maze tool is chosen from visible options and moves the start', () => {
  render(<Maze />);
  fireEvent.click(screen.getByRole('radio', { name: 'Move start' }));
  fireEvent.click(screen.getByRole('button', { name: 'Open, row 1, column 1' }));
  expect(screen.getByRole('button', { name: 'Start, row 1, column 1' })).toBeInTheDocument();
});
for (const theme of ['light', 'dark'])
  test(`email icon works in ${theme} theme`, async () => {
    document.documentElement.dataset.theme = theme;
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    render(<Contact />);
    fireEvent.click(screen.getByLabelText('Copy email address'));
    await screen.findByText('Email address copied.');
    expect(writeText).toHaveBeenCalledWith('okaaryanata@gmail.com');
    expect(screen.getByLabelText('Email copied. Copy again').querySelector('svg')).not.toBeNull();
  });
test('copy permission failure provides a manual fallback', async () => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
  });
  render(<Contact />);
  fireEvent.click(screen.getByLabelText('Copy email address'));
  await screen.findByText('Select and copy the email address above.');
});
test('theme toggle updates the page and saves the selection', () => {
  document.documentElement.dataset.theme = 'light';
  render(<Layout>Content</Layout>);
  fireEvent.click(screen.getByLabelText('Switch to dark mode'));
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(localStorage.getItem('oka-theme')).toBe('dark');
});
test('cat stop cancels an in-flight request and restores controls', async () => {
  let signal: AbortSignal | undefined;
  vi.stubGlobal(
    'fetch',
    vi.fn(
      (_url: string, options: RequestInit) =>
        new Promise((_resolve, reject) => {
          signal = options.signal as AbortSignal;
          signal.addEventListener('abort', () =>
            reject(new DOMException('cancelled', 'AbortError')),
          );
        }),
    ),
  );
  render(<CatViewer />);
  fireEvent.click(screen.getByText('Load cat GIF'));
  expect(screen.getByText('Load cat GIF')).toBeDisabled();
  fireEvent.click(screen.getByText('Stop animation'));
  await screen.findByText('Animation stopped.');
  expect(signal?.aborted).toBe(true);
  expect(screen.getByText('Load cat GIF')).not.toBeDisabled();
});

test('the agent office case study links back to the portfolio and to each of its sections', () => {
  const { container } = render(<Office />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'A small server that runs my AI coding agents' }),
  ).toBeInTheDocument();
  for (const link of screen.getAllByRole('link', { name: 'Back to portfolio' }))
    expect(link).toHaveAttribute('href', 'index.html#work');
  expect(screen.getByRole('link', { name: 'Oka Aryanata' })).toHaveAttribute('href', 'index.html');
  const nav = screen.getByRole('navigation', { name: 'Case study sections' });
  for (const link of nav.querySelectorAll('a'))
    expect(container.querySelector(link.getAttribute('href')!), link.textContent).not.toBeNull();
  expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument();
  expect(nav.querySelectorAll('a')).toHaveLength(6);
  expect(screen.getByRole('region', { name: 'Roles' })).toHaveTextContent('Codex');
  expect(screen.getByText(/until December 25/)).toBeInTheDocument();
});
test('the case study shows its screenshots, server size and terminal output as text', () => {
  render(<Office />);
  const images = screenshotsShown();
  expect(images).toHaveLength(4);
  for (const image of images) expect(image.getAttribute('alt')?.length).toBeGreaterThan(40);
  expect(screen.getByText(/4 vCPU, 16 GB RAM, 200 GB disk/)).toBeInTheDocument();
  expect(screen.getByLabelText('Output of svaha-status')).toHaveTextContent('== Workers');
  expect(screen.getByLabelText('Output of svaha-status')).toHaveTextContent('PR 246');
  expect(screen.getByLabelText('Output of svaha-dispatch list')).toHaveTextContent('ROLE');
  expect(screen.queryByText(/Screenshot to add|\[VPS SIZE/)).not.toBeInTheDocument();
  for (const image of images)
    expect(image.closest('a')).toHaveAttribute('href', image.getAttribute('src'));
  expect(screen.getAllByRole('link', { name: 'Open full size' })).toHaveLength(4);
  expect(
    images
      .find((image) => image.getAttribute('src') === '/office/alerts-phone.jpg')
      ?.closest('figure'),
  ).toHaveClass('shot-phone');
});
const edges = (rect: Element | null) => {
  const [left, top, width, height] = ['x', 'y', 'width', 'height'].map((name) =>
    Number(rect?.getAttribute(name)),
  );
  return { left, top, right: left + width, bottom: top + height };
};
test('the case study draws the setup with a text version', () => {
  render(<Office />);
  // The styles show one layout at a time, so both have to name every part.
  const drawings = screen.getAllByRole('group', { name: /How the agent office fits together/ });
  expect(drawings.map((drawing) => drawing.parentElement?.className)).toEqual([
    'diagram diagram-wide',
    'diagram diagram-tall',
  ]);
  for (const drawing of drawings) {
    for (const part of [
      'My Mac',
      'Claude lead session',
      'Dispatcher',
      'Worker agents',
      'Codex sandbox',
      'GitHub · protected main',
      'Google Drive',
      'Trello',
      'Allow-list proxy',
      'Code map',
      'CI runners',
      'Rootless Docker',
      'Status page',
      'Monitoring',
      'Backup',
      'Model APIs',
      'ntfy',
    ])
      expect(drawing).toHaveTextContent(part);
    // The lead session, my Mac and the outside services aren't on the server.
    const zone = edges(drawing.querySelector('.diagram-zone'));
    for (const title of drawing.querySelectorAll('.diagram-title')) {
      const box = edges(title.parentElement!.querySelector('rect'));
      const outside =
        box.right < zone.left ||
        box.left > zone.right ||
        box.bottom < zone.top ||
        box.top > zone.bottom;
      expect(outside, title.textContent ?? '').toBe(
        /My Mac|lead session|Trello|GitHub|Model APIs|Google Drive|ntfy/.test(title.textContent),
      );
    }
    // Every arrow is drawn after the server box, so the box's fill can't hide one.
    const parts = [...drawing.querySelectorAll('.diagram-zone, .diagram-arrow')];
    const over = parts.slice(parts.indexOf(drawing.querySelector('.diagram-zone')!) + 1);
    expect(over.length).toBeGreaterThanOrEqual(12);
  }
  const productions = screen.getAllByRole('group', { name: /The production server/ });
  expect(productions).toHaveLength(2);
  for (const production of productions)
    for (const part of ['Nginx', 'Web app', 'API, worker', 'Database', 'Cloudflare', 'Resend'])
      expect(production).toHaveTextContent(part);
  expect(screen.getByText(/Production is a separate server/)).toHaveTextContent('Nginx');
  // The setup is only for demos, so the heading, the note and both drawings say so.
  for (const production of productions)
    expect(production).toHaveTextContent(/temporary beta.*for demo deployment/i);
  expect(screen.getByRole('heading', { name: 'Production Temporary beta' })).toBeInTheDocument();
  expect(screen.getByText(/If the product works/)).toHaveTextContent('move it to Kubernetes');
  const details = screen.getByText('Read the drawing as text').closest('details');
  expect(details).toHaveTextContent('My Mac reaches the dev server over a private network');
  expect(details?.querySelectorAll('li')).toHaveLength(7);
  expect(screen.getByRole('region', { name: 'Roles' })).toHaveTextContent('Spec and design');
  expect(document.body.textContent).not.toMatch(/I review and (squash-)?merge|I merge/);
});
test('the case study says the autopilot is live, what it did and what it left to me', () => {
  const { container } = render(<Office />);
  const section = screen.getByRole('region', { name: 'Autopilot, live since December 23' });
  expect(section.querySelectorAll('article')).toHaveLength(6);
  expect(section).toHaveTextContent('It merged one by itself and left four to me.');
  expect(section.querySelectorAll('.office-log > li')).toHaveLength(6);
  expect(section).toHaveTextContent('Why those four kept new work from starting');
  for (const diagram of screen.getAllByRole('group', {
    name: /How the agent office fits together/,
  })) {
    expect(diagram).toHaveTextContent('Autopilot');
    expect(diagram).not.toHaveTextContent(/dry run/i);
  }
  // Autopilot merges some changes without me, so no line may say that I approve every merge.
  expect(container.textContent).not.toMatch(/review and my approval|still in dry run|would queue/);
});
test('the case study lists the scheduled jobs and the scripts, and leaves out the security ones', () => {
  render(<Office />);
  const schedule = screen.getByRole('region', { name: 'Scheduled jobs', hidden: true });
  expect(schedule.querySelectorAll('tbody tr')).toHaveLength(10);
  expect(schedule).toHaveTextContent('Daily, 3:30 AM');
  const scripts = screen.getByRole('region', { name: 'Command line scripts', hidden: true });
  expect(scripts.querySelectorAll('tbody code')).toHaveLength(13);
  for (const table of [schedule, scripts])
    expect(table).not.toHaveTextContent(/token|secret|\bkey\b|proxy|harden|firewall/i);
});
test('the case study tells the CPU story with a chart, its cause and the changes', () => {
  render(<Office />);
  const section = screen.getByRole('region', { name: 'Held to 30% CPU for 18 hours' });
  const chart = within(section).getByRole('img', { name: /CPU use per hour from December 28/ });
  const bars = [...chart.querySelectorAll('li')];
  expect(bars).toHaveLength(42);
  // The highlighted night starts at 10 PM and ends at 10 AM, and the server was limited around it.
  const idle = bars.filter((bar) => bar.classList.contains('idle'));
  expect(idle[0]).toHaveAttribute('data-hour', 'Dec 28, 10 PM: 25%');
  expect(idle.at(-1)).toHaveAttribute('data-hour', 'Dec 29, 9 AM: 25%');
  expect(bars[9]).toHaveAttribute('data-hour', 'Dec 28, 3 PM: 98%');
  expect(section.querySelectorAll('.office-log > li')).toHaveLength(6);
  expect(section).toHaveTextContent('2.4 of the 4 cores');
});
test('the case study says that the checks did not get faster', () => {
  const { container } = render(<Office />);
  const row = container.querySelector('#problem-browser-tests-twice')!;
  expect(row).toHaveTextContent('didn’t get faster');
  expect(row).toHaveTextContent('8.8 minutes, up from 6.9');
});
test('every problem has its own id, a day inside a stage and a kind, newest first', () => {
  expect(new Set(problems.map(({ id }) => id)).size).toBe(problems.length);
  const days = problems.map(({ day }) => day);
  expect(days).toEqual([...days].sort().reverse());
  const starts = stages.map(({ from }) => from);
  expect(starts).toEqual([...starts].sort().reverse());
  expect(days.at(-1)! >= starts.at(-1)!).toBe(true);
  for (const problem of problems) {
    expect(problem.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
    expect(kinds).toHaveProperty(problem.kind);
  }
});
test('the problems can be read by kind or by date, and an opened one stays open', () => {
  const { container } = render(<Office />);
  const list = within(container.querySelector<HTMLElement>('#all-problems')!);
  const ids = () => [...container.querySelectorAll('.problem')].map((row) => row.id);
  const groups = () =>
    list.getAllByRole('heading', { level: 4 }).map((heading) => heading.textContent);
  const all = problems.map(({ id }) => 'problem-' + id);
  expect(list.getByRole('radio', { name: 'By problem' })).toBeChecked();
  expect(groups()).toEqual(Object.values(kinds));
  expect(ids().sort()).toEqual([...all].sort());
  // In each kind the open problems come first.
  for (const group of container.querySelectorAll('.problem-list')) {
    const open = [...group.children].map((row) =>
      Boolean(row.querySelector('.problem-state.open')),
    );
    expect(open).toEqual([...open].sort((one, other) => Number(other) - Number(one)));
  }
  // The fix is on the row itself, before anything is opened.
  expect(container.querySelector('#problem-one-fix-only summary')).toHaveTextContent(
    'up to three times',
  );
  expect(container.querySelectorAll('.problem details[open]')).toHaveLength(0);
  fireEvent.click(list.getByRole('link', { name: 'disk space' }));
  fireEvent.click(list.getByRole('radio', { name: 'By date' }));
  expect(groups()).toEqual(stages.map(({ name }) => name));
  expect(ids()).toEqual(all);
  expect(container.querySelector('#all-problems')).toHaveTextContent('December 23 to 27, 2026');
  expect(container.querySelector('#problem-disk-fills-up details')).toHaveAttribute('open');
  // The groups no longer say the kind, so each row does.
  expect(container.querySelector('#problem-disk-fills-up summary')).toHaveTextContent(kinds.server);
});
test('a link to one problem opens it, and the open ones are named above the list', () => {
  history.replaceState(null, '', '#problem-disk-fills-up');
  const { container } = render(<Office />);
  expect(container.querySelector('#problem-disk-fills-up details')).toHaveAttribute('open');
  expect(container.querySelectorAll('.problem details[open]')).toHaveLength(1);
  const open = problems.filter((problem) => problem.open);
  const sentence = container.querySelector('#still-wrong')!;
  expect(sentence).toHaveTextContent(`${open.length} are still open`);
  expect([...sentence.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual(
    open.map(({ id }) => '#problem-' + id),
  );
  for (const link of container.querySelectorAll('main a[href^="#"]'))
    expect(container.querySelector(link.getAttribute('href')!), link.textContent).not.toBeNull();
  // The biggest problem has its story on the page, so its row leads there.
  expect(container.querySelector('#problem-cpu-limit a')).toHaveAttribute('href', '#cpu');
});
test('the problems travel to their new order where the browser can, and not with reduced motion', async () => {
  const start = vi.fn((apply: () => void) => {
    apply();
    return { finished: Promise.resolve() };
  });
  Object.defineProperty(document, 'startViewTransition', { value: start, configurable: true });
  const media = vi.spyOn(window, 'matchMedia');
  try {
    render(<Office />);
    fireEvent.click(screen.getByRole('radio', { name: 'By date' }));
    expect(start).toHaveBeenCalledOnce();
    expect(screen.getByRole('radio', { name: 'By date' })).toBeChecked();
    await waitFor(() => expect(document.documentElement).not.toHaveAttribute('data-regroup'));
    media.mockImplementation((query) => ({ matches: true, media: query }) as MediaQueryList);
    fireEvent.click(screen.getByRole('radio', { name: 'By problem' }));
    expect(start).toHaveBeenCalledOnce();
    expect(screen.getByRole('radio', { name: 'By problem' })).toBeChecked();
  } finally {
    media.mockRestore();
    Reflect.deleteProperty(document, 'startViewTransition');
  }
});
test('the case study dates its screenshots and figures', () => {
  render(<Office />);
  for (const view of ['Autopilot', 'Now', 'Today'])
    expect(screen.getByText(new RegExp(`^${view} view on December 23`))).toBeInTheDocument();
  expect(screen.getByText(/Phone alerts from ntfy in mid-December/)).toBeInTheDocument();
  expect(screen.getByText(/svaha-dispatch list from December 15/)).toBeInTheDocument();
  expect(screen.getByText(/Measured on December 13 and 14/)).toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(/last 7 days|last week|1 in 7/);
});
const screenshotsShown = () => [...document.querySelectorAll('.shot img')];
test('the case study names no network address or private network', () => {
  const { container } = render(<Office />);
  const alts = [...container.querySelectorAll('[alt]')].map((node) => node.getAttribute('alt'));
  const diagrams = [...container.querySelectorAll('.office-diagram svg')].map(
    (node) => node.textContent ?? '',
  );
  expect(diagrams).toHaveLength(4);
  for (const diagram of diagrams) expect(diagram.length).toBeGreaterThan(100);
  const text = [container.textContent, ...diagrams, ...alts].join('\n');
  expect(text).not.toMatch(/\b\d{1,3}(\.\d{1,3}){3}\b/);
  expect(text).not.toMatch(
    /tailscale|tailnet|ssh-(rsa|ed25519)|BEGIN [A-Z ]*KEY|\/(home|srv|etc|opt|root)\/|\.ts\.net|localhost|:\d{4,5}\b/i,
  );
});
test('the case study header tab follows the section being read', () => {
  const reached: string[] = [];
  placeSections(reached);
  render(<Office />);
  expect(currentLinks()).toEqual([]);
  for (const [section, tab] of [
    ['how', 'How it works'],
    ['problems', 'Problems'],
    ['autopilot', 'Autopilot'],
    ['limits', 'Limits'],
    ['status-page', 'Status page'],
    ['setup', 'VPS setup'],
    ['results', 'VPS setup'],
  ]) {
    reached.push(section);
    fireEvent.scroll(window);
    expect(currentLinks(), section).toEqual([tab]);
  }
});
test('every movement is off with reduced motion, and the timings are shared', () => {
  const read = (name: string) =>
    readFileSync(resolve(import.meta.dirname, '../src/shared/styles', name), 'utf8');
  for (const name of ['base.css', 'office.css']) {
    // Keep only what applies outside "no-preference" blocks: no keyframes or page changes there.
    let rest = read(name);
    for (;;) {
      const start = rest.indexOf('@media (prefers-reduced-motion: no-preference)');
      if (start < 0) break;
      let depth = 0,
        end = rest.indexOf('{', start);
      do {
        if (rest[end] === '{') depth += 1;
        if (rest[end] === '}') depth -= 1;
        end += 1;
      } while (depth);
      rest = rest.slice(0, start) + rest.slice(end);
    }
    expect(rest).not.toMatch(/@keyframes|@view-transition|animation: (?!none)|details-content/);
    // Colour changes and presses may stay, and the reduced-motion rule turns them off.
    for (const [rule] of rest.matchAll(/transition:[^;]+;/g))
      if (!rule.includes('none')) expect(rule).not.toMatch(/\d+m?s\b/);
  }
  expect(read('base.css')).toMatch(
    /prefers-reduced-motion: reduce\) \{[^}]*transition: none !important;\s*animation: none !important;/,
  );
});
test('the theme switch fades where the browser can, and not with reduced motion', () => {
  document.documentElement.dataset.theme = 'light';
  const start = vi.fn((apply: () => void) => apply());
  Object.defineProperty(document, 'startViewTransition', { value: start, configurable: true });
  const media = vi.spyOn(window, 'matchMedia');
  try {
    render(<Layout>Content</Layout>);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(start).toHaveBeenCalledOnce();
    expect(document.documentElement.dataset.theme).toBe('dark');
    media.mockImplementation((query) => ({ matches: true, media: query }) as MediaQueryList);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(start).toHaveBeenCalledOnce();
    expect(document.documentElement.dataset.theme).toBe('light');
  } finally {
    media.mockRestore();
    Reflect.deleteProperty(document, 'startViewTransition');
  }
});
test('each box in the drawings explains itself on hover, tap and keyboard focus', () => {
  render(<Office />);
  for (const drawing of [
    ...screen.getAllByRole('group', { name: /How the agent office fits together/ }),
    ...screen.getAllByRole('group', { name: /The production server/ }),
  ]) {
    const boxes = within(drawing).getAllByRole('button');
    // Tab stops once in a drawing, and the arrow keys move between its boxes.
    expect(boxes.filter((box) => box.getAttribute('tabindex') === '0')).toHaveLength(1);
    const notes = boxes.map((box) => {
      fireEvent.click(box);
      const note = screen.getByRole('tooltip');
      expect(box).toHaveAttribute('aria-describedby', note.id);
      return note.textContent;
    });
    for (const note of notes) expect(note?.length).toBeGreaterThan(10);
    expect(new Set(notes).size).toBe(boxes.length);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  }
  const [drawing] = screen.getAllByRole('group', { name: /How the agent office fits together/ });
  const box = within(drawing).getByRole('button', { name: 'Dispatcher' });
  // A finger opens the note with one tap and closes it with the next, or with a tap elsewhere.
  const tap = (target: Element) => {
    fireEvent.pointerDown(target, { pointerType: 'touch' });
    fireEvent.click(target);
  };
  tap(box);
  expect(screen.getByRole('tooltip')).toHaveTextContent('at most 2 agents at once');
  tap(box);
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  tap(box);
  fireEvent.pointerDown(document.body, { pointerType: 'touch' });
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  act(() => box.focus());
  expect(screen.getByRole('tooltip')).toHaveTextContent('Runs every minute');
  fireEvent.keyDown(box, { key: 'ArrowRight' });
  expect(document.activeElement).not.toBe(box);
  expect(document.activeElement).toHaveClass('diagram-box', 'open');
});
test('each piece below the screen comes in once when it is seen, and never waits with reduced motion', () => {
  type Entry = { target: Element; boundingClientRect: DOMRect; intersectionRect: DOMRect };
  const watched = new Set<Element>();
  const original = IntersectionObserver;
  let show: (target: Element, top: number, visible: number) => void = () => {};
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: Entry[]) => void) {
        show = (target, top, visible) => {
          const box = { top, height: 300 } as DOMRect;
          const seen = { height: visible } as DOMRect;
          callback([{ target, boundingClientRect: box, intersectionRect: seen }]);
        };
      }
      observe = (target: Element) => watched.add(target);
      unobserve = (target: Element) => watched.delete(target);
      disconnect = () => {};
    },
  );
  const media = vi.spyOn(window, 'matchMedia');
  try {
    const first = render(<Office />);
    const [near, far] = document.querySelectorAll('.office-steps > li');
    expect(watched).toContain(near);
    show(near, 200, 300);
    expect(near).not.toHaveAttribute('data-arrive');
    expect(watched).not.toContain(near);
    show(far, 900, 0);
    expect(far).toHaveAttribute('data-arrive', 'waiting');
    // A sliver at the bottom of the screen is too little to notice.
    show(far, 780, 20);
    expect(far).toHaveAttribute('data-arrive', 'waiting');
    show(far, 700, 100);
    expect(far).toHaveAttribute('data-arrive', 'now');
    expect(watched).not.toContain(far);
    fireEvent.animationEnd(far);
    expect(far).not.toHaveAttribute('data-arrive');
    first.unmount();
    watched.clear();
    media.mockImplementation((query) => ({ matches: true, media: query }) as MediaQueryList);
    render(<Office />);
    expect(watched.size).toBe(0);
  } finally {
    media.mockRestore();
    vi.stubGlobal('IntersectionObserver', original);
  }
});
test('each drawing can shrink to the screen and draws its own arrowheads', () => {
  const { container } = render(<Office />);
  // A hidden drawing can't lend its arrowhead, so each one has to define what it uses.
  for (const drawing of container.querySelectorAll('.office-diagram svg')) {
    const id = drawing.querySelector('marker')?.id;
    for (const arrow of drawing.querySelectorAll('.diagram-arrow'))
      expect(arrow).toHaveAttribute('marker-end', `url(#${id})`);
  }
  const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
  expect(new Set(ids).size).toBe(ids.length);
  // jsdom has no layout, so this checks the rules that shrink the drawing and swap the layouts.
  const css = readFileSync(resolve(import.meta.dirname, '../src/shared/styles/office.css'), 'utf8');
  expect(css).toMatch(/\.office-diagram svg \{[^}]*width: 100%;[^}]*height: auto;/);
  expect(css).toMatch(/\.diagram-tall \{\s*display: none;/);
  expect(css).toMatch(
    /@media \(width <= 999px\) \{\s*\.office-diagram \.diagram-wide \{\s*display: none;/,
  );
});

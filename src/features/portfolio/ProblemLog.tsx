import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { Choices } from '../../shared/ui/Choices';
import { CpuStory } from './OfficeCaseStudy';
import { kinds, problems, stages } from './problems';
import type { Problem } from './problems';

type View = 'date' | 'kind';
interface Group {
  key: string;
  title: string;
  range?: string;
  text?: string;
  items: readonly Problem[];
}

const format = (options: Intl.DateTimeFormatOptions) => {
  const formatter = new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' });
  return (day: string | number) => formatter.format(new Date(day));
};
const shortDay = format({ month: 'short', day: 'numeric' });
const longDay = format({ month: 'long', day: 'numeric' });
const month = format({ month: 'long' });
const dayOfMonth = format({ day: 'numeric' });
const year = format({ year: 'numeric' });

/** "December 23 to 27, 2026", or "Since December 28, 2026" for the current stage. */
function rangeOf(from: string, next?: string) {
  if (!next) return `Since ${longDay(from)}, ${year(from)}`;
  const last = Date.parse(next) - 24 * 60 * 60 * 1000;
  if (year(from) !== year(last))
    return `${longDay(from)}, ${year(from)} to ${longDay(last)}, ${year(last)}`;
  const end = month(from) === month(last) ? dayOfMonth(last) : longDay(last);
  return `${longDay(from)} to ${end}, ${year(from)}`;
}

const byKind: readonly Group[] = Object.entries(kinds).map(([kind, title]) => {
  const items = problems.filter((problem) => problem.kind === kind);
  // What is still open comes first, so it can't get lost further down.
  return {
    key: kind,
    title,
    items: [...items.filter(({ open }) => open), ...items.filter(({ open }) => !open)],
  };
});
const byDate: readonly Group[] = stages.map(({ from, name, text }, index) => {
  const next = stages[index - 1]?.from;
  return {
    key: from,
    title: name,
    range: rangeOf(from, next),
    text,
    items: problems.filter(({ day }) => day >= from && (!next || day < next)),
  };
});

const prefix = 'problem-';
const inAddress = () => location.hash.slice(1);

function Row({
  problem,
  kind,
  open,
  onOpen,
}: {
  problem: Problem;
  /** The kind of problem, where the list isn't grouped by it. */
  kind?: string;
  open: boolean;
  onOpen: (id: string, open: boolean) => void;
}) {
  const { details } = problem;
  const id = prefix + problem.id;
  const story = 'story' in details && details.story;
  const face = (
    <>
      <h5>{problem.title}</h5>
      <span className="problem-fix">
        {problem.fix}
        {story && <b className="problem-story">Read the whole story</b>}
      </span>
      <span className={problem.open ? 'problem-state open' : 'problem-state'}>
        {problem.open ? 'Open since ' : 'Fixed '}
        <time dateTime={problem.day}>{shortDay(problem.day)}</time>
      </span>
      {kind && <span className="problem-kind">{kind}</span>}
    </>
  );
  const place = { id, className: 'problem', style: { '--problem': id } as CSSProperties };
  if ('story' in details)
    return (
      <li {...place}>
        <a className="problem-face" href={'#' + details.story}>
          {face}
        </a>
      </li>
    );
  return (
    <li {...place}>
      <details open={open} onToggle={(event) => onOpen(id, event.currentTarget.open)}>
        <summary className="problem-face">{face}</summary>
        <div className="problem-more">
          {details.text.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="problem-links">
            {details.link && (
              <a className="text-link" href={'#' + details.link[0]}>
                {details.link[1]}
              </a>
            )}
            <a
              className="text-link"
              href={'#' + id}
              aria-label={'Link to this problem: ' + problem.title}
            >
              Link to this problem
            </a>
          </p>
        </div>
      </details>
    </li>
  );
}

// One list of problems in two orders. Each row already says what went wrong and what fixed it.
export function ProblemLog() {
  const [view, setView] = useState<View>('kind');
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => new Set([inAddress()]));
  const turn = useRef(0);
  const setOpen = useCallback((id: string, open: boolean) => {
    setOpened((before) => {
      if (before.has(id) === open) return before;
      const next = new Set(before);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  // A link to one problem opens it, also when it's already in the address and nothing changes there.
  useEffect(() => {
    const show = (id: string) => {
      if (id.startsWith(prefix)) setOpen(id, true);
    };
    const changed = () => show(inAddress());
    const clicked = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a[href^="#"]');
      if (link) show(link.getAttribute('href')!.slice(1));
    };
    window.addEventListener('hashchange', changed);
    document.addEventListener('click', clicked);
    return () => {
      window.removeEventListener('hashchange', changed);
      document.removeEventListener('click', clicked);
    };
  }, [setOpen]);

  // Where the browser can do it, the rows travel to their new place. It's the same list, sorted again.
  function regroup(next: View) {
    if (
      !('startViewTransition' in document) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setView(next);
      return;
    }
    turn.current += 1;
    const mine = turn.current;
    document.documentElement.dataset.regroup = '';
    void document
      .startViewTransition(() => flushSync(() => setView(next)))
      .finished.finally(() => {
        if (turn.current === mine) delete document.documentElement.dataset.regroup;
      });
  }

  const stillOpen = problems.filter((problem) => problem.open);
  return (
    <section className="block" id="problems" aria-labelledby="problems-heading">
      <div className="wrap">
        <div className="head">
          <h2 id="problems-heading">Problems and fixes</h2>
          <p>
            The biggest one comes first.{' '}
            <a href="#all-problems">All {problems.length} are below it</a>, and you can read them by
            problem or by date.
          </p>
        </div>
      </div>
      <CpuStory />
      <div className="wrap problems-all" id="all-problems">
        <h3 className="problem-title">All {problems.length} problems</h3>
        <p className="problem-open" id="still-wrong">
          {stillOpen.length} are still open:{' '}
          {stillOpen.map((problem, index) => (
            <span key={problem.id}>
              {index > 0 && (index === stillOpen.length - 1 ? ' and ' : ', ')}
              <a href={'#' + prefix + problem.id}>{problem.open}</a>
            </span>
          ))}
          .
        </p>
        <Choices<View>
          label="Read them"
          value={view}
          options={[
            ['kind', 'By problem'],
            ['date', 'By date'],
          ]}
          onChange={regroup}
        />
        {(view === 'date' ? byDate : byKind).map((group) => (
          <div className="problem-group" key={group.key}>
            <div className="problem-about">
              <h4 id={'group-' + group.key}>{group.title}</h4>
              {group.range && <p className="problem-range">{group.range}</p>}
              {group.text && <p>{group.text}</p>}
            </div>
            <ol className="problem-list" aria-labelledby={'group-' + group.key}>
              {group.items.map((problem) => (
                <Row
                  key={problem.id}
                  problem={problem}
                  kind={view === 'date' ? kinds[problem.kind] : undefined}
                  open={opened.has(prefix + problem.id)}
                  onOpen={setOpen}
                />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

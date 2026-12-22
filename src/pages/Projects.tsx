import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { Layout } from '../shared/ui/Layout';
import { demoLinks } from '../shared/ui/demoLinks';
import type { DemoId } from '../shared/ui/demoLinks';
import { Maze } from '../features/maze/Maze';
import { Queens } from '../features/queens/Queens';
import { Booking } from '../features/booking/Booking';
import { Sudoku } from '../features/sudoku/Sudoku';
import { CatViewer } from '../features/cats/CatViewer';
import { ChatDemo } from '../features/chat/ui/ChatDemo';
const demos: Record<DemoId, { title: string; description: string; Content: ComponentType }> = {
  'maze-section': {
    title: 'Maze & Pathfinding',
    description:
      'Compare breadth-first search with A* on the same grid. Both find a shortest route; A* uses distance to the finish to guide its search.',
    Content: Maze,
  },
  'queens-section': {
    title: 'N-Queens',
    description:
      'Place one queen in every row without sharing a column or diagonal. Watch the solver undo placements when a choice leads to a dead end.',
    Content: Queens,
  },
  'booking-section': {
    title: 'Booking conflict',
    description:
      'Two customers want the same 10:00 slot. Change their arrival delays and see which request claims it first.',
    Content: Booking,
  },
  'sudoku-section': {
    title: 'Sudoku Solver',
    description: 'Edit the clues and the Go backend solves the puzzle. Leave unknown cells empty.',
    Content: () => <Sudoku />,
  },
  'cats-section': {
    title: 'Cat GIFs',
    description:
      'A random GIF from CATAAS, loaded through the Go API. It plays only after you press Load cat GIF.',
    Content: CatViewer,
  },
  'chat-section': {
    title: 'IM Chat',
    description:
      'Try both sides of a live conversation. Each pane has a separate account session connected to the Go backend over WebSockets.',
    Content: () => <ChatDemo />,
  },
};
const first: DemoId = 'maze-section';
const demoFor = (hash: string) => demoLinks.find(([id]) => id === hash.slice(1))?.[0];
function useDemo() {
  const [state, setState] = useState(() => {
    const current = demoFor(location.hash) || first;
    return { current, visited: [current] };
  });
  useEffect(() => {
    const change = () => {
      // Other anchors, such as the skip link, leave the chosen demo in place.
      const next = demoFor(location.hash) || (location.hash ? undefined : first);
      if (next)
        setState(({ visited }) => ({
          current: next,
          visited: visited.includes(next) ? visited : [...visited, next],
        }));
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return state;
}
export function Projects() {
  const { current, visited } = useDemo();
  const shown = useRef(current);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (shown.current === current) return;
    shown.current = current;
    // Following a link to another demo leaves focus nowhere, so move it to the new heading.
    document.getElementById(current + '-title')?.focus({ preventScroll: true });
  }, [current]);
  return (
    <Layout demo={current}>
      <main id="main" className="demos">
        <div className="wrap demo-intro">
          <a className="text-link" href="index.html#projects">
            Back to portfolio
          </a>
          <h1>Demos</h1>
          <p>
            Pathfinding, N-Queens and booking run in your browser. Sudoku, cat GIFs and chat use my
            Go API.
          </p>
        </div>
        {demoLinks.map(([id], index) => {
          const { title, description, Content } = demos[id];
          const previous = demoLinks[index - 1],
            next = demoLinks[index + 1];
          return (
            <section
              key={id}
              id={id}
              className="wrap demo"
              aria-labelledby={id + '-title'}
              hidden={current !== id}
            >
              <div className="demo-heading">
                <h2 id={id + '-title'} tabIndex={-1}>
                  {title}
                </h2>
                <p>{description}</p>
              </div>
              {/* Mounted on the first visit and kept, so sessions and input survive switching. */}
              {visited.includes(id) && (
                <div className="panel">
                  <Content />
                </div>
              )}
              <nav className="pager" aria-label="More demos">
                {previous && (
                  <a className="button" href={'#' + previous[0]}>
                    Previous: {previous[1]}
                  </a>
                )}
                {next && (
                  <a className="button" href={'#' + next[0]}>
                    Next: {next[1]}
                  </a>
                )}
              </nav>
            </section>
          );
        })}
      </main>
    </Layout>
  );
}

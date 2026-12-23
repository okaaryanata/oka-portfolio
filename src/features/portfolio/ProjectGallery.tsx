import { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { findPath } from '../algorithms/core';
import { presetWalls } from '../maze/preset';
import { sample, solveBoard } from '../sudoku/model';
import { useCatGif } from '../cats/useCatGif';
import { errorMessage } from '../../shared/api';
const queenColumns = [0, 4, 7, 5, 2, 6, 1, 3];
const walls = presetWalls(),
  route = new Set(findPath({ width: 15, height: 9, start: 15, finish: 133, walls }, true).path);
const chatPreview = (
  <div className="chat-preview" aria-hidden="true">
    <span className="own">
      Hello from Demo A<small>10:02 · Read</small>
    </span>
    <span>
      Hello from Demo B<small>10:03</small>
    </span>
  </div>
);
function SimpleCard({ index }: { index: number }) {
  const data = [
    {
      category: 'Real-time messaging',
      title: 'IM Chat Demo',
      description:
        'Send, edit and pin messages between two demo accounts, with typing status and delivery receipts. Built with Go, WebSockets and SQLite.',
      href: 'chat-section',
      button: 'Try the chat demo',
      visual: chatPreview,
    },
    {
      category: 'Graph search',
      title: 'Maze & Pathfinding',
      description:
        'Draw walls, move the endpoints, and compare BFS and A* by route length and cells explored.',
      href: 'maze-section',
      button: 'Try the maze',
      visual: (
        <div className="maze-preview" aria-hidden="true">
          {Array.from({ length: 135 }, (_, i) => (
            <span
              key={i}
              className={
                i === 15 || i === 133
                  ? 'endpoint'
                  : walls.has(i)
                    ? 'wall'
                    : route.has(i)
                      ? 'route'
                      : ''
              }
            />
          ))}
        </div>
      ),
    },
    {
      category: 'Backtracking',
      title: 'N-Queens Visualizer',
      description:
        'Watch a solver place queens on boards from 4×4 to 8×8, and step back when it hits a dead end.',
      href: 'queens-section',
      button: 'Try N-Queens',
      visual: (
        <div className="queens-preview" aria-hidden="true">
          {Array.from({ length: 64 }, (_, i) => (
            <span key={i} className={(Math.floor(i / 8) + (i % 8)) % 2 ? 'alt' : ''}>
              {queenColumns[Math.floor(i / 8)] === i % 8 ? '♛' : ''}
            </span>
          ))}
        </div>
      ),
    },
    {
      category: 'Concurrency',
      title: 'Booking Conflict Simulator',
      description:
        'Two customers ask for the same slot and the first request gets it. It’s a simulation in your browser.',
      href: 'booking-section',
      button: 'Run the booking demo',
      visual: (
        <div className="booking-diagram">
          <div className="preview-slot">
            <span>10:00 appointment</span>
            <strong>One available slot</strong>
          </div>
          <div className="preview-requests">
            <div>
              <span>Customer A · 300 ms</span>
              <strong className="preview-conflict">Conflict</strong>
            </div>
            <div>
              <span>Customer B · 100 ms</span>
              <strong className="preview-confirmed">Confirmed</strong>
            </div>
          </div>
        </div>
      ),
    },
  ][index];
  return (
    <ProjectCard
      {...data}
      id={index === 0 ? 'im-chat' : undefined}
      size={index === 0 ? 'feature' : 'third'}
      actions={
        <a
          className={index === 0 ? 'button primary' : 'button'}
          href={'projects.html#' + data.href}
        >
          {data.button}
        </a>
      }
    />
  );
}
function SudokuCard() {
  const [cells, setCells] = useState([...sample].map(Number)),
    [status, setStatus] = useState(''),
    [busy, setBusy] = useState(false),
    [solved, setSolved] = useState(false);
  async function solve() {
    if (solved) {
      setCells([...sample].map(Number));
      setSolved(false);
      setStatus('Sample reset.');
      return;
    }
    setBusy(true);
    try {
      const result = await solveBoard(
        Array.from({ length: 9 }, (_, r) => cells.slice(r * 9, r * 9 + 9)),
      );
      setCells(result.flat());
      setSolved(true);
      setStatus('Sample solved.');
    } catch (e) {
      setStatus('Could not solve the sample. ' + errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <ProjectCard
      id="sudoku"
      size="half"
      category="Constraint solving"
      title="Sudoku Solver"
      description="Solve the sample puzzle here, or enter your own clues in the full solver."
      visual={
        <div className="sudoku-preview" aria-hidden="true">
          {cells.map((c, i) => (
            <span key={i} className={c && sample[i] === '0' ? 'filled' : ''}>
              {c || ''}
            </span>
          ))}
        </div>
      }
      actions={
        <>
          <button className="button" disabled={busy} onClick={() => void solve()}>
            {busy ? 'Solving…' : solved ? 'Reset sample' : 'Solve sample'}
          </button>
          <a className="text-link" href="projects.html#sudoku-section">
            Open full solver
          </a>
        </>
      }
      status={status}
    />
  );
}
function CatCard() {
  const cat = useCatGif();
  return (
    <ProjectCard
      id="cat-gifs"
      size="half"
      category="Just for fun"
      title="Cat GIFs"
      description="Loads a random cat GIF from CATAAS."
      visual={
        <img
          src={cat.src}
          width={256}
          height={144}
          alt={
            cat.playing
              ? 'Random cat GIF'
              : 'Pixel-art orange cat lounging with its tail curled upward'
          }
        />
      }
      actions={
        <>
          <button
            className="button"
            disabled={cat.busy}
            aria-pressed={cat.playing}
            onClick={() => (cat.playing ? cat.stop() : void cat.load())}
          >
            {cat.playing ? 'Stop animation' : 'Load cat GIF'}
          </button>
          <button className="button" disabled={cat.busy} onClick={() => void cat.load()}>
            Another cat
          </button>
          <a className="text-link" href="projects.html#cats-section">
            Open GIF viewer
          </a>
        </>
      }
      status={cat.status}
    />
  );
}
function MarketplaceCard() {
  return (
    <ProjectCard
      id="kaarya"
      size="feature"
      category="Service marketplace"
      title="Kaarya"
      badge="Coming soon"
      description="A marketplace I’m building for booking local services in Bali: spa, beauty, classes and experiences."
      visual={
        <div className="marketplace-preview" aria-hidden="true">
          <img src="/kaarya-preview.jpg" alt="" />
          <div>
            <strong>Find a service in Bali</strong>
            <span>Spa</span>
            <span>Beauty</span>
            <span>Classes</span>
            <span>Experiences</span>
          </div>
        </div>
      }
      actions={
        <a className="button" href="https://kaarya.id" target="_blank" rel="noopener noreferrer">
          Open Kaarya
        </a>
      }
    />
  );
}
function AgentOfficeCard() {
  return (
    <ProjectCard
      id="agent-office"
      size="wide"
      category="AI tooling"
      title="AI agent office on a VPS"
      badge="Case study"
      description="Claude Code and Codex agents take Trello cards from a queue, work in separate checkouts, and open pull requests that pass the same checks as CI. The write-up covers the server, the limits, the autopilot’s first night and what still goes wrong."
      visual={
        <div className="office-preview" aria-hidden="true">
          <p>
            <span>Trello card</span>→<span>Queue</span>→<span>Dispatcher</span>
          </p>
          <div>
            <span className="frontend">
              <b>Frontend</b>Claude · testing
            </span>
            <span className="backend">
              <b>Backend</b>Codex · coding
            </span>
            <span className="free">
              <b>Next card</b>waiting
            </span>
          </div>
          <p>
            →<span className="passed">Pull request · checks passed</span>→
            <span>Review and merge</span>
          </p>
        </div>
      }
      actions={
        <a className="button primary" href="office.html">
          Read the case study
        </a>
      }
    />
  );
}
export function SelectedWork() {
  return (
    <section className="wrap block" id="work" aria-labelledby="work-heading">
      <div className="head">
        <h2 id="work-heading">Selected work</h2>
        <p>
          A chat demo you can try, a marketplace I’m building, and the server that runs my coding
          agents.
        </p>
      </div>
      <div className="features">
        <AgentOfficeCard />
        <SimpleCard index={0} />
        <MarketplaceCard />
      </div>
    </section>
  );
}
export function MoreProjects() {
  return (
    <section className="wrap block" id="projects" aria-labelledby="projects-heading">
      <div className="head">
        <h2 id="projects-heading">More projects</h2>
        <p>
          Small demos you can try in the browser. <a href="projects.html">See all demos</a>
        </p>
      </div>
      <div className="card-grid">
        <SimpleCard index={1} />
        <SimpleCard index={2} />
        <SimpleCard index={3} />
        <SudokuCard />
        <CatCard />
      </div>
    </section>
  );
}

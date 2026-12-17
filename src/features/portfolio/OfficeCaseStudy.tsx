import { MailIcon } from '../../shared/ui/icons';
import { screenshots, terminals, vpsSize } from './officeContent';
import type { Screenshot, TerminalOutput } from './officeContent';
import { OfficeDiagram } from './OfficeDiagram';
function Shot({ shot }: { shot: Screenshot }) {
  return (
    <figure className={shot.className ? 'shot ' + shot.className : 'shot'}>
      <a href={shot.src}>
        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
      </a>
      <figcaption>
        {shot.caption}{' '}
        <a className="text-link" href={shot.src}>
          Open full size
        </a>
      </figcaption>
    </figure>
  );
}
function Terminal({ terminal }: { terminal: TerminalOutput }) {
  return (
    <figure className="terminal">
      <div className="terminal-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      {/* Wide output scrolls sideways on phones, so the block takes keyboard focus. */}
      <pre tabIndex={0} aria-label={'Output of ' + terminal.command}>
        <code>
          <span className="terminal-prompt">$ {terminal.command}</span>
          {'\n' + terminal.output}
        </code>
      </pre>
      <figcaption>{terminal.caption}</figcaption>
    </figure>
  );
}
const steps = [
  ['Card', 'A card or a short note says what to build, for which role and model.'],
  ['Queue', 'Only queued jobs run. A daily limit caps new ones.'],
  ['Start', 'When a slot is free, the job starts in its own worktree.'],
  ['Code', 'The agent codes and tests as a Linux user with no GitHub access.'],
  ['Check', 'The same checks as CI run. If they fail, nothing is pushed.'],
  ['Pull request', 'GitHub CI runs. A second agent reviews risky changes.'],
  ['Merge', 'Squash merge after CI and review. Worker agents can’t merge or deploy.'],
] as const;
const roles = [
  [
    'Lead',
    'Claude',
    'Turns my plans into cards, briefs the other agents, reviews and merges when checks pass',
  ],
  [
    'Spec and design',
    'Claude',
    'Writes the spec and the technical design, then splits the work into small cards',
  ],
  [
    'Frontend, design, docs',
    'Claude',
    'One card per pull request. Design jobs make HTML mockups with screenshots',
  ],
  [
    'Backend, DevSecOps',
    'Codex',
    'Go code and infrastructure scripts, with the network turned off',
  ],
  ['QA', 'Codex or Claude', 'Reviews a change another session wrote. Reports only, never commits'],
] as const;
const limits = [
  [
    'Separate worker user',
    'Code jobs run as a Linux user with no GitHub key and no access to my logins. The worker can’t push to GitHub itself. The dispatcher pushes only changes that passed the checks.',
  ],
  [
    'Internet allow list',
    'That user can only reach the model APIs and package registries. A proxy and a firewall rule block the rest.',
  ],
  [
    'Protected main',
    'The only way into main is a pull request with the required check passing. Squash merge only, no force push.',
  ],
  [
    '400-line limit',
    'The dispatcher rejects a change over 400 lines before it’s pushed, so big cards have to be split. When a change can’t be split, Codex runs outside the queue and the same checks apply.',
  ],
  [
    'No public ports',
    'I reach the server over a private network only. It has no production access, and I deploy to production by hand.',
  ],
  [
    'Limits in one file',
    'Workers at once, new jobs per day and runs on expensive models are set in one config file. The dispatcher enforces them.',
  ],
] as const;
const setup = [
  [
    'Install the tools',
    'Go, Node, Docker, Claude Code, Codex and my office scripts, from one script.',
  ],
  [
    'Lock down access',
    'No public ports, private network only, and secrets in a folder only root can read.',
  ],
  [
    'Rootless Docker',
    'Each worktree gets its own Compose project and ports, so two jobs can run tests at the same time.',
  ],
  [
    'Restrict the worker user',
    'No GitHub key, internet through the allow list, and a script that checks both.',
  ],
  [
    'CI runners',
    'Two self-hosted GitHub Actions runners. Heavy checks share a slot limit, and the slowest tests run nightly.',
  ],
  [
    'Monitoring',
    'Every 10 minutes a script checks for stuck jobs, disk, memory, swap, load and Docker, and alerts my phone. A stopped CI runner shows on the status page.',
  ],
  [
    'Backups',
    'An encrypted backup goes to Google Drive every day, and I get a reminder before an access token expires.',
  ],
  [
    'Benchmark',
    'Before and after each round of changes, I run a benchmark with fake agents. It uses no tokens.',
  ],
] as const;
const stillWrong = [
  'About 1 in 7 jobs from a card ends without a usable result.',
  '39% of pull requests failed CI on the first push last week.',
  'Codex doesn’t report its cost yet, so the cost figures cover Claude only.',
] as const;
const results = [
  ['71 to 198', 'Jobs per hour with 1 agent and with 3'],
  ['136\u00a0s to 28\u00a0s', 'Median wait in the queue with 1 agent and with 3'],
  ['About 2\u00a0GB', 'Peak memory with 3 agents'],
  [
    '278\u00a0KB to 18\u00a0KB',
    'API spec in an agent’s prompt after I sent only the parts its card needs',
  ],
] as const;
export function OfficeHero() {
  return (
    <>
      <div className="wrap office-back">
        <a className="text-link" href="index.html#work">
          Back to portfolio
        </a>
      </div>
      <section className="wrap hero office-hero" aria-labelledby="office-title">
        <div>
          <p className="kind">
            Case study <span className="badge">Personal project</span>
          </p>
          <h1 id="office-title">A small server that runs my AI coding agents</h1>
          <p className="lead">
            I’m building a startup on my own. I set up a VPS where Claude Code and Codex pick up
            Trello cards, write the code in separate checkouts, and open pull requests. A Claude
            session I work with turns my plans into cards and checks each pull request. I set the
            rules and make the product calls.
          </p>
          <dl className="office-facts">
            <div>
              <dt>Role</dt>
              <dd>Built and run by me</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>Bash, Python, Claude Code, Codex, GitHub Actions, Docker</dd>
            </div>
            <div>
              <dt>Server</dt>
              <dd>Ubuntu 24.04 VPS</dd>
            </div>
          </dl>
        </div>
        <Terminal terminal={terminals.status} />
      </section>
      <section className="band case office-summary" aria-label="Summary">
        <div className="wrap">
          <div>
            <p className="kind">Problem</p>
            <p>
              Running more than one AI coding session at a time made my MacBook Air overheat. I also
              had to stay at the laptop to start each session and answer its questions.
            </p>
          </div>
          <div>
            <p className="kind">What I built</p>
            <p>
              A job queue on the VPS. A card goes into the queue, and a dispatcher starts an agent
              for it when a slot is free. Each agent gets one card, one role and its own git
              worktree.
            </p>
          </div>
          <div>
            <p className="kind">Result</p>
            <p>
              The agents work while I’m away from the laptop. In the last 7 days, 33 pull requests
              went through CI and 20 passed on the first push. Nothing reaches main without a pull
              request, green CI and a review. I deploy to production by hand.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export function OfficeFlow() {
  return (
    <section className="wrap block" id="how" aria-labelledby="how-heading">
      <div className="head">
        <h2 id="how-heading">From Trello card to merged pull request</h2>
        <p>
          Each card gets a fresh session that starts from the card text and the latest main. Agents
          don’t keep long chats.
        </p>
      </div>
      <ol className="office-steps">
        {steps.map(([title, text], index) => (
          <li key={title}>
            <b>
              {index + 1}. {title}
            </b>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <h3 className="office-subhead">Roles</h3>
      <div className="office-table" role="region" aria-label="Roles" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Agent</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {roles.map(([role, agent, work]) => (
              <tr key={role}>
                <th scope="row">{role}</th>
                <td>{agent}</td>
                <td>{work}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
export function OfficeLimits() {
  return (
    <section className="wrap block" id="limits" aria-labelledby="limits-heading">
      <div className="head">
        <h2 id="limits-heading">Limits on what the agents can do</h2>
        <p>
          Nobody watches the agents while they work, so I put the limits in the server setup and in
          GitHub settings. A rule in a prompt is easy for an agent to skip.
        </p>
      </div>
      <div className="office-cards">
        {limits.map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="office-note">
        The agents also have a list of blocked commands. It stops common mistakes, but an agent can
        get around it, for example by editing a Makefile and running it. The separate user, branch
        protection, CI and the review before merge are what actually stop a bad change.
      </p>
    </section>
  );
}
export function OfficeStatusPage() {
  return (
    <section className="office-wash" id="status-page" aria-labelledby="status-heading">
      <div className="wrap block">
        <div className="head">
          <h2 id="status-heading">Status page</h2>
          <p>
            A read-only page I check on my phone. It lists what needs me first, then running jobs,
            today’s cost per merged pull request, CI runners and server health.
          </p>
        </div>
        <div className="office-shots">
          <Shot shot={screenshots.today} />
          <Shot shot={screenshots.server} />
        </div>
        <Shot shot={screenshots.alerts} />
        <h3 className="office-subhead">From the terminal</h3>
        <p className="office-note office-lead-in">
          When I’m already in an SSH session, <code>svaha-status</code> (at the top of this page)
          and <code>svaha-dispatch list</code> give me the same picture without opening the page.
        </p>
        <Terminal terminal={terminals.dispatch} />
      </div>
    </section>
  );
}
export function OfficeSetup() {
  return (
    <section className="wrap block" id="setup" aria-labelledby="setup-heading">
      <div className="office-setup">
        <div>
          <h2 id="setup-heading">Setting up the VPS</h2>
          <p className="office-intro">
            A bootstrap script installs the tools on a fresh Ubuntu 24.04 server, without any
            logins. I did the rest in small steps. A read-only check script lists any step that’s
            still missing.
          </p>
          <div className="office-server">
            <p className="kind">Server</p>
            <p>
              {vpsSize}. Ubuntu 24.04, two self-hosted CI runners, 2 agents at once. The benchmark
              shows a third fits.
            </p>
          </div>
        </div>
        <ol>
          {setup.map(([title, text], index) => (
            <li key={title}>
              <b aria-hidden="true">{index + 1}</b>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <h3 className="office-subhead">How it fits together</h3>
      <OfficeDiagram />
      <h2 className="office-results-title" id="still-wrong">
        What still goes wrong
      </h2>
      <ul className="office-wrong">
        {stillWrong.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <h2 className="office-results-title" id="results">
        Benchmark results
      </h2>
      <dl className="office-results">
        {results.map(([value, label]) => (
          <div key={value}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="office-note">
        The benchmark uses fake agents, so the numbers measure the queue and the server, not model
        speed.
      </p>
      <div className="actions office-end">
        <a className="button" href="index.html#work">
          Back to portfolio
        </a>
        <a className="button primary" href="mailto:okaaryanata@gmail.com">
          <MailIcon />
          Email me
        </a>
      </div>
    </section>
  );
}

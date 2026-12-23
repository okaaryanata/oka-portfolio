import { MailIcon } from '../../shared/ui/icons';
import { screenshots, terminals, vpsSize } from './officeContent';
import type { Screenshot, TerminalOutput } from './officeContent';
import { OfficeDiagram, ProductionDiagram } from './OfficeDiagram';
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
function Cards({ items }: { items: readonly (readonly [title: string, text: string])[] }) {
  return (
    <div className="office-cards">
      {items.map(([title, text]) => (
        <article key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
function Table({
  label,
  columns,
  rows,
  code,
}: {
  label: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  /** The first column holds commands. */
  code?: boolean;
}) {
  return (
    <div className="office-table" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{code ? <code>{name}</code> : name}</th>
              {cells.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const steps = [
  ['Card', 'A Trello card says what to build, for which role, and what could go wrong.'],
  ['Queue', 'Autopilot fills the queue from the Ready list, up to 40 new jobs a day.'],
  ['Start', 'When a slot is free, the job starts in its own copy of the code.'],
  ['Code', 'The agent codes and tests as a Linux user with no GitHub access.'],
  [
    'Check',
    'The same checks as CI run. If they fail, the agent gets one try to fix it. Nothing is pushed until they pass.',
  ],
  ['Pull request', 'GitHub CI runs, then a second agent reviews the change.'],
  [
    'Merge',
    'Autopilot merges small, low-risk changes. Everything else waits for my approval. The code workers can’t merge or deploy.',
  ],
] as const;
const roles = [
  [
    'Lead',
    'Claude',
    'Turns my plans into cards, briefs the other agents, checks the queue, reviews the pull requests autopilot leaves to me, and merges them once I approve',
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
const autopilot = [
  [
    'Pick the next card',
    'Every 5 minutes, after the dispatcher, it reads the Ready list in Trello and queues the highest priority cards that fit the limits. It keeps one job slot free for reviews.',
  ],
  [
    'Ask for a review',
    'When CI passes, it asks a separate agent to review the pull request. The reviewer has to check every risk written on the card and show evidence for each one.',
  ],
  [
    'Pass on questions',
    'When a worker stops with a question, it moves the card to Blocked, posts the question there and alerts my phone.',
  ],
  [
    'Try one fix',
    'When CI or the review fails, it sends the details back to the same agent once. If that fails too, it stops and waits for me.',
  ],
  [
    'Merge only small, low-risk changes',
    'It needs green CI, a passed review, and only low-risk files, such as web page code, tests and images. A separate account checks the change again before the merge. Most backend code waits for me, and so do sign-in, payments, database changes and server setup.',
  ],
  ['Stay out of releases', 'It can’t release or deploy. I still do that by hand.'],
] as const;
const firstNight = [
  ['2:15 AM', 'I turned it on, and it queued four cards.'],
  [
    '2:55 AM',
    'It merged its first change, a small text fix on the home page. CI was green and the review had passed.',
  ],
  [
    '3:05 AM',
    'It queued a fifth card. A backend change failed its review, because the reviewer had no database to run the tests on. Autopilot sent it back to the agent.',
  ],
  [
    '3:15 AM',
    'The agent found nothing to change, so autopilot stopped and moved the card to Blocked.',
  ],
  [
    '3:20 AM',
    'Four pull requests were now waiting for me, because they touch files autopilot isn’t allowed to merge. Each one holds a job slot, so it started nothing new.',
  ],
  [
    '9:12 AM',
    'The lead session ran the API checks on all four together, and I approved them. Three minutes later autopilot queued four more cards.',
  ],
] as const;
const limits = [
  [
    'Separate worker user',
    'Code jobs run as a Linux user with no GitHub key and no access to my GitHub login. The worker can’t push to GitHub itself. The dispatcher pushes only changes that passed the checks.',
  ],
  [
    'Internet allow list',
    'That user can only reach the model APIs, package registries and the downloads its tests need. A proxy and a firewall rule block the rest.',
  ],
  [
    'Protected main',
    'The only way into main is a pull request with the required check passing. Squash merge only, no force push.',
  ],
  [
    'Size limit',
    'The dispatcher rejects a change over 1,000 lines before it’s pushed. The repo rules tell agents to stay within 400, because small pull requests are easier to review. Bigger cards get split.',
  ],
  [
    'No public ports',
    'The server has no public ports, and I connect over a private network. It has no production access.',
  ],
  [
    'Limits in one file',
    '2 agents at once, 5 active jobs and 40 new jobs a day are set in one config file, with a lower cap for expensive models. The dispatcher enforces them.',
  ],
] as const;
const setup = [
  [
    'Install the tools',
    'Go, Node, Docker, Claude Code, Codex and my office scripts, from one script.',
  ],
  [
    'Lock down access',
    'No public ports, private network only, and no production keys on this server.',
  ],
  [
    'Rootless Docker',
    'Docker runs without root. Tests that need a database start their own and throw it away after.',
  ],
  [
    'Restrict the worker user',
    'No GitHub key, internet through the allow list, and a script that checks both.',
  ],
  [
    'CI runners',
    'Four self-hosted GitHub Actions runners: two for the product, one for the office scripts and one for another project. Heavy checks share a slot limit, and the slowest tests run nightly.',
  ],
  [
    'CI checks',
    'Each pull request runs the checks its files need: gitleaks for secrets, OSV and govulncheck for known vulnerabilities, golangci-lint with gosec, Redocly for the API contract, Vitest, Playwright, and API tests on PostGIS.',
  ],
  [
    'Code map',
    'Agents look up functions in a map of the repo (codebase-memory) instead of reading whole files. It’s refreshed after merges.',
  ],
  [
    'Monitoring',
    'Scheduled checks alert my phone when something is wrong. Beszel keeps the charts for this dev server.',
  ],
  ['Backups', 'The office’s own data is encrypted before it goes to Google Drive.'],
  [
    'Benchmark',
    'I measured the first rounds of changes with fake agents, which use no tokens. The last run was December 14.',
  ],
] as const;
// Only what is switched on. Times are WITA, and the server itself runs on UTC.
const schedule = [
  ['Dispatcher', 'Every 5 minutes', 'Starts queued jobs when a slot is free.'],
  [
    'Autopilot',
    'Every 5 minutes, after the dispatcher',
    'Queues the next cards, asks for reviews and merges small, low-risk changes. At 7:00 AM it also sends me a summary.',
  ],
  [
    'Status page data',
    'Every minute',
    'Collects the job, CI and server figures that the status page shows.',
  ],
  [
    'Health check',
    'Every 10 minutes',
    'Looks for stuck jobs and checks disk, memory, swap, load and Docker. Alerts my phone.',
  ],
  [
    'Site check',
    'Every 5 minutes',
    'Opens my public sites from outside and alerts my phone when one doesn’t answer.',
  ],
  ['Nightly CI', 'Daily, 3:00 AM', 'Runs the slowest checks for the product repo.'],
  [
    'Cleanup',
    'Daily, 3:30 AM',
    'Removes finished checkouts and old job folders. It keeps work that exists nowhere else.',
  ],
  [
    'Office backup',
    'Daily, 4:07 AM',
    'Encrypts the office’s own data and sends it to Google Drive.',
  ],
  ['CI cache', 'Daily, 8:00 AM', 'Saves copies of the GitHub Actions that the CI runners use.'],
] as const;
const commands = [
  ['svaha-queue', 'Puts one card in the queue, from the lead session or by hand.'],
  [
    'svaha-dispatch',
    'Runs the queue. It also lists jobs, shows a worker’s questions, follows a log, and cancels or holds a job.',
  ],
  ['svaha-autopilot', 'Runs one round of autopilot.'],
  ['svaha-status', 'Shows the server and the queue on one screen.'],
  ['svaha-verify', 'Runs the CI checks on a change before it’s pushed.'],
  ['svaha-pr-size', 'Counts how many lines a pull request would change.'],
  ['svaha-contract', 'Cuts the API spec down to the parts one job needs.'],
  ['svaha-heavy', 'Makes heavy commands wait their turn, so jobs don’t slow each other down.'],
  ['svaha-worktree', 'Makes a separate checkout for a task from the latest main.'],
  ['svaha-map', 'Refreshes the code map after merges.'],
  ['svaha-sweep', 'Shows what the nightly cleanup would remove, and how much space that frees.'],
  ['office-bench', 'Measures the office before and after a change with fake agents.'],
] as const;
const stillWrong = [
  'In the week to December 23, 73 of 183 jobs ended without a merged change or a finished report. 40 failed my checks, 24 stopped to ask a question, and 9 failed or had their pull request closed.',
  '13 of 128 pull requests didn’t pass CI on the first push that week.',
  'Codex doesn’t report its cost yet, so the cost figures cover Claude only.',
  'Autopilot has only one night behind it. On backend work I’m still the one who holds things up, because most of those changes wait for me.',
  'With Codex paused by choice, all backend work went to the most expensive Claude model. I set my own cap on how many jobs that model can start in a day. By 9:25 on the first morning it had reached my cap, and the next cards had to wait.',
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
            Trello cards, write the code in separate checkouts, and open pull requests. An autopilot
            picks the next card and merges the small, low-risk changes. I set the rules, make the
            product calls and approve the rest.
          </p>
          <dl className="office-facts">
            <div>
              <dt>Role</dt>
              <dd>Built and run by me</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>Bash, Python, Claude Code, Codex, Trello, GitHub Actions, Docker</dd>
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
              for it when a slot is free. Each agent gets one card, one role and its own copy of the
              code.
            </p>
          </div>
          <div>
            <p className="kind">Result</p>
            <p>
              The agents work while I’m away from the laptop. In the week to December 23, 128 pull
              requests in the product repo went through CI and 115 passed on the first push. Every
              change needs a pull request, green CI and a review. Autopilot can merge the small,
              low-risk ones, and the rest need my approval.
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
            <i aria-hidden="true">{index + 1}</i>
            <b>{title}</b>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <h3 className="office-subhead">How it fits together</h3>
      <OfficeDiagram />
      <h3 className="office-subhead">Roles</h3>
      <Table label="Roles" columns={['Role', 'Agent', 'What it does']} rows={roles} />
      <p className="office-note">
        If Codex is paused or reaches its usage limit, backend jobs and their reviews run on Claude.
        The reviewer is still a separate session then, but not a different tool. I paused Codex on
        purpose until January 4, 2027, because my Claude usage limit was doubled until then and I
        wanted to use the extra.
      </p>
    </section>
  );
}
export function OfficeAutopilot() {
  return (
    <section className="wrap block" id="autopilot" aria-labelledby="autopilot-heading">
      <div className="head">
        <h2 id="autopilot-heading">Autopilot, live since December 23</h2>
        <p>
          The dispatcher runs the queue, but someone still has to fill it, read the results and
          follow up on failures. Autopilot is a script that does that. It spent most of December 22
          in dry run, where it only logged what it would do, and then I turned it on.
        </p>
      </div>
      <Cards items={autopilot} />
      <div className="office-night">
        <div>
          <h3>The first night</h3>
          <p className="office-note office-lead-in">
            It queued five cards, and all five became pull requests. It merged one by itself and
            left four to me. Times are WITA (UTC+8).
          </p>
          <ol className="office-log">
            {firstNight.map(([time, text]) => (
              <li key={time}>
                <b>{time}</b>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
        <Shot shot={screenshots.autopilot} />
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
      <Cards items={limits} />
      <p className="office-note">
        The agents also have a list of blocked commands. It catches common mistakes, but I don’t
        rely on it. The separate user, branch protection, CI and the review before merge are there
        to stop a bad change.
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
            A read-only page I check on my phone. I rebuilt it on December 22. It has five views:
            what needs me now, today’s jobs, the last 30 days, what autopilot decided, and the
            server.
          </p>
        </div>
        <div className="office-shots">
          <Shot shot={screenshots.now} />
          <Shot shot={screenshots.today} />
        </div>
        <div className="office-away">
          <Shot shot={screenshots.alerts} />
          <div>
            <h3>From the terminal</h3>
            <p className="office-note office-lead-in">
              When I’m already in an SSH session, <code>svaha-status</code> (at the top of this
              page) and <code>svaha-dispatch list</code> give me the same picture without opening
              the page.
            </p>
            <Terminal terminal={terminals.dispatch} />
          </div>
        </div>
      </div>
    </section>
  );
}
export function OfficeSetup() {
  return (
    <section className="wrap block" id="setup" aria-labelledby="setup-heading">
      <div className="office-setup-head">
        <div className="head">
          <h2 id="setup-heading">Setting up the VPS</h2>
          <p>
            A bootstrap script installs the tools on a fresh Ubuntu 24.04 server, without any
            logins. I did the rest in small steps. A read-only check script lists any step that’s
            still missing.
          </p>
        </div>
        <div className="office-server">
          <p className="kind">Server</p>
          <p>
            {vpsSize}. Ubuntu 24.04, four self-hosted CI runners, 2 agents at once. The December 14
            benchmark showed a third fits.
          </p>
        </div>
      </div>
      <ol className="office-setup">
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
      <h3 className="office-subhead">What runs on a schedule</h3>
      <p className="office-note office-lead-in">
        These jobs start by themselves. Times are WITA (UTC+8).
      </p>
      <Table label="Scheduled jobs" columns={['Job', 'When', 'What it’s for']} rows={schedule} />
      <h3 className="office-subhead">Command line scripts</h3>
      <p className="office-note office-lead-in">
        The office runs on its own scripts. The schedule, the lead session and the agents use them,
        and I can run them over SSH.
      </p>
      <Table
        label="Command line scripts"
        columns={['Command', 'What it does']}
        rows={commands}
        code
      />
      <h3 className="office-subhead office-beta">
        Production <span className="badge">Temporary beta</span>
      </h3>
      <p className="office-note office-lead-in">
        This production setup is temporary. It’s a beta for demo deployment. If the product works,
        I’ll improve the setup and move it to Kubernetes.
      </p>
      <ProductionDiagram />
      <div className="office-outcome">
        <div>
          <h2 className="office-results-title" id="still-wrong">
            What still goes wrong
          </h2>
          <ul className="office-wrong">
            {stillWrong.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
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
            Measured on December 13 and 14 with fake agents, so the numbers show the queue and the
            server, not model speed. The API spec has grown since then.
          </p>
        </div>
      </div>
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

import type { ReactNode } from 'react';
import { MailIcon } from '../../shared/ui/icons';
import { CpuChart } from './CpuChart';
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
function Log({ items }: { items: readonly (readonly [time: string, text: string])[] }) {
  return (
    <ol className="office-log">
      {items.map(([time, text]) => (
        <li key={time}>
          <b>{time}</b>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}
function Results({
  items,
  wide,
}: {
  items: readonly (readonly [value: string, label: string])[];
  /** Four in a row on a laptop. */
  wide?: boolean;
}) {
  return (
    <dl className={wide ? 'office-results wide' : 'office-results'}>
      {items.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
/** Reference material that most visitors skip, one tap away. */
function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="office-details">
      <summary>{title}</summary>
      {children}
    </details>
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
  ['Queue', 'Autopilot fills the queue from the Ready list, up to 120 new jobs a day.'],
  ['Start', 'The job starts in its own copy of the code when fewer than two agents are busy.'],
  ['Code', 'The agent codes and tests as a Linux user with no GitHub access.'],
  [
    'Check',
    'The server runs the CI checks first, all but the browser tests. If they fail, the agent gets one try to fix it. Nothing is pushed until they pass.',
  ],
  [
    'Pull request',
    'CI runs again on the pull request, now with the browser tests. Then a second agent reviews the change.',
  ],
  ['Merge', 'Autopilot merges it if the change is small and low risk. If not, it waits for me.'],
] as const;
const roles = [
  [
    'Lead',
    'Claude',
    'Turns my plans into cards and briefs the other agents. Reviews the pull requests that autopilot leaves to me, and merges them once I approve',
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
    'Next card',
    'Every minute, right after the dispatcher, it reads the Ready list in Trello and queues the highest priority cards that fit the limits. One place stays free for a review.',
  ],
  [
    'Reviews',
    'When CI passes, a separate agent gets the pull request to review. It has to check every risk written on the card and show evidence for each one.',
  ],
  [
    'Questions',
    'A worker that has a question stops. Autopilot moves its card to Blocked, posts the question there and alerts my phone.',
  ],
  [
    'Failed checks',
    'If CI or the review fails on a pull request, the details go back to the same agent. After three tries autopilot stops and waits for me. A card that fails its checks before there’s a pull request is started again, also up to three times.',
  ],
  [
    'Merges',
    'CI has to be green, on the pull request and on main, and the review has to pass. The card must be marked low or medium risk, and the change may only touch low-risk files, such as web page code, tests and images. Most backend code waits for me, and so do sign-in, payments, database changes and server setup. My phone gets an alert when one of those is ready.',
  ],
  ['Releases', 'It can’t release or deploy. I do that by hand.'],
] as const;
const firstNight = [
  ['2:15 AM', 'I turned it on, and it queued four cards.'],
  ['2:55 AM', 'First merge, a small text fix on the home page.'],
  [
    '3:05 AM',
    'It queued a fifth card. A backend change failed its review because the reviewer had no database to run the tests on. Autopilot sent the change back to the agent.',
  ],
  [
    '3:15 AM',
    'The agent found nothing to change, so autopilot stopped and moved the card to Blocked.',
  ],
  [
    '3:20 AM',
    'Four pull requests were now waiting for me, because they touch files autopilot isn’t allowed to merge. They took up all the room, so it started nothing new.',
  ],
  [
    '9:12 AM',
    'The lead session ran the API checks on all four together, and I approved them. Three minutes later autopilot queued four more cards.',
  ],
] as const;
const limits = [
  [
    'Separate worker user',
    'Code and review jobs run as a Linux user with no GitHub key and no access to my GitHub login, so a worker can’t push anything itself. The dispatcher does that, once the checks pass.',
  ],
  [
    'Internet allow list',
    'That user can only reach the model APIs, package registries and the downloads its tests need. A proxy and a firewall rule block the rest.',
  ],
  [
    'Protected main',
    'A change only gets into main through a pull request with the required check passing. Squash merge only, no force push.',
  ],
  [
    'Size limit',
    'The dispatcher won’t push a change over 1,000 lines. Agents are told to stay within 400, because small pull requests are easier to review. Bigger cards get split.',
  ],
  [
    'No public ports',
    'I connect to the server over a private network. It has no production access.',
  ],
  [
    'Job limits',
    '2 agents at once, 5 jobs in progress, 8 open pull requests and 120 new jobs a day, with a lower cap for expensive models. They’re settings that the dispatcher enforces.',
  ],
] as const;
const cpuDays = [
  ['Dec 28, 3 PM', 'Checks and agents had kept the CPU at 88% to 98% for three hours.'],
  [
    '6:30 PM',
    'The hosting company limited the server to 30%. Between 6 and 8 PM the check on main failed five times because tests ran out of time.',
  ],
  ['10 PM', 'No checks were running, but the CPU stayed at 25%, one full core, until morning.'],
  [
    'Dec 29, 12:30 PM',
    'I had switched the dispatcher off, and the CPU was down to 2%. Half an hour later the limit was gone.',
  ],
  ['4:07 PM', 'The fixed dispatcher went live. With an empty queue, the server stayed under 2%.'],
  [
    '6:28 PM',
    'I restarted the server with a CPU ceiling of 60%. The busiest hour that night reached 60%.',
  ],
] as const;
const cpuFixes = [
  ['Dispatcher', 'Reads the job folders once per run.'],
  [
    'CPU ceiling',
    'The CI runners, the dispatcher, autopilot and the agents share 2.4 of the 4 cores. That’s the 60% that the hosting company allows over time. A busy day is slower now, but it stays within that.',
  ],
  ['CPU check', 'Reads the CPU use every hour from 10 AM to 9 PM and alerts me when it’s high.'],
  [
    'Test time limits',
    'The check on main gets 50 minutes instead of 20, and single tests get longer too.',
  ],
] as const;
const idleUse = [
  [
    '34',
    'Programs that the fixed dispatcher starts in one run with 600 test jobs. The old one started 8,081.',
  ],
  ['1.8%', 'CPU use of the server with an empty queue. Before the fix it was 25%.'],
] as const;
const setup = [
  [
    'Install the tools',
    'Go, Node, Docker, Claude Code, Codex and my office scripts, from one script.',
  ],
  [
    'Lock down access',
    'No public ports. I get in over a private network, and there are no production keys on this server.',
  ],
  [
    'Rootless Docker',
    'Docker runs without root. Tests that need a database start their own and throw it away after.',
  ],
  [
    'Restrict the worker user',
    'No GitHub key, and internet only through the allow list. A script checks both.',
  ],
  [
    'CI runners',
    'Self-hosted GitHub Actions runners for the product, the office scripts and two of my other repos. Web tests take turns, one run at a time, and the slowest tests run nightly.',
  ],
  [
    'CI checks',
    'Each pull request runs the checks its files need: gitleaks for secrets, OSV and govulncheck for known vulnerabilities, golangci-lint with gosec, Redocly for the API contract, Vitest, Playwright, and API tests on PostGIS.',
  ],
  [
    'Code map',
    'Claude agents look up functions in a map of the repo (codebase-memory) instead of reading whole files. It’s refreshed after merges.',
  ],
  [
    'Monitoring',
    'Scheduled checks alert my phone when something is wrong. Beszel keeps the charts for this dev server.',
  ],
  [
    'Backups',
    'The job records and any unmerged work are encrypted before they go to Google Drive.',
  ],
  [
    'Benchmark',
    'I measured the first rounds of changes with fake agents, which use no tokens. The last run was December 14.',
  ],
] as const;
// Only what is switched on. Times are WITA, and the server itself runs on UTC.
const schedule = [
  ['Dispatcher', 'Every minute', 'Starts queued jobs when there’s room.'],
  [
    'Autopilot',
    'Every minute, after the dispatcher',
    'Queues the next cards, asks for reviews and merges what it’s allowed to. At 7:00 AM it also sends me a summary.',
  ],
  [
    'Status page data',
    'Every minute',
    'Collects the job, CI and server figures that the status page shows.',
  ],
  [
    'Health check',
    'Every 10 minutes',
    'Looks for stuck jobs and a failed check on main, and checks disk, memory, swap, load and Docker. Alerts my phone.',
  ],
  [
    'CPU check',
    'Hourly, 10 AM to 9 PM',
    'A scheduled Claude session reads the CPU use and alerts me when it’s high.',
  ],
  [
    'Site check',
    'Every 5 minutes',
    'Opens my public sites from outside and alerts my phone when one doesn’t answer.',
  ],
  [
    'Nightly CI',
    'Daily, around 6 to 10 AM',
    'Runs every check on the product repo, the slow ones too. It’s set for 3:00 AM, but GitHub starts it hours late.',
  ],
  [
    'Cleanup',
    'Daily, 3:30 AM',
    'Removes finished checkouts, old job folders and old build files. It keeps work that exists nowhere else.',
  ],
  [
    'Office backup',
    'Daily, 4:07 AM',
    'Encrypts the job records and unmerged work, and sends them to Google Drive.',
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
  ['svaha-verify', 'Runs the CI checks on a change before it’s pushed, all but the browser tests.'],
  ['svaha-pr-size', 'Counts how many lines a pull request would change.'],
  ['svaha-contract', 'Cuts the API spec down to the parts one job needs.'],
  ['svaha-heavy', 'Makes heavy commands wait their turn, so jobs don’t slow each other down.'],
  ['svaha-worktree', 'Makes a separate checkout for a task from the latest main.'],
  ['svaha-map', 'Refreshes the code map after merges.'],
  ['svaha-sweep', 'Shows what the nightly cleanup would remove, and how much space that frees.'],
  ['svaha-go-trim', 'Deletes Go build files that no build used for a day.'],
  ['office-bench', 'Measures the office before and after a change with fake agents.'],
] as const;
const results = [
  ['198', 'Jobs per hour with 3 agents. One agent did 71.'],
  ['28\u00a0s', 'Median wait in the queue with 3 agents. With one it was 136 seconds.'],
  ['2\u00a0GB', 'Memory at the busiest moment with 3 agents, rounded.'],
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
            I’m building a startup on my own. Claude Code and Codex run on a VPS, where they pick up
            Trello cards, write the code in separate checkouts and open pull requests. An autopilot
            picks the next card and can merge a change if it’s small and low risk. The rest waits
            for my approval.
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
              <dt>Result</dt>
              <dd>194 pull requests in one week, 193 of them merged</dd>
            </div>
          </dl>
          <a className="text-link office-jump" href="#cpu">
            Read how it got stuck at 30% CPU
          </a>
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
              A job queue on the VPS. When there’s room, a dispatcher script takes the next card and
              starts an agent on it, in its own copy of the code. I call the whole thing the office.
            </p>
          </div>
          <div>
            <p className="kind">Result</p>
            <p>
              The agents work while I’m away from the laptop. From December 23 to 29 the server
              opened 194 pull requests in the product repo, and 193 of them are merged.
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
        <p>Each card gets a fresh session that starts from the card text and the latest main.</p>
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
        The reviewer is still a separate session then, but it’s Claude checking Claude. It was like
        that until December 25. My Claude usage limit was doubled for the holidays, so I had paused
        Codex to use the extra. The screenshots still say January 4.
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
          The dispatcher only starts what’s in the queue. Autopilot is the script that fills the
          queue, reads the results and follows up on failures. I left it in dry run for most of
          December 22, so it only logged what it would do. Then I turned it on.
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
          <a className="text-link" href="#problem-finished-work-held-slots">
            Why those four kept new work from starting
          </a>
          <Fold title="The night step by step">
            <Log items={firstNight} />
          </Fold>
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
          Nobody watches the agents while they work, and an agent can skip a rule in its prompt. So
          the limits are in the server setup and in GitHub settings.
        </p>
      </div>
      <Cards items={limits} />
      <p className="office-note">
        The agents also have a list of blocked commands. It catches common mistakes, but I don’t
        rely on it.
      </p>
    </section>
  );
}
// The biggest problem, told in full inside the Problems section, on a dark band in both themes.
export function CpuStory() {
  return (
    <section className="office-story" id="cpu" aria-labelledby="cpu-heading">
      <div className="wrap">
        <div className="head">
          <h3 id="cpu-heading">Held to 30% CPU for 18 hours</h3>
          <p>
            My hosting company slows a server down when it uses too much CPU for too long. On
            December 28 it did that to mine. A busy afternoon of checks set it off. After the checks
            finished, a bug in my own dispatcher kept one core busy all night, with an empty queue.
          </p>
        </div>
        <CpuChart />
        <div className="office-cpu">
          <div>
            <h4>Why an empty queue used a whole core</h4>
            <p>
              The dispatcher keeps a folder for every job. Each time it had to look something up, it
              went through all the folders again and started a few small programs for each one. With
              a few hundred folders, a run took longer than a minute. That was fine while it ran
              every 5 minutes. On December 28 I changed that to every minute, and then it never
              stopped.
            </p>
            <p>
              I could have seen it coming. In its quiet hours the server used about 3.5% CPU on
              December 23 and about 6% on December 28. My alerts covered load, memory and disk, but
              not CPU use.
            </p>
            <Results items={idleUse} />
          </div>
          <div>
            <h4>What I changed</h4>
            <dl className="office-changes">
              {cpuFixes.map(([name, text]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <p>
              Web checks may be slower with the ceiling. On its first busy night they took about 21
              minutes, against 8.8 for the week. That’s only nine runs, so I can’t tell yet.
            </p>
          </div>
        </div>
        <Fold title="Hour by hour">
          <Log items={cpuDays} />
        </Fold>
      </div>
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
              When I’m already in an SSH session, I use <code>svaha-status</code> (at the top of
              this page) and <code>svaha-dispatch list</code> instead.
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
            logins. Another script, which changes nothing, lists the steps that are still missing.
          </p>
        </div>
        <div className="office-server">
          <p className="kind">Server</p>
          <p>
            {vpsSize}. Ubuntu 24.04, self-hosted CI runners, 2 agents at once. They share 2.4 of the
            4 cores.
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
      <p className="office-note office-lead-in">Times are WITA (UTC+8).</p>
      <Fold title="The 10 jobs">
        <Table label="Scheduled jobs" columns={['Job', 'When', 'What it’s for']} rows={schedule} />
      </Fold>
      <h3 className="office-subhead">Command line scripts</h3>
      <p className="office-note office-lead-in">
        The schedule, the lead session and the agents use these. I can run them over SSH too.
      </p>
      <Fold title="The 13 commands">
        <Table
          label="Command line scripts"
          columns={['Command', 'What it does']}
          rows={commands}
          code
        />
      </Fold>
      <h3 className="office-subhead office-beta">
        Production <span className="badge">Temporary beta</span>
      </h3>
      <p className="office-note office-lead-in">
        For now it only has to run demos. If the product works, I’ll move it to Kubernetes.
      </p>
      <ProductionDiagram />
      <h2 className="office-results-title" id="results">
        Benchmark results
      </h2>
      <Results items={results} wide />
      <p className="office-note">
        Measured on December 13 and 14 with fake agents, so the numbers show the queue and the
        server, not model speed. Fake agents don’t run real tests, so this didn’t show the CPU
        problem. With real work I run 2 agents at once.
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

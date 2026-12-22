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
function Cards({
  items,
  dryRun,
}: {
  items: readonly (readonly [title: string, text: string])[];
  /** Dashed borders, like the autopilot box in the drawing: this part isn't live. */
  dryRun?: boolean;
}) {
  return (
    <div className={dryRun ? 'office-cards dry-run' : 'office-cards'}>
      {items.map(([title, text]) => (
        <article key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
const steps = [
  ['Card', 'A Trello card says what to build, for which role, and what could go wrong.'],
  ['Queue', 'Only queued jobs run, up to 40 new ones a day.'],
  ['Start', 'When a slot is free, the job starts in its own copy of the code.'],
  ['Code', 'The agent codes and tests as a Linux user with no GitHub access.'],
  [
    'Check',
    'The same checks as CI run. If they fail, the agent gets one try to fix it. Nothing is pushed until they pass.',
  ],
  ['Pull request', 'GitHub CI runs. A second agent reviews risky changes.'],
  ['Merge', 'Squash merge after CI, a review and my yes. The code workers can’t merge or deploy.'],
] as const;
const roles = [
  [
    'Lead',
    'Claude',
    'Turns my plans into cards, briefs the other agents, checks the queue, reviews pull requests, and merges after I say yes',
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
    'Every 5 minutes, after the dispatcher, it reads the Ready list in Trello. It would queue the highest priority card that fits the daily limits.',
  ],
  [
    'Ask for a review',
    'When CI passes, it would ask a separate agent to review the pull request. The reviewer has to check every risk written on the card and show evidence for each one.',
  ],
  [
    'Pass on questions',
    'When a worker stops with a question, it would move the card to Blocked, post the question there and alert my phone.',
  ],
  [
    'Try one fix',
    'When CI or the review fails, it would send the details back to the same agent once. If that fails too, it stops and waits for me.',
  ],
  [
    'Merge only small, low-risk changes',
    'It could merge a small change in low-risk files after green CI and a passed review, through a separate account that checks the change again. Everything else waits for me, including sign-in, payments, database changes and server setup.',
  ],
  ['Stay out of releases', 'It can’t release or deploy. I still do that by hand.'],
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
    'The server has no public ports, and I connect over a private network. It has no production access, and I deploy to production by hand.',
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
    'Every 10 minutes a script checks for stuck jobs, disk, memory, swap, load and Docker, and alerts my phone. Beszel keeps the charts for this dev server.',
  ],
  [
    'Backups',
    'The office’s own data is encrypted and sent to Google Drive every day, and I get a reminder before an access token expires.',
  ],
  [
    'Benchmark',
    'I measured the first rounds of changes with fake agents, which use no tokens. The last run was December 14.',
  ],
] as const;
const stillWrong = [
  'In the week to December 22, 71 of 168 jobs ended without a merged change or a finished report. 38 failed my checks, 24 stopped to ask a question, and 9 failed or had their pull request closed.',
  '13 of 109 pull requests didn’t pass CI on the first push that week.',
  'Codex doesn’t report its cost yet, so the cost figures cover Claude only.',
  'Autopilot hasn’t done real work yet. It’s still in dry run, so I don’t know how it handles a full day.',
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
              The agents work while I’m away from the laptop. In the week to December 22, 109 pull
              requests went through CI and 96 passed on the first push. Nothing reaches main without
              a pull request, green CI, a review and my yes. I deploy to production by hand.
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
      <p className="office-note">
        When Codex reaches its usage limit, backend jobs can move to Claude. Risky reviews wait, so
        Claude never reviews backend code that Claude wrote.
      </p>
    </section>
  );
}
export function OfficeAutopilot() {
  return (
    <section className="wrap block" id="autopilot" aria-labelledby="autopilot-heading">
      <div className="head">
        <h2 id="autopilot-heading">Autopilot, still in dry run</h2>
        <p>
          The dispatcher runs the queue, but someone still has to fill it, read the results and
          chase failures. Autopilot is my next step for that. I added it on December 22. It’s still
          in dry run: it reads everything and logs what it would do. It hasn’t queued a card or
          merged a pull request yet.
        </p>
      </div>
      <Cards items={autopilot} dryRun />
      <p className="office-note">
        I’ll turn it on when I’m happy with what it logs, and I’ll watch the first real merge
        myself.
      </p>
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
        The agents also have a list of blocked commands. It stops common mistakes, but I don’t count
        on it. The separate user, branch protection, CI and the review before merge are what
        actually stop a bad change.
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
      <h3 className="office-subhead">Production</h3>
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

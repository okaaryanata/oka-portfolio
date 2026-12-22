// Two drawings of the full setup: the agent office, and the production server. They name parts
// only: no hostnames, addresses, ports, user names or paths.
// Each has a wide layout for laptops and a tall one for phones and tablets. The styles show one at
// a time, so keep the parts in both layouts the same.
function Box({
  x,
  y,
  width,
  height = 52,
  title,
  lines,
  tone,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  title: string;
  lines: readonly string[];
  /** A dry-run box has a dashed border, so it reads as not live without relying on colour. */
  tone?: 'accent' | 'safe' | 'dry-run';
}) {
  const middle = x + width / 2;
  return (
    <g className={tone ? 'diagram-box ' + tone : 'diagram-box'}>
      <rect x={x} y={y} width={width} height={height} rx={10} />
      <text className="diagram-title" x={middle} y={y + 21}>
        {title}
      </text>
      {lines.map((line, index) => (
        <text key={line} className="diagram-text" x={middle} y={y + 38 + index * 17}>
          {line}
        </text>
      ))}
    </g>
  );
}
// Every drawing defines its own arrowhead, because a hidden drawing can't lend one.
function Arrowhead({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path className="diagram-head" d="M0 0 10 5 0 10z" />
      </marker>
    </defs>
  );
}
function Arrow({ d, head, dryRun }: { d: string; head: string; dryRun?: boolean }) {
  return (
    <path
      className={dryRun ? 'diagram-arrow dry-run' : 'diagram-arrow'}
      d={d}
      markerEnd={`url(#${head})`}
    />
  );
}
function Label({ x, y, end, children }: { x: number; y: number; end?: boolean; children: string }) {
  return (
    <text className={end ? 'diagram-label diagram-end' : 'diagram-label'} x={x} y={y}>
      {children}
    </text>
  );
}
const officeDescription =
  'My Mac reaches the dev VPS over a private network. A Claude lead session, which runs outside the server, writes Trello cards, sends jobs, and reviews pull requests. On the VPS, a dispatcher starts worker agents under a restricted user and opens their pull requests on GitHub. An autopilot runs beside it in dry run.';
function OfficeWide() {
  const head = 'office-arrow-wide';
  return (
    <svg
      className="diagram-wide"
      viewBox="0 0 1180 672"
      role="img"
      aria-labelledby="office-wide-title office-wide-desc"
    >
      <title id="office-wide-title">How the agent office fits together</title>
      <desc id="office-wide-desc">{officeDescription}</desc>
      <Arrowhead id={head} />
      {/* Outside the server: me, the lead session and Trello on the left, services on the right. */}
      <Box
        x={1}
        y={10}
        width={264}
        height={76}
        title="Claude lead session"
        lines={['in Claude Duet, not on the server', 'plans cards, reviews, checks the queue']}
        tone="accent"
      />
      <Box
        x={1}
        y={132}
        width={264}
        height={76}
        title="Trello"
        lines={['cards, priorities', 'and blocked work']}
      />
      <Box
        x={1}
        y={262}
        width={264}
        height={76}
        title="My Mac"
        lines={['where I plan', 'and approve merges']}
      />
      <Box x={1} y={392} width={264} height={58} title="Model APIs" lines={['Claude and Codex']} />
      <Box
        x={960}
        y={10}
        width={219}
        height={76}
        title="GitHub · protected main"
        lines={['pull request, required check,', 'squash merge only']}
      />
      <Box x={960} y={530} width={219} height={58} title="ntfy" lines={['phone alerts']} />
      <Box
        x={960}
        y={606}
        width={219}
        height={58}
        title="Google Drive"
        lines={['encrypted backups']}
      />
      <rect className="diagram-zone" x={326} y={86} width={560} height={584} rx={16} />
      <text className="diagram-zone-title" x={346} y={110}>
        Dev VPS
      </text>
      <Label x={414} y={110}>
        no public ports
      </Label>
      {/* Drawn after the server box so its fill doesn't hide the lines. */}
      <Arrow head={head} d="M265 28 H958" />
      <Label x={576} y={20}>
        reviews, merges after my yes
      </Label>
      <Arrow head={head} d="M265 62 H741 V126" />
      <Label x={576} y={54}>
        sends jobs
      </Label>
      <Arrow head={head} d="M125 86 V130" />
      <Label x={134} y={113}>
        writes cards
      </Label>
      <Arrow head={head} d="M265 300 H324" />
      <Label x={270} y={291}>
        private
      </Label>
      <Label x={270} y={319}>
        network
      </Label>
      <Box
        x={346}
        y={128}
        width={250}
        height={84}
        title="Autopilot (dry run)"
        lines={['reads cards, checks', 'and reviews, only logs', 'what it would do']}
        tone="dry-run"
      />
      <Box
        x={616}
        y={128}
        width={250}
        height={84}
        title="Dispatcher"
        lines={['every 5 minutes', '2 at once · 40 new a day', 'each job links a card']}
      />
      <Arrow head={head} d="M596 170 H614" dryRun />
      <Arrow head={head} d="M346 170 H267" dryRun />
      <Arrow head={head} d="M400 212 V224 H990 V88" dryRun />
      <Arrow head={head} d="M866 150 H922 V70 H958" />
      <Label x={892} y={168}>
        pull requests
      </Label>
      <rect className="diagram-fence" x={338} y={244} width={536} height={116} rx={12} />
      <Arrow head={head} d="M741 212 V256" />
      <Label x={749} y={239}>
        starts
      </Label>
      <Box
        x={346}
        y={258}
        width={250}
        height={68}
        title="Codex sandbox"
        lines={['network off', 'for Codex jobs']}
        tone="safe"
      />
      <Box
        x={616}
        y={258}
        width={250}
        height={68}
        title="Worker agents"
        lines={['Claude Code, Codex', 'one checkout each']}
        tone="safe"
      />
      <Label x={350} y={348}>
        Worker user: no GitHub key, allow-listed internet
      </Label>
      <Arrow head={head} d="M471 360 V386" />
      <Label x={480} y={379}>
        internet
      </Label>
      <Box
        x={346}
        y={388}
        width={250}
        height={68}
        title="Allow-list proxy"
        lines={['the workers’ only', 'way to the internet']}
      />
      <Arrow head={head} d="M346 421 H267" />
      <Box
        x={616}
        y={388}
        width={250}
        height={68}
        title="4 CI runners"
        lines={['self-hosted', 'GitHub Actions']}
      />
      <Arrow head={head} d="M1100 86 V421 H868" />
      <Label x={894} y={412}>
        checks to run
      </Label>
      <Arrow head={head} d="M741 456 V480" />
      <Label x={749} y={474}>
        test databases
      </Label>
      <Box
        x={346}
        y={482}
        width={250}
        height={68}
        title="Code map"
        lines={['codebase-memory', 'refreshed after merges']}
      />
      <Box
        x={616}
        y={482}
        width={250}
        height={68}
        title="Rootless Docker"
        lines={['test databases', 'with PostGIS']}
      />
      <Box
        x={346}
        y={566}
        width={163}
        height={68}
        title="Status page"
        lines={['read-only,', 'on my phone']}
      />
      <Box
        x={524}
        y={566}
        width={163}
        height={68}
        title="Backup"
        lines={['encrypted, daily', 'office data only']}
      />
      <Box
        x={702}
        y={566}
        width={164}
        height={68}
        title="Monitoring"
        lines={['health check, Beszel', 'alerts through ntfy']}
      />
      <Arrow head={head} d="M866 577 H958" />
      <Label x={894} y={568}>
        alerts
      </Label>
      <Arrow head={head} d="M605 634 V650 H958" />
      <Label x={894} y={641}>
        daily
      </Label>
    </svg>
  );
}
function OfficeTall() {
  return (
    <svg
      className="diagram-tall"
      viewBox="0 0 420 1004"
      role="img"
      aria-labelledby="office-diagram-title office-diagram-desc"
    >
      <title id="office-diagram-title">How the agent office fits together</title>
      <desc id="office-diagram-desc">{officeDescription}</desc>
      <Arrowhead id="office-arrow-tall" />
      {/* Me, the lead session, Trello and GitHub: outside the server. */}
      <Box
        x={10}
        y={10}
        width={140}
        height={68}
        title="My Mac"
        lines={['where I plan', 'and approve merges']}
      />
      <Box
        x={160}
        y={10}
        width={250}
        height={68}
        title="Claude lead session"
        lines={['in Claude Duet, not on the server', 'plans, reviews, checks the queue']}
        tone="accent"
      />
      <Box
        x={56}
        y={130}
        width={138}
        height={68}
        title="Trello"
        lines={['cards, priorities', 'and blocked work']}
      />
      <Box
        x={218}
        y={130}
        width={192}
        height={68}
        title="GitHub · protected main"
        lines={['pull request, required check,', 'squash merge only']}
      />
      <Arrow head="office-arrow-tall" d="M172 78 V128" />
      <Label x={165} y={108} end>
        writes cards
      </Label>
      <Arrow head="office-arrow-tall" d="M398 78 V128" />
      <Label x={391} y={99} end>
        reviews, merges
      </Label>
      <Label x={391} y={114} end>
        after my yes
      </Label>
      <rect className="diagram-zone" x={22} y={250} width={370} height={636} rx={16} />
      <text className="diagram-zone-title" x={34} y={271}>
        Dev VPS
      </text>
      <Label x={34} y={287}>
        no public ports
      </Label>
      {/* Drawn after the server box so its fill doesn't hide the lines. */}
      <Arrow head="office-arrow-tall" d="M40 78 V248" />
      <Label x={47} y={222}>
        private network
      </Label>
      <Arrow head="office-arrow-tall" d="M206 78 V284 H240 V298" />
      <Label x={213} y={222}>
        sends jobs
      </Label>
      <Arrow head="office-arrow-tall" d="M150 300 V200" dryRun />
      <Arrow head="office-arrow-tall" d="M182 300 V236 H284 V200" dryRun />
      <Arrow head="office-arrow-tall" d="M310 300 V200" />
      <Label x={317} y={222}>
        pull requests
      </Label>
      <Box
        x={32}
        y={300}
        width={164}
        height={84}
        title="Autopilot (dry run)"
        lines={['reads cards, checks', 'and reviews, only logs', 'what it would do']}
        tone="dry-run"
      />
      <Box
        x={216}
        y={300}
        width={164}
        height={84}
        title="Dispatcher"
        lines={['every 5 minutes', '2 at once · 40 new a day', 'each job links a card']}
      />
      <Arrow head="office-arrow-tall" d="M196 342 H214" dryRun />
      <rect className="diagram-fence" x={32} y={426} width={348} height={110} rx={12} />
      <Arrow head="office-arrow-tall" d="M240 384 V406 H121 V436" />
      <Label x={233} y={400} end>
        starts
      </Label>
      <Box
        x={42}
        y={438}
        width={158}
        height={68}
        title="Worker agents"
        lines={['Claude Code, Codex', 'one checkout each']}
        tone="safe"
      />
      <Box
        x={212}
        y={438}
        width={158}
        height={68}
        title="Codex sandbox"
        lines={['network off', 'for Codex jobs']}
        tone="safe"
      />
      <Label x={44} y={525}>
        Worker user: no GitHub key, allow-listed internet
      </Label>
      <Arrow head="office-arrow-tall" d="M114 536 V564" />
      <Label x={121} y={555}>
        internet
      </Label>
      <Box
        x={32}
        y={566}
        width={164}
        height={68}
        title="Allow-list proxy"
        lines={['the workers’ only', 'way to the internet']}
      />
      <Arrow head="office-arrow-tall" d="M32 600 H12 V928" />
      <Box
        x={216}
        y={566}
        width={164}
        height={68}
        title="4 CI runners"
        lines={['self-hosted', 'GitHub Actions']}
      />
      <Arrow head="office-arrow-tall" d="M402 198 V600 H382" />
      <text className="diagram-label diagram-side" x={408} y={400} transform="rotate(90 408 400)">
        checks to run
      </text>
      <Arrow head="office-arrow-tall" d="M288 634 V662" />
      <Label x={295} y={652}>
        test databases
      </Label>
      <Box
        x={32}
        y={664}
        width={164}
        height={68}
        title="Code map"
        lines={['codebase-memory', 'refreshed after merges']}
      />
      <Box
        x={216}
        y={664}
        width={164}
        height={68}
        title="Rootless Docker"
        lines={['test databases', 'with PostGIS']}
      />
      <Box x={32} y={744} width={348} title="Status page" lines={['read-only, on my phone']} />
      <Box
        x={32}
        y={808}
        width={164}
        height={68}
        title="Backup"
        lines={['encrypted, daily', 'office data only']}
      />
      <Box
        x={216}
        y={808}
        width={164}
        height={68}
        title="Monitoring"
        lines={['health check, Beszel', 'alerts through ntfy']}
      />
      <Arrow head="office-arrow-tall" d="M170 876 V928" />
      <Label x={177} y={912}>
        daily
      </Label>
      <Arrow head="office-arrow-tall" d="M340 876 V928" />
      <Label x={347} y={912}>
        alerts
      </Label>
      <Box x={2} y={930} width={130} title="Model APIs" lines={['Claude and Codex']} />
      <Box x={142} y={930} width={130} title="Google Drive" lines={['encrypted backups']} />
      <Box x={282} y={930} width={130} title="ntfy" lines={['phone alerts']} />
    </svg>
  );
}
export function OfficeDiagram() {
  return (
    <figure className="office-diagram">
      <OfficeWide />
      <OfficeTall />
      <figcaption>
        <details className="office-details">
          <summary>Read the drawing as text</summary>
          <ul>
            <li>
              My Mac reaches the dev server over a private network. The server has no public ports.
            </li>
            <li>
              A Claude lead session runs in Claude Duet, not on the server. It writes Trello cards,
              sends jobs to the queue and reviews pull requests. It merges after I say yes.
            </li>
            <li>
              The dispatcher runs every 5 minutes. It starts at most 2 agents at once and 40 new
              jobs a day, and each job links a Trello card.
            </li>
            <li>
              Worker agents run as a user with no GitHub key. A proxy lets that user reach only the
              hosts on a list. Codex runs in a sandbox with the network off.
            </li>
            <li>
              Autopilot runs after the dispatcher. It’s in dry run, so it only logs what it would
              do. Its box and lines are dashed.
            </li>
            <li>
              Checked changes go to GitHub as pull requests. Four CI runners on the server test
              them, with throwaway PostGIS databases. Main only takes a pull request with the
              required check passing, squash merge only.
            </li>
            <li>
              The server also has a code map for the agents, a status page, a 10-minute health
              check, Beszel charts, phone alerts through ntfy and a daily encrypted backup of the
              office’s own data to Google Drive.
            </li>
          </ul>
        </details>
      </figcaption>
    </figure>
  );
}
const productionDescription =
  'I deploy releases by hand to a separate production server. Nginx sits in front of Docker Compose, which runs the web app, the API and worker, and the database. The server uses Cloudflare and Resend.';
function ProductionWide() {
  const head = 'production-arrow-wide';
  return (
    <svg
      className="diagram-wide"
      viewBox="0 0 1180 188"
      role="img"
      aria-labelledby="production-wide-title production-wide-desc"
    >
      <title id="production-wide-title">The production server</title>
      <desc id="production-wide-desc">{productionDescription}</desc>
      <Arrowhead id={head} />
      <Box
        x={1}
        y={82}
        width={190}
        height={58}
        title="My Mac"
        lines={['where I approve releases']}
      />
      <rect className="diagram-zone" x={262} y={4} width={644} height={180} rx={16} />
      <text className="diagram-zone-title" x={282} y={28}>
        Production · deployed by hand
      </text>
      <Arrow head={head} d="M191 111 H260" />
      <Label x={198} y={102}>
        releases,
      </Label>
      <Label x={198} y={130}>
        by hand
      </Label>
      <Box x={282} y={82} width={150} height={58} title="Nginx" lines={['HTTPS with Certbot']} />
      <rect className="diagram-group" x={462} y={44} width={424} height={124} rx={12} />
      <Arrow head={head} d="M432 111 H460" />
      <Label x={478} y={66}>
        Docker Compose
      </Label>
      <Box
        x={476}
        y={78}
        width={126}
        height={76}
        title="Web app"
        lines={['React,', 'React Router']}
      />
      <Box x={611} y={78} width={126} height={76} title="API, worker" lines={['Go']} />
      <Box x={746} y={78} width={126} height={76} title="Database" lines={['PostGIS']} />
      <Arrow head={head} d="M906 47 H958" />
      <Arrow head={head} d="M906 141 H958" />
      <Box
        x={960}
        y={18}
        width={219}
        height={58}
        title="Cloudflare"
        lines={['DNS, R2 photos, Turnstile']}
      />
      <Box x={960} y={112} width={219} height={58} title="Resend" lines={['app email']} />
    </svg>
  );
}
function ProductionTall() {
  return (
    <svg
      className="diagram-tall"
      viewBox="0 0 420 460"
      role="img"
      aria-labelledby="production-diagram-title production-diagram-desc"
    >
      <title id="production-diagram-title">The production server</title>
      <desc id="production-diagram-desc">{productionDescription}</desc>
      <Arrowhead id="production-arrow-tall" />
      <Box x={120} y={10} width={180} title="My Mac" lines={['where I approve releases']} />
      <rect className="diagram-zone" x={10} y={112} width={400} height={238} rx={16} />
      <text className="diagram-zone-title" x={24} y={134}>
        Production · deployed by hand
      </text>
      <Arrow head="production-arrow-tall" d="M210 62 V110" />
      <Label x={217} y={92}>
        releases, by hand
      </Label>
      <Box x={22} y={148} width={376} title="Nginx" lines={['HTTPS with Certbot']} />
      <rect className="diagram-group" x={22} y={226} width={376} height={112} rx={12} />
      <Arrow head="production-arrow-tall" d="M210 200 V224" />
      <Label x={34} y={245}>
        Docker Compose
      </Label>
      <Box
        x={32}
        y={258}
        width={112}
        height={68}
        title="Web app"
        lines={['React,', 'React Router']}
      />
      <Box x={154} y={258} width={112} height={68} title="API, worker" lines={['Go']} />
      <Box x={276} y={258} width={112} height={68} title="Database" lines={['PostGIS']} />
      <Arrow head="production-arrow-tall" d="M110 350 V396" />
      <Arrow head="production-arrow-tall" d="M315 350 V396" />
      <Box x={10} y={398} width={200} title="Cloudflare" lines={['DNS, R2 photos, Turnstile']} />
      <Box x={220} y={398} width={190} title="Resend" lines={['app email']} />
    </svg>
  );
}
export function ProductionDiagram() {
  return (
    <figure className="office-diagram">
      <ProductionWide />
      <ProductionTall />
      <figcaption>
        <p>
          Production is a separate server. Nginx sits in front of Docker Compose, which runs the
          React web app, a Go API, a Go background worker and PostGIS. Cloudflare handles DNS, photo
          storage and bot checks, and Resend sends app email. I deploy each release by hand.
        </p>
      </figcaption>
    </figure>
  );
}

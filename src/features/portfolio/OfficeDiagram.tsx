// Two drawings of the full setup: the agent office, and the production server. They name parts
// only: no hostnames, addresses, ports, user names or paths.
// Each has a wide layout for laptops and a tall one for phones and tablets. The styles show one at
// a time, so keep the parts in both layouts the same.
import { Arrow, Arrowhead, Box, Drawing, Label } from './Drawing';
import type { Details } from './Drawing';
// What each box does. It shows when you point at the box, tap it or reach it with the keyboard.
const officeDetails: Details = {
  'Claude lead session':
    'Runs in Claude Duet, not on the server. It plans cards, checks the queue and reviews the pull requests that wait for me.',
  Trello: 'Holds the cards, their priorities and the blocked work.',
  'My Mac': 'Where I plan the work and approve the merges that autopilot leaves to me.',
  'Model APIs': 'The Claude and Codex models that the agents call.',
  'GitHub · protected main':
    'Takes a change only as a pull request with the required check passing. Squash merge only.',
  ntfy: 'Sends the alerts to my phone.',
  'Google Drive': 'Keeps the daily encrypted backups.',
  Autopilot:
    'Queues the next cards, asks for reviews and sends failures back once. It merges small, low-risk changes by itself.',
  Dispatcher:
    'Runs every 5 minutes. It starts at most 2 agents at once and 40 new jobs a day, and each job links a card.',
  'Codex sandbox': 'Codex jobs run in here with the network off.',
  'Worker agents':
    'Claude Code and Codex. Each job gets its own checkout, and the user they run as has no GitHub key.',
  'Allow-list proxy':
    'The workers’ only way to the internet. It lets them reach only the hosts on a list.',
  '4 CI runners': 'Self-hosted GitHub Actions runners. They run the checks on pull requests.',
  'Code map':
    'A map of the repo (codebase-memory) that agents search instead of reading whole files. It’s refreshed after merges.',
  'Rootless Docker': 'Runs the throwaway test databases, with PostGIS.',
  'Status page': 'A read-only page I check on my phone.',
  Backup: 'Encrypts the office’s own data and sends it to Google Drive every day.',
  Monitoring:
    'Checks the server’s health every 10 minutes and alerts me through ntfy. Beszel keeps the charts.',
};
const officeDescription =
  'My Mac reaches the dev VPS over a private network. A Claude lead session, which runs outside the server, writes Trello cards, sends jobs, and reviews the pull requests that wait for me. On the VPS, a dispatcher starts worker agents under a restricted user and opens their pull requests on GitHub. An autopilot runs beside it: it queues cards from Trello and merges small, low-risk changes on GitHub.';
function OfficeWide() {
  const head = 'office-arrow-wide';
  return (
    <Drawing
      id="office-wide"
      shape="wide"
      width={1180}
      height={586}
      title="How the agent office fits together"
      description={officeDescription}
      details={officeDetails}
    >
      <Arrowhead id={head} />
      {/* Outside the server: me, the lead session and Trello on the left, services on the right. */}
      <Box x={1} y={10} width={220} height={48} title="Claude lead session" tone="accent" />
      <Box x={1} y={120} width={220} height={48} title="Trello" />
      <Box x={1} y={212} width={220} height={48} title="My Mac" />
      <Box x={1} y={332} width={220} height={48} title="Model APIs" />
      <Box x={960} y={10} width={219} height={48} title="GitHub · protected main" />
      <Box x={960} y={468} width={219} height={48} title="ntfy" />
      <Box x={960} y={536} width={219} height={48} title="Google Drive" />
      <rect className="diagram-zone" x={300} y={80} width={580} height={456} rx={16} />
      <text className="diagram-zone-title" x={322} y={105}>
        Dev VPS
      </text>
      <Label x={390} y={105}>
        no public ports
      </Label>
      {/* Drawn after the server box so its fill doesn't hide the lines. */}
      <Arrow head={head} d="M221 24 H958" />
      <Label x={470} y={16}>
        reviews, merges once I approve
      </Label>
      <Arrow head={head} d="M221 46 H729 V118" />
      <Label x={470} y={40}>
        sends jobs
      </Label>
      <Arrow head={head} d="M111 58 V118" />
      <Label x={120} y={93}>
        writes cards
      </Label>
      <Arrow head={head} d="M221 236 H298" />
      <Label x={230} y={228}>
        private
      </Label>
      <Label x={230} y={254}>
        network
      </Label>
      <Box x={322} y={120} width={258} height={48} title="Autopilot" />
      <Box x={600} y={120} width={258} height={48} title="Dispatcher" />
      <Arrow head={head} d="M580 144 H598" />
      <Arrow head={head} d="M322 144 H223" />
      <Arrow head={head} d="M380 168 V186 H990 V60" />
      <Label x={888} y={206}>
        merges small changes
      </Label>
      <Arrow head={head} d="M858 136 H920 V46 H958" />
      <Label x={886} y={154}>
        pull requests
      </Label>
      <rect className="diagram-fence" x={312} y={202} width={556} height={104} rx={12} />
      <Arrow head={head} d="M729 168 V214" />
      <Box x={322} y={216} width={258} height={48} title="Codex sandbox" tone="safe" />
      <Box x={600} y={216} width={258} height={48} title="Worker agents" tone="safe" />
      <Label x={326} y={290}>
        Restricted worker user
      </Label>
      <Arrow head={head} d="M451 306 V330" />
      <Box x={322} y={332} width={258} height={48} title="Allow-list proxy" />
      <Arrow head={head} d="M322 356 H223" />
      <Box x={600} y={332} width={258} height={48} title="4 CI runners" />
      <Arrow head={head} d="M1100 58 V356 H860" />
      <Label x={888} y={348}>
        checks to run
      </Label>
      <Arrow head={head} d="M729 380 V398" />
      <Box x={322} y={400} width={258} height={48} title="Code map" />
      <Box x={600} y={400} width={258} height={48} title="Rootless Docker" />
      <Box x={322} y={468} width={165} height={48} title="Status page" />
      <Box x={508} y={468} width={165} height={48} title="Backup" />
      <Box x={693} y={468} width={165} height={48} title="Monitoring" />
      <Arrow head={head} d="M858 492 H958" />
      <Arrow head={head} d="M590 516 V560 H958" />
    </Drawing>
  );
}
function OfficeTall() {
  const head = 'office-arrow-tall';
  return (
    <Drawing
      id="office-tall"
      shape="tall"
      width={420}
      height={828}
      title="How the agent office fits together"
      description={officeDescription}
      details={officeDetails}
    >
      <Arrowhead id={head} />
      {/* Me, the lead session, Trello and GitHub: outside the server. */}
      <Box x={10} y={10} width={140} height={52} title="My Mac" />
      <Box x={160} y={10} width={250} height={52} title="Claude lead session" tone="accent" />
      <Box x={56} y={112} width={138} height={52} title="Trello" />
      <Box x={218} y={112} width={192} height={52} title="GitHub · protected main" />
      <Arrow head={head} d="M172 62 V110" />
      <Label x={165} y={92} end>
        writes cards
      </Label>
      <Arrow head={head} d="M398 62 V110" />
      <Label x={391} y={82} end>
        reviews, merges
      </Label>
      <Label x={391} y={98} end>
        once I approve
      </Label>
      <rect className="diagram-zone" x={22} y={216} width={370} height={532} rx={16} />
      <text className="diagram-zone-title" x={34} y={237}>
        Dev VPS
      </text>
      <Label x={34} y={254}>
        no public ports
      </Label>
      {/* Drawn after the server box so its fill doesn't hide the lines. */}
      <Arrow head={head} d="M40 62 V214" />
      <Label x={47} y={188}>
        private network
      </Label>
      <Arrow head={head} d="M206 62 V250 H240 V264" />
      <Label x={213} y={92}>
        sends jobs
      </Label>
      <Arrow head={head} d="M150 266 V166" />
      <Arrow head={head} d="M182 266 V202 H284 V166" />
      <Label x={277} y={188} end>
        merges
      </Label>
      <Arrow head={head} d="M310 266 V166" />
      <Label x={317} y={188}>
        pull requests
      </Label>
      <Box x={32} y={266} width={164} height={52} title="Autopilot" />
      <Box x={216} y={266} width={164} height={52} title="Dispatcher" />
      <Arrow head={head} d="M196 292 H214" />
      <rect className="diagram-fence" x={32} y={354} width={348} height={100} rx={12} />
      <Arrow head={head} d="M240 318 V336 H121 V364" />
      <Box x={42} y={366} width={158} height={52} title="Worker agents" tone="safe" />
      <Box x={212} y={366} width={158} height={52} title="Codex sandbox" tone="safe" />
      <Label x={44} y={442}>
        Restricted worker user
      </Label>
      <Arrow head={head} d="M114 454 V476" />
      <Box x={32} y={478} width={164} height={52} title="Allow-list proxy" />
      <Arrow head={head} d="M32 504 H12 V772" />
      <Box x={216} y={478} width={164} height={52} title="4 CI runners" />
      <Arrow head={head} d="M402 164 V504 H382" />
      <text className="diagram-label diagram-side" x={408} y={330} transform="rotate(90 408 330)">
        checks to run
      </text>
      <Arrow head={head} d="M298 530 V548" />
      <Box x={32} y={550} width={164} height={52} title="Code map" />
      <Box x={216} y={550} width={164} height={52} title="Rootless Docker" />
      <Box x={32} y={616} width={348} height={52} title="Status page" />
      <Box x={32} y={682} width={164} height={52} title="Backup" />
      <Box x={216} y={682} width={164} height={52} title="Monitoring" />
      <Arrow head={head} d="M170 734 V772" />
      <Arrow head={head} d="M347 734 V772" />
      <Box x={2} y={774} width={130} height={52} title="Model APIs" />
      <Box x={142} y={774} width={130} height={52} title="Google Drive" />
      <Box x={282} y={774} width={130} height={52} title="ntfy" />
    </Drawing>
  );
}
export function OfficeDiagram() {
  return (
    <figure className="office-diagram">
      <p className="diagram-hint">Point at a box, or tap it, to see what it does.</p>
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
              sends jobs to the queue and reviews the pull requests that wait for me. It merges them
              once I approve.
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
              Autopilot runs after the dispatcher. It queues the next cards from Trello, asks for
              reviews and merges small, low-risk changes by itself.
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
const productionDetails: Details = {
  'My Mac': 'Where I approve each release and deploy it by hand.',
  Nginx: 'Sits in front of the app and handles HTTPS, with Certbot.',
  'Web app': 'Built with React and React Router.',
  'API, worker': 'A Go API and a Go background worker.',
  Database: 'Runs PostGIS.',
  Cloudflare: 'Handles DNS, photo storage (R2) and bot checks (Turnstile).',
  Resend: 'Sends the app’s email.',
};
const productionDescription =
  'This production setup is temporary, a beta for demo deployment. I deploy releases by hand to a separate server. Nginx sits in front of Docker Compose, which runs the web app, the API and worker, and the database. The server uses Cloudflare and Resend. If the product works, I’ll improve the setup and move it to Kubernetes.';
function ProductionWide() {
  const head = 'production-arrow-wide';
  return (
    <Drawing
      id="production-wide"
      shape="wide"
      width={1180}
      height={150}
      title="The production server, a temporary beta"
      description={productionDescription}
      details={productionDetails}
    >
      <Arrowhead id={head} />
      <Box x={1} y={58} width={190} height={48} title="My Mac" />
      <rect className="diagram-zone" x={262} y={4} width={618} height={142} rx={16} />
      <text className="diagram-zone-title" x={282} y={28}>
        Production, temporary beta
      </text>
      <Label x={496} y={28}>
        for demo deployment
      </Label>
      <Arrow head={head} d="M191 82 H260" />
      <Label x={198} y={74}>
        releases,
      </Label>
      <Label x={198} y={100}>
        by hand
      </Label>
      <Box x={282} y={58} width={138} height={48} title="Nginx" />
      <rect className="diagram-group" x={450} y={40} width={410} height={92} rx={12} />
      <Arrow head={head} d="M420 82 H448" />
      <Label x={464} y={60}>
        Docker Compose
      </Label>
      <Box x={464} y={70} width={122} height={48} title="Web app" />
      <Box x={594} y={70} width={122} height={48} title="API, worker" />
      <Box x={724} y={70} width={122} height={48} title="Database" />
      <Arrow head={head} d="M880 34 H958" />
      <Arrow head={head} d="M880 112 H958" />
      <Box x={960} y={10} width={219} height={48} title="Cloudflare" />
      <Box x={960} y={88} width={219} height={48} title="Resend" />
    </Drawing>
  );
}
function ProductionTall() {
  const head = 'production-arrow-tall';
  return (
    <Drawing
      id="production-tall"
      shape="tall"
      width={420}
      height={426}
      title="The production server, a temporary beta"
      description={productionDescription}
      details={productionDetails}
    >
      <Arrowhead id={head} />
      <Box x={120} y={10} width={180} height={52} title="My Mac" />
      <rect className="diagram-zone" x={10} y={112} width={400} height={212} rx={16} />
      <text className="diagram-zone-title" x={24} y={134}>
        Production, temporary beta
      </text>
      <Label x={236} y={134}>
        for demo deployment
      </Label>
      <Arrow head={head} d="M210 62 V110" />
      <Label x={217} y={92}>
        releases, by hand
      </Label>
      <Box x={22} y={148} width={376} height={52} title="Nginx" />
      <rect className="diagram-group" x={22} y={224} width={376} height={90} rx={12} />
      <Arrow head={head} d="M210 200 V222" />
      <Label x={34} y={243}>
        Docker Compose
      </Label>
      <Box x={32} y={252} width={112} height={52} title="Web app" />
      <Box x={154} y={252} width={112} height={52} title="API, worker" />
      <Box x={276} y={252} width={112} height={52} title="Database" />
      <Arrow head={head} d="M110 324 V368" />
      <Arrow head={head} d="M315 324 V368" />
      <Box x={10} y={370} width={200} height={52} title="Cloudflare" />
      <Box x={220} y={370} width={190} height={52} title="Resend" />
    </Drawing>
  );
}
export function ProductionDiagram() {
  return (
    <figure className="office-diagram">
      <ProductionWide />
      <ProductionTall />
      <figcaption>
        <p>
          Production is a separate server, and for now a temporary beta. Nginx sits in front of
          Docker Compose, which runs the React web app, a Go API, a Go background worker and
          PostGIS. Cloudflare handles DNS, photo storage and bot checks, and Resend sends app email.
          I deploy each release by hand.
        </p>
      </figcaption>
    </figure>
  );
}

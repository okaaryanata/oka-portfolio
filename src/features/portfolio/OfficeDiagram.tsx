// A drawing of how the agent office fits together. It names parts only: no hostnames,
// addresses, ports, user names or paths.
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
  tone?: 'accent' | 'safe';
}) {
  const middle = x + width / 2;
  return (
    <g className={tone ? 'diagram-box ' + tone : 'diagram-box'}>
      <rect x={x} y={y} width={width} height={height} rx={10} />
      <text className="diagram-title" x={middle} y={y + 21}>
        {title}
      </text>
      {lines.map((line, index) => (
        <text key={line} className="diagram-text" x={middle} y={y + 38 + index * 15}>
          {line}
        </text>
      ))}
    </g>
  );
}
function Arrow({ d }: { d: string }) {
  return <path className="diagram-arrow" d={d} markerEnd="url(#office-arrow)" />;
}
export function OfficeDiagram() {
  return (
    <figure className="office-diagram">
      <svg
        viewBox="0 0 420 668"
        role="img"
        aria-labelledby="office-diagram-title office-diagram-desc"
      >
        <title id="office-diagram-title">How the agent office fits together</title>
        <desc id="office-diagram-desc">
          My Mac reaches the VPS over a private network. On the VPS, a Claude lead session turns
          plans into cards, the dispatcher runs worker agents under a restricted user, and checked
          changes go to GitHub as pull requests.
        </desc>
        <defs>
          <marker
            id="office-arrow"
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
        <Box x={10} y={10} width={190} title="My Mac" lines={['where I plan the work']} />
        <Box x={220} y={10} width={190} title="Trello" lines={['cards to build']} />
        <Arrow d="M105 62 V112" />
        <Arrow d="M315 62 V112" />
        <text className="diagram-label" x={113} y={92}>
          private network only
        </text>
        <rect className="diagram-zone" x={10} y={116} width={400} height={440} rx={16} />
        <text className="diagram-zone-title" x={24} y={138}>
          VPS · no public ports
        </text>
        <Box
          x={22}
          y={150}
          width={376}
          title="Claude lead session"
          lines={['turns plans into cards, reviews and merges']}
          tone="accent"
        />
        <Arrow d="M210 202 V216" />
        <Box
          x={22}
          y={218}
          width={376}
          title="Dispatcher"
          lines={['takes cards · 2 jobs at once · 20 new a day']}
        />
        <Arrow d="M210 270 V284" />
        <rect className="diagram-fence" x={22} y={286} width={376} height={132} rx={12} />
        <text className="diagram-label" x={34} y={305}>
          Worker user: no GitHub key, allow-listed internet
        </text>
        <Box
          x={34}
          y={316}
          width={170}
          height={88}
          title="Worker agents"
          lines={['Claude Code, Codex', 'one checkout each']}
          tone="safe"
        />
        <Box
          x={216}
          y={316}
          width={170}
          height={88}
          title="Codex sandbox"
          lines={['network off', 'for backend jobs']}
          tone="safe"
        />
        <Box x={22} y={430} width={182} title="2 CI runners" lines={['self-hosted']} />
        <Box x={216} y={430} width={182} title="Status page" lines={['read-only, on my phone']} />
        <Box x={22} y={492} width={182} title="Monitoring" lines={['every 10 min, phone alert']} />
        <Box x={216} y={492} width={182} title="Backup" lines={['encrypted, daily']} />
        <Arrow d="M113 556 V590" />
        <Arrow d="M307 544 V590" />
        <text className="diagram-label" x={121} y={578}>
          pull requests, CI
        </text>
        <Box
          x={10}
          y={594}
          width={250}
          height={68}
          title="GitHub · protected main"
          lines={['pull request, required check,', 'squash merge only']}
        />
        <Box x={270} y={594} width={140} height={68} title="Google Drive" lines={['backups']} />
      </svg>
      <figcaption>
        <ul>
          <li>My Mac reaches the server over a private network. The server has no public ports.</li>
          <li>
            A Claude lead session turns my plans into cards. The dispatcher runs at most 2 jobs at
            once and 20 new ones a day.
          </li>
          <li>
            Worker agents run as a user with no GitHub key and an internet allow list. Codex runs in
            a sandbox with the network off.
          </li>
          <li>
            Checked changes go to GitHub as pull requests. Main only takes a pull request with the
            required check passing, squash merge only.
          </li>
          <li>
            Two CI runners, a status page, a 10-minute health check with phone alerts and a daily
            encrypted backup to Google Drive run on the same server.
          </li>
        </ul>
      </figcaption>
    </figure>
  );
}

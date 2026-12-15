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
        viewBox="0 0 420 638"
        role="img"
        aria-labelledby="office-diagram-title office-diagram-desc"
      >
        <title id="office-diagram-title">How the agent office fits together</title>
        <desc id="office-diagram-desc">
          My Mac reaches the VPS over a private network. A Claude lead session, which runs outside
          the server, turns plans into cards and merges checked pull requests. On the VPS, the
          dispatcher runs worker agents under a restricted user.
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
        <Box
          x={10}
          y={10}
          width={150}
          height={68}
          title="My Mac"
          lines={['where I plan', 'and check the work']}
        />
        <Box
          x={170}
          y={10}
          width={240}
          height={68}
          title="Claude lead session"
          lines={['in the Claude app, not on the server', 'plans cards, reviews, merges']}
          tone="accent"
        />
        <Arrow d="M85 78 V118" />
        <text className="diagram-label" x={93} y={102}>
          private network only
        </text>
        <text className="diagram-label" x={238} y={102}>
          sends jobs
        </text>
        <Arrow d="M397 78 V558" />
        <text className="diagram-label diagram-side" x={410} y={300} transform="rotate(90 410 300)">
          reviews and merges
        </text>
        <rect className="diagram-zone" x={10} y={120} width={370} height={404} rx={16} />
        <text className="diagram-zone-title" x={24} y={142}>
          VPS · no public ports
        </text>
        {/* Drawn after the server box so its fill doesn't hide the line. */}
        <Arrow d="M230 78 V152" />
        <Box
          x={22}
          y={154}
          width={346}
          height={68}
          title="Dispatcher"
          lines={['takes jobs · 2 at once · 20 new a day', 'each job links a Trello card']}
        />
        <Arrow d="M195 222 V236" />
        <rect className="diagram-fence" x={22} y={238} width={346} height={130} rx={12} />
        <text className="diagram-label" x={34} y={257}>
          Worker user: no GitHub key, allow-listed internet
        </text>
        <Box
          x={34}
          y={268}
          width={155}
          height={88}
          title="Worker agents"
          lines={['Claude Code, Codex', 'one checkout each']}
          tone="safe"
        />
        <Box
          x={201}
          y={268}
          width={155}
          height={88}
          title="Codex sandbox"
          lines={['network off', 'for Codex jobs']}
          tone="safe"
        />
        <Box x={22} y={380} width={167} title="2 CI runners" lines={['self-hosted']} />
        <Box x={201} y={380} width={167} title="Status page" lines={['read-only, on my phone']} />
        <Box x={22} y={444} width={167} height={68} title="Backup" lines={['encrypted, daily']} />
        <Box
          x={201}
          y={444}
          width={167}
          height={68}
          title="Monitoring"
          lines={['every 10 minutes', 'alerts my phone']}
        />
        <Arrow d="M105 512 V558" />
        <Arrow d="M290 524 V558" />
        <text className="diagram-label diagram-end" x={282} y={546}>
          pull requests, CI
        </text>
        <Box x={10} y={562} width={150} height={68} title="Google Drive" lines={['backups']} />
        <Box
          x={170}
          y={562}
          width={240}
          height={68}
          title="GitHub · protected main"
          lines={['pull request, required check,', 'squash merge only']}
        />
      </svg>
      <figcaption>
        <ul>
          <li>My Mac reaches the server over a private network. The server has no public ports.</li>
          <li>
            A Claude lead session runs in the Claude app, not on the server. It turns my plans into
            cards, sends jobs to the queue, and reviews and merges pull requests once checks pass.
          </li>
          <li>
            The dispatcher runs queued jobs, at most 2 at once and 20 new ones a day. Each job links
            a Trello card. Worker agents run as a user with no GitHub key and an internet allow
            list. Codex runs in a sandbox with the network off.
          </li>
          <li>
            Checked changes go to GitHub as pull requests. Main only takes a pull request with the
            required check passing, squash merge only.
          </li>
          <li>
            Two CI runners, a status page, a 10-minute health check with phone alerts and a daily
            encrypted backup to Google Drive run on the server.
          </li>
        </ul>
      </figcaption>
    </figure>
  );
}

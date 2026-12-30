// Server size and status page screenshots for the agent office case study.
// Screenshots and terminal output are trimmed before they go here: no hostnames, addresses,
// user names, worktree paths, keys or tokens.
export const vpsSize = '4 vCPU, 16 GB RAM, 200 GB disk';
export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Extra class on the figure, for example to crop it on a phone. */
  className?: string;
}
export const screenshots = {
  autopilot: {
    src: '/office/dashboard-autopilot.jpg',
    alt: 'The Autopilot view of the dashboard, marked live. Today it merged one pull request and used one automatic fix. Below are the next card it would start, the pull requests left to me, and a list of its latest decisions with the reason for each.',
    caption:
      'Autopilot view on December 23 at 9:36 AM. I blurred the card titles. “Started” counts only the newest 50 decisions, so it isn’t the total for the night. It ran every 5 minutes then, with one fix per pull request.',
    width: 1424,
    height: 801,
    className: 'shot-dashboard',
  },
  now: {
    src: '/office/dashboard-now.jpg',
    alt: 'The Now view of the dashboard. The headline says that nothing needs me, with 4 cards in the queue and 2 pull requests open. Below it: the server is fine, 17 jobs ended today with 8 merged and 2 failed, 17 of 40 job starts are used, and Codex is paused until January 4.',
    caption:
      'Now view on December 23 at 9:36 AM: what needs me, what is running and what is next. I blurred a card title.',
    width: 1424,
    height: 801,
    className: 'shot-dashboard',
  },
  today: {
    src: '/office/dashboard-today.jpg',
    alt: 'The Today view of the dashboard for December 23: 17 jobs ended, with 8 merged, 5 reports, 2 failed and 2 pull requests open. Agent time was 1 hour 17 minutes, 7 of 8 merged without a rerun, and the cost was $14.4. A chart shows each job by the hour.',
    caption:
      'Today view on December 23 at 9:36 AM. It counts every job since midnight, not only the ones autopilot queued. The cost is the API list price of the tokens used.',
    width: 1424,
    height: 801,
    className: 'shot-dashboard',
  },
  alerts: {
    src: '/office/alerts-phone.jpg',
    alt: 'Five ntfy notifications on my phone: a nightly sweep summary with 2 removed and 3 warnings, a job done notice saying a pull request was merged, and three job done notices for QA jobs that reported on pull requests 126 and 127.',
    caption:
      'Phone alerts from ntfy in mid-December, when a job ends, a pull request merges or the nightly cleanup runs.',
    width: 900,
    height: 1139,
    className: 'shot-phone',
  },
} satisfies Record<string, Screenshot>;
export interface TerminalOutput {
  command: string;
  caption: string;
  output: string;
}
export const terminals = {
  status: {
    command: 'svaha-status',
    caption:
      'svaha-status over SSH on December 23: the server, the two workers and the open jobs. I shortened it and left out the server’s name. Codex was paused then, and the limit was 40 new jobs a day.',
    output: `== Svaha dev VPS  2026-12-23 02:26 UTC
load     4.75 3.89 2.75  (4 vCPU)
memory   1.8 of 15.6 GB used (14182 MB available)
swap     767 MB used of 8191 MB
disk     98G used of 193G (51%)

== Workers
workers  0 of 2   active  2 of 5   queued  4   starts today  17 of 40
PAUSED   codex until 2027-01-04 00:00 (usage limit)
  > feat-card-c97i213z  (be, pr_open, PR 246)  fallback: claude
  > feat-card-vsdip6pa  (be, pr_open, PR 245)  fallback: claude

cost today (UTC, Claude runs): $5.44`,
  },
  dispatch: {
    command: 'svaha-dispatch list',
    caption: 'svaha-dispatch list from December 15 shows each job with its role and how it ended.',
    output: `JOB                               ROLE       STATUS     NOTE
test-qa-pr-116-listing-drafts-v2  qa-risky   done       report only (pull request 116)
test-qa-pr-116-listing-drafts     qa-risky   done       report only (pull request 116)
docs-em-password-auth-contract    em         done       PR merged
test-qa-pr-105-webhook-v2         qa-risky   done       report only (pull request 105)
feat-be-e1-listing-drafts         be         cancelled  no changes were made`,
  },
} satisfies Record<string, TerminalOutput>;

/** Average CPU use for each hour from December 28, 6 AM, to December 29, 11 PM (WITA), in percent of
    all four cores. Read from the hosting company's own metrics. */
export const cpuHours = [
  6.2, 38.9, 6.0, 6.2, 6.4, 14.8, 78.9, 49.3, 68.0, 97.7, 91.6, 87.5, 59.3, 29.2, 30.0, 27.6, 25.3,
  25.6, 24.9, 24.6, 24.7, 24.8, 24.3, 24.5, 24.5, 25.1, 24.8, 25.0, 27.5, 26.3, 11.3, 4.6, 2.5, 5.1,
  5.6, 19.0, 23.6, 22.6, 39.4, 60.0, 39.2, 26.1,
] as const;
/** Hours counted from the first bar. The host's limit ran from about 6:30 PM until about 1 PM. */
export const cpuLimited = { from: 12.5, to: 31 } as const;
/** The hours when no checks were running and the old dispatcher still used a whole core. */
export const cpuIdle = { from: 16, to: 28 } as const;

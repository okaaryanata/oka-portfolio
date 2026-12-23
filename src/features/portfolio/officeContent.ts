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
      'Autopilot view on December 23 at 9:36 AM. I blurred the card titles. “Started” counts only the newest 50 decisions, so it isn’t the total for the night.',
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
      'Phone alerts from ntfy in mid-December, when a job ends, a pull request merges or the nightly sweep runs.',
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
      'svaha-status over SSH shows the server and the workers. I cut the lists of open and finished jobs. “Dry run” here is only the default for jobs I start by hand. A schedule starts real jobs every 5 minutes.',
    output: `== Svaha dev VPS  2026-12-23 01:32 UTC
load     4.01 4.40 3.11  (4 vCPU)
memory   1.9 of 15.6 GB used (14093 MB available)
swap     772 MB used of 8191 MB
disk     99G used of 193G (51%)

== Workers  (mode: dry run)
workers  0 of 2   active  2 of 5   queued  3   starts today  17 of 40
PAUSED   codex until 2027-01-04 00:00 (usage limit)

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

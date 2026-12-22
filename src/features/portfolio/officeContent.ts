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
  /** Extra class on the figure, for example to keep a portrait phone screenshot narrow. */
  className?: string;
}
export const screenshots = {
  today: {
    src: '/office/today-desktop.jpg',
    alt: 'The Today view of the status page: three pull requests merged, four wasted runs, $2.04 spent and $1.02 per merged pull request (one of the three reported no cost, so only two count), the cost of each merged pull request, cost by hour, and a list of every job that ended today with its result, time and cost.',
    caption:
      'Today view on December 16: what merged, what was wasted and the cost per merged pull request. One of the three merged pull requests reported no cost, so the $1.02 figure counts only two. “No card” means the job started from a written note. “Dry run” is the default for jobs I start by hand, and a schedule starts real jobs every 5 minutes.',
    width: 2586,
    height: 1600,
  },
  server: {
    src: '/office/ci-desktop.jpg',
    alt: 'The CI and server view of the status page: 61% of pull requests passed CI on the first push in the last 7 days, two runners online and free, nightly checks passed, and server load, memory, swap and disk against their alert levels.',
    caption:
      'CI and server view on December 15: first push pass rate, the product repo’s two runners, nightly checks and server health.',
    width: 1600,
    height: 1000,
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
      'svaha-status over SSH shows the server and the workers. I cut the list of finished jobs. “Dry run” here is the default for jobs I start by hand, and a schedule starts real jobs every 5 minutes.',
    output: `== Svaha dev VPS  2026-12-22 11:06 UTC
load     6.84 6.18 5.44  (4 vCPU)
memory   1.9 of 15.6 GB used (14041 MB available)
swap     826 MB used of 8191 MB
disk     135G used of 193G (71%)

== Workers  (mode: dry run)
workers  0 of 2      active  0 of 5      queued  1      starts today  40 of 40

cost today (UTC, Claude runs): $5.44`,
  },
  dispatch: {
    command: 'svaha-dispatch list',
    caption: 'svaha-dispatch list from December 15 shows each job with its role and how it ended.',
    output: `JOB                                     ROLE       STATUS     NOTE
test-qa-pr-116-listing-drafts-v2        qa-risky   done       report only (pull request 116)
test-qa-pr-116-listing-drafts           qa-risky   done       report only (pull request 116)
docs-em-password-auth-contract          em         done       PR merged
test-qa-pr-105-webhook-v2               qa-risky   done       report only (pull request 105)
feat-be-e1-listing-drafts               be         cancelled  no changes were made`,
  },
} satisfies Record<string, TerminalOutput>;

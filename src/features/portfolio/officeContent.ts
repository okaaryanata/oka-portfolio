// Server size and status page screenshots for the agent office case study.
// Screenshots and terminal output are trimmed before they go here: no hostnames, addresses,
// user names, worktree paths, keys or tokens. Job names and pull request numbers in the
// terminal samples are stand-ins, not real work.
export const vpsSize = '4 vCPU, 16 GB RAM, 200 GB disk';
export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}
export const screenshots = {
  today: {
    src: '/office/today-desktop.jpg',
    alt: 'The Today view of the status page: one pull request merged, one wasted run, $2.79 spent, and a list of every job that ended today with its result, time and cost.',
    caption:
      'Today view: what merged, what was wasted, cost today and cost per merged pull request. A job can start from a card or a written note, so some rows say “No card”. “Dry run” is the default for jobs I start by hand. A schedule starts real jobs every 5 minutes.',
    width: 1600,
    height: 1000,
  },
  server: {
    src: '/office/ci-desktop.jpg',
    alt: 'The CI and server view of the status page: 61% of pull requests passed CI on the first push in the last 7 days, two runners online and free, nightly checks passed, and server load, memory, swap and disk against their alert levels.',
    caption:
      'CI and server view: first push pass rate, the two runners, nightly checks and server health.',
    width: 1600,
    height: 1000,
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
      'svaha-status over SSH shows the server, the workers and the last finished jobs. “Dry run” is the default for jobs I start by hand. Job names are changed for this page.',
    output: `== Svaha dev VPS  2026-12-15 08:39 UTC
load     1.42 2.28 3.15  (4 vCPU)
memory   1.6 of 15.6 GB used (14342 MB available)
swap     1 MB used of 8191 MB
disk     58G used of 193G (31%)

== Workers  (mode: dry run)
workers  0 of 2      active  0 of 5      queued  0      starts today  12 of 20

== Last finished
  done         test-qa-pr-41-search-filters-v2    report only (pull request 41)
  done         docs-em-booking-api-contract       PR merged  [$2.79]
  done         test-qa-pr-37-notifications-v2     report only (pull request 37)
  cancelled    feat-be-e1-search-filters          no changes were made
cost today (UTC, Claude runs): $2.79`,
  },
  dispatch: {
    command: 'svaha-dispatch list',
    caption:
      'svaha-dispatch list shows each job with its role and how it ended. Job names are changed for this page.',
    output: `JOB                                     ROLE       STATUS     NOTE
test-qa-pr-41-search-filters-v2         qa-risky   done       report only (pull request 41)
test-qa-pr-41-search-filters            qa-risky   done       report only (pull request 41)
docs-em-booking-api-contract            em         done       PR merged
test-qa-pr-37-notifications-v2          qa-risky   done       report only (pull request 37)
feat-be-e1-search-filters               be         cancelled  no changes were made`,
  },
} satisfies Record<string, TerminalOutput>;

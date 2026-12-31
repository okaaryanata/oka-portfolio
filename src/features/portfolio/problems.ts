// What went wrong in the agent office and what fixed it. The page groups this one list by kind or by
// date, so a new problem only needs a new entry here. Newest day first. Days are WITA (UTC+8).

/** How the office was set up from that day on, newest first. */
export const stages = [
  {
    from: '2026-12-28',
    name: 'Faster schedule',
    text: 'The dispatcher and autopilot start every minute instead of every five.',
  },
  {
    from: '2026-12-23',
    name: 'Autopilot goes live',
    text: 'Autopilot picks the cards, asks for reviews and merges small changes.',
  },
  {
    from: '2026-12-10',
    name: 'First job queue',
    text: 'The dispatcher starts the jobs. I put each card in the queue, or my lead session does.',
  },
] as const;

export const kinds = {
  server: 'CPU and disk',
  checks: 'Checks and reviews',
  waiting: 'Work that had to wait',
  cost: 'Wasted work and cost',
} as const;

export interface Problem {
  /** The address of the problem is #problem-id, so an id never changes. */
  id: string;
  /** The day it was fixed. For an open problem, the day since when it has been open. */
  day: string;
  /** Set while the problem is still open: its short name in the sentence above the list. */
  open?: string;
  kind: keyof typeof kinds;
  title: string;
  fix: string;
  /** What to read when the row is opened, in paragraphs. A problem with its own story links to it. */
  details: Details | { story: string };
}
export interface Details {
  text: readonly string[];
  link?: readonly [target: string, text: string];
}

export const problems: readonly Problem[] = [
  {
    id: 'web-check-timeouts',
    day: '2026-12-30',
    open: 'web tests',
    kind: 'checks',
    title: 'Web tests time out when several checks run at once',
    fix: 'I gave the tests more time on December 29. The next day tests timed out on seven pull requests anyway.',
    details: {
      text: [
        'On one of them 4 of 260 browser tests ran out of time, on another 1 of 1,053 unit tests. All seven passed when the same code ran again, three of them only on the third run. The CI runners share one server with the agents, so when several checks run at once, each of them gets less CPU.',
        'Browser tests already took turns. Since the afternoon of December 30 the unit tests do too, so one web run goes at a time, unless another has waited 15 minutes. Three of the seven timed out after that change.',
      ],
    },
  },
  {
    id: 'cpu-limit',
    day: '2026-12-29',
    kind: 'server',
    title: 'The hosting company held my server to 30% CPU for 18 hours',
    fix: 'I fixed the dispatcher and put a CPU ceiling on everything heavy.',
    details: { story: 'cpu' },
  },
  {
    id: 'five-minute-steps',
    day: '2026-12-28',
    kind: 'waiting',
    title: 'Each step could wait up to five minutes to start',
    fix: 'The dispatcher and autopilot start every minute now.',
    details: {
      text: [
        'One schedule started both scripts every five minutes. When the checks passed, the review waited for the next run, and so did a fix or a merge. A run every minute also brought out the bug in my dispatcher, the same day.',
      ],
      link: ['cpu', 'Read the CPU story'],
    },
  },
  {
    id: 'one-fix-only',
    day: '2026-12-26',
    kind: 'waiting',
    title: 'Autopilot stopped after one failed fix',
    fix: 'The newest errors go back to the agent up to three times. After that it stops and says why on the card.',
    details: {
      text: [
        'The rule was one fix per pull request. If the checks or the review failed again, the work had to be queued by hand.',
      ],
    },
  },
  {
    id: 'disk-fills-up',
    day: '2026-12-24',
    open: 'disk space',
    kind: 'server',
    title: 'The disk fills up again after a cleanup',
    fix: 'Scripts delete build files that no build used for a day. The disk still fills up.',
    details: {
      text: [
        'On December 24 I got it from 142 GB down to 73. Three days later it was back at about 128 of 193 GB. The biggest part was Go’s build cache. Go keeps files there for five days, and the agents and the CI runners each have their own. On December 24 two of the runners alone held 18 GB.',
      ],
    },
  },
  {
    id: 'browser-tests-twice',
    day: '2026-12-23',
    kind: 'checks',
    title: 'The same browser tests ran twice',
    fix: 'I took them out of the check before a push. They run once now, on the pull request.',
    details: {
      text: [
        'I had set up that first check to run everything CI runs. The browser tests took about 7 minutes of it, and the pull request ran them again right after. From December 20 to 23 they ran 23 times before a push and never failed.',
        'The checks on the pull request didn’t get faster. In the week after, the median web check took 8.8 minutes, up from 6.9, and the median API check 4.7, up from 4.4. The server was also busier. 402 pull requests were merged that week, up from 149, and that includes the ones that didn’t come from the job queue.',
      ],
    },
  },
  {
    id: 'reviews-without-database',
    day: '2026-12-23',
    kind: 'checks',
    title: 'Reviews failed because the reviewer had no test database',
    fix: 'I wrote the command that starts a test database into the reviewer’s instructions.',
    details: {
      text: [
        'Three backend reviews failed without finding a fault. After the first one the change went back to the agent, and the agent found nothing to fix. Reviewers had to work out that command themselves. Some did. The others tried to start a database their own way, which isn’t allowed.',
      ],
    },
  },
  {
    id: 'finished-work-held-slots',
    day: '2026-12-23',
    kind: 'waiting',
    title: 'Four finished jobs blocked new work for almost six hours',
    fix: 'An open pull request doesn’t count as a running job anymore. Up to eight can be open at once.',
    details: {
      text: [
        'It was autopilot’s first night. A job counted as running until its pull request was merged, and only five could run at once, with one place kept for a review. Four finished jobs were waiting for my approval, so no new card could start and no agent was working.',
      ],
    },
  },
  {
    id: 'repair-never-ran',
    day: '2026-12-23',
    kind: 'checks',
    title: 'My bug kept agents from fixing their failed checks',
    fix: 'The repair step looks for the right line now, and a test fails if that line ever changes.',
    details: {
      text: [
        'An agent should get one try to fix a failed check. The repair step waited for “VERIFY BE: FAIL”, but the check script prints “VERIFY: FAIL”. From December 16 on, every job that failed its checks just stopped.',
        'In the week to December 23, 73 of 183 jobs ended without a merged change or a finished report. 40 failed my checks, 24 stopped to ask a question, and 9 failed or had their pull request closed.',
      ],
    },
  },
  {
    id: 'expensive-model-cap',
    day: '2026-12-23',
    kind: 'waiting',
    title: 'Simple tasks used up the expensive model’s daily limit',
    fix: 'The risk on the card picks the model, so low-risk jobs use a cheaper one.',
    details: {
      text: [
        'Codex was paused, so all backend work went to the most expensive Claude model. I limit how many jobs it can start in a day, and simple cards counted too. By 9:25 on the first morning the limit was reached, and the next cards had to wait.',
      ],
    },
  },
  {
    id: 'backend-waits-for-me',
    day: '2026-12-23',
    open: 'backend approvals',
    kind: 'waiting',
    title: 'Most backend changes still need my approval',
    fix: 'That’s my own rule, and it makes me the slow part. Since December 30 my phone alerts me when one is ready.',
    details: {
      text: [
        'Autopilot may merge web page code, but not most of the backend. In the week after it went live, the median wait from passed API checks to the merge went up from 27 to 38 minutes. After web checks it fell from 9.8 minutes to 0.4.',
        'The alert comes when a pull request has passed its checks and its review, but autopilot isn’t allowed to merge it. It doesn’t come between 2 and 7 AM. Before I had the alert, I had to look at the status page or wait for the 7 AM summary.',
      ],
    },
  },
  {
    id: 'codex-cost',
    day: '2026-12-15',
    open: 'Codex costs',
    kind: 'cost',
    title: 'I can’t see what Codex jobs cost',
    fix: 'The cost figures on this page are for Claude only.',
    details: {
      text: [
        'Claude Code reports a cost for each run. Codex only reports the tokens it used, and my status page can’t turn those into a cost.',
      ],
    },
  },
  {
    id: 'whole-api-spec',
    day: '2026-12-14',
    kind: 'cost',
    title: 'Agents read a 278 KB API spec when they needed a small part',
    fix: 'The dispatcher puts only the parts that a card needs into the prompt. In my benchmark that was 18 KB.',
    details: {
      text: [
        'Every job that touched the API opened the full file, all 124 operations of it, and that used a lot of its tokens. Nothing told the agent which parts its card was about.',
      ],
    },
  },
  {
    id: 'empty-jobs',
    day: '2026-12-11',
    kind: 'cost',
    title: 'Unclear tasks came back empty and were started again',
    fix: 'A job that stops without a change counts as a question. It can’t start again without an answer.',
    details: {
      text: [
        'When a card left something open, the agent stopped without changing anything, and that counted as done. Then the same card was queued again with the same gap.',
      ],
    },
  },
];

// Fill these in before publishing: the server's size and the four status page screenshots.
// A screenshot without a source shows a labelled placeholder instead of a broken image.
export const vpsSize = '[VPS SIZE: vCPU, RAM, disk]';
export interface Screenshot {
  label: string;
  caption: string;
  src?: string;
  alt?: string;
  shape: 'wide' | 'banner' | 'phone' | 'standard';
}
export const screenshots = {
  now: {
    label: 'Status page, Now view (laptop)',
    caption: 'The status page shows each running job, what’s waiting for me, and what’s in review.',
    shape: 'wide',
  },
  phone: {
    label: 'Status page on a phone',
    caption: 'On my phone, what needs me is at the top.',
    shape: 'phone',
  },
  today: {
    label: 'Status page, Today view (laptop)',
    caption: 'Merged and wasted runs, cost today, and cost per merged pull request.',
    shape: 'banner',
  },
  server: {
    label: 'Status page, CI and server view',
    caption:
      'Self-hosted runners, waiting CI jobs, and load, memory and disk against the alert levels.',
    shape: 'standard',
  },
} satisfies Record<string, Screenshot>;

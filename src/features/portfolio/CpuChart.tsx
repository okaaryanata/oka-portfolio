import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import { cpuHours, cpuIdle, cpuLimited } from './officeContent';

const count = cpuHours.length;
const place = (hour: number) => `${(hour / count) * 100}%`;
const clock = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`;

// The first bar is December 28 at 6 AM.
const firstHour = 6;
const nameOf = (index: number) => {
  const hour = firstHour + index;
  return `Dec ${28 + Math.floor(hour / 24)}, ${clock(hour % 24)}`;
};
const ticks = [
  [0, '6 AM'],
  [6, 'Noon'],
  [12, '6 PM'],
  [18, 'Dec 29'],
  [24, '6 AM'],
  [30, 'Noon'],
  [36, '6 PM'],
] as const;

// Bars in plain HTML, so the words keep their size on a phone. Pointing at a bar shows its hour.
export function CpuChart() {
  const span = (from: number, to: number): CSSProperties => ({
    left: place(from),
    width: place(to - from),
  });
  return (
    <figure className="cpu-chart">
      <div
        className="cpu-plot"
        role="img"
        aria-label="Bar chart of the server’s CPU use per hour from December 28, 6 AM, to the end of December 29. It reaches 98% at 3 PM on December 28. From 6:30 PM the server is limited to 30%. Overnight it stays at about 25% with no checks running. On December 29 it drops to about 2%, the limit goes away around 1 PM, and the busiest hour that evening reaches 60%."
      >
        <div className="cpu-zone" style={span(cpuLimited.from, cpuLimited.to)}>
          <b>Limited to 30%</b>
        </div>
        {[100, 50, 0].map((level) => (
          <Fragment key={level}>
            <i className="cpu-grid" style={{ bottom: `${level}%` }} />
            <span className="cpu-level" style={{ bottom: `${level}%` }}>
              {level}%
            </span>
          </Fragment>
        ))}
        <ol>
          {cpuHours.map((value, index) => (
            <li
              key={nameOf(index)}
              className={index >= cpuIdle.from && index < cpuIdle.to ? 'idle' : undefined}
              data-hour={`${nameOf(index)}: ${Math.round(value)}%`}
            >
              <i style={{ left: place(index + 0.17), width: place(0.66), height: `${value}%` }} />
            </li>
          ))}
        </ol>
        <p className="cpu-idle" style={span(cpuIdle.from, cpuIdle.to)}>
          No checks running, still 25%
        </p>
        <p className="cpu-ceiling" style={{ left: place(36.5) }}>
          <span>60% ceiling</span>
        </p>
      </div>
      <div className="cpu-ticks" aria-hidden="true">
        {ticks.map(([hour, label]) => (
          <span key={hour} style={{ left: place(hour) }}>
            {label}
          </span>
        ))}
      </div>
      <figcaption>
        CPU use per hour on December 28 and 29, as a share of all four cores. The numbers come from
        the hosting company. Times are WITA (UTC+8).
      </figcaption>
    </figure>
  );
}

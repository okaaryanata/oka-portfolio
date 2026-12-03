import { useEffect, useState } from 'react';
import { ReplayIcon, TicksIcon } from '../../shared/ui/icons';
const states = ['Sending', 'Sent', 'Delivered', 'Read'];
const steps = [
  ['Sent', 'Saved by the server'],
  ['Delivered', 'Device B acknowledged it'],
  ['Read', 'Opened in the conversation'],
];
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export function DeliveryTrace() {
  const [step, setStep] = useState(() => (still() ? 3 : 0)),
    [run, setRun] = useState(0);
  useEffect(() => {
    if (still()) return;
    const timers = [1, 2, 3].map((next) => setTimeout(() => setStep(next), next * 1000));
    return () => timers.forEach(clearTimeout);
  }, [run]);
  function replay() {
    setStep(still() ? 3 : 0);
    setRun((value) => value + 1);
  }
  return (
    <figure className="trace" data-step={step}>
      <div className="device sender">
        <p>Demo A</p>
        <div className="bubble out">
          The new release is live.
          <small>
            <time>10:02</time>
            <span>{states[step]}</span>
            <TicksIcon />
          </small>
        </div>
      </div>
      <ol>
        {steps.map(([name, detail], index) => (
          <li key={name} className={step > index ? 'done' : ''}>
            <i />
            <div>
              <b>{name}</b>
              <span>{detail}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="device receiver">
        <p>Demo B</p>
        <div className="bubble in">
          The new release is live.
          <small>
            <time>10:02</time>
          </small>
        </div>
      </div>
      <figcaption>
        <span>
          An illustration of delivery states.{' '}
          <a href="projects.html#chat-section">Try the live chat</a>
        </span>
        <button type="button" onClick={replay}>
          <ReplayIcon />
          Replay
        </button>
      </figcaption>
    </figure>
  );
}

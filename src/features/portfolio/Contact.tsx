import { useState } from 'react';
import { CheckIcon, CopyIcon, MailIcon } from '../../shared/ui/icons';
export function Contact() {
  const [copied, setCopied] = useState(false),
    [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText('okaaryanata@gmail.com');
      setCopied(true);
      setStatus('Email address copied.');
    } catch {
      setCopied(false);
      setStatus('Select and copy the email address above.');
    }
  }
  return (
    <section className="wrap" id="contact" aria-labelledby="contact-heading">
      <div className="contact">
        <div>
          <h2 id="contact-heading">Let’s talk</h2>
          <p>I’m open to software engineering roles and freelance projects.</p>
        </div>
        <div>
          <div className="contact-email">
            <a href="mailto:okaaryanata@gmail.com">okaaryanata@gmail.com</a>
            <button
              type="button"
              className={copied ? 'copy-email copied' : 'copy-email'}
              aria-label={copied ? 'Email copied. Copy again' : 'Copy email address'}
              title="Copy email address"
              onClick={() => void copy()}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>
          </div>
          <p className="copy-status" role="status">
            {status}
          </p>
          <div className="actions">
            <a className="button light" href="mailto:okaaryanata@gmail.com">
              <MailIcon />
              Email me
            </a>
            <a className="button outline" href="https://github.com/okaaryanata">
              GitHub
            </a>
            <a className="button outline" href="https://www.linkedin.com/in/oka-aryanata-64b6279a/">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { DownloadIcon, MailIcon } from '../../shared/ui/icons';
import { DeliveryTrace } from './DeliveryTrace';
const stack = [
  ['Languages', ['Go', 'Python', 'Ruby', 'Java']],
  ['Backend', ['REST', 'gRPC', 'WebSocket', 'Microservices', 'Event-driven systems']],
  ['Data & messaging', ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Redis', 'Kafka']],
  [
    'Infrastructure',
    [
      'AWS',
      'Alibaba Cloud',
      'Google Cloud Platform (GCP, bootcamp)',
      'Docker',
      'Kubernetes',
      'Argo CD',
    ],
  ],
  ['Observability', ['Prometheus', 'Grafana', 'Jaeger', 'OpenTelemetry']],
] as const;
export function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="intro">
      <div>
        <p className="who">
          <strong>Oka Aryanata</strong>, software engineer in Jakarta, Indonesia
        </p>
        <h1 id="intro">I build Go services and help keep them running in production.</h1>
        <p className="lead">
          Most recently, I worked on real-time messaging, Kubernetes deployments, and release
          automation.
        </p>
        <div className="actions">
          <a className="button primary" href="Oka_Aryanata_CV.pdf" download>
            <DownloadIcon />
            Download CV (PDF)
          </a>
          <a className="button" href="mailto:okaaryanata@gmail.com">
            <MailIcon />
            Email me
          </a>
        </div>
        <p className="social">
          <a href="https://github.com/okaaryanata">GitHub</a>
          <a href="https://www.linkedin.com/in/oka-aryanata-64b6279a/">LinkedIn</a>
        </p>
      </div>
      <DeliveryTrace />
    </section>
  );
}
export function CaseStudy() {
  return (
    <section className="band case" id="deployment-case-study" aria-labelledby="case-heading">
      <div className="wrap">
        <article>
          <p className="kind">Engineering case study</p>
          <h2 id="case-heading">Automating deployments for a real-time chat app</h2>
          <dl>
            <dt>Problem</dt>
            <dd>
              Releases depended on developers logging into servers and starting application
              containers with <code>docker run</code>.
            </dd>
            <dt>My contribution</dt>
            <dd>
              I helped the team move deployments into CI/CD. On the Kubernetes side, I maintained
              deployment manifests and troubleshot application workloads.
            </dd>
            <dt>Outcome</dt>
            <dd>
              Once the automated workflow was in place, developers could release the app without
              starting containers manually on servers.
            </dd>
          </dl>
        </article>
        <div className="flow">
          <div className="lane">
            <p>Before</p>
            <ol>
              <li>Developer logs into a server</li>
              <li>
                Runs <code>docker run</code> by hand
              </li>
              <li>Application starts</li>
            </ol>
          </div>
          <div className="lane after">
            <p>After</p>
            <ol>
              <li>Change goes into CI/CD</li>
              <li>Automated workflow deploys it</li>
              <li>Application starts</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section className="wrap block" id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <div className="about" id="summary">
        <p>
          I’ve spent <strong>6+ years</strong> building backend services, primarily in Go. I’ve
          worked on REST and gRPC APIs, WebSocket messaging, and background jobs. On a real-time
          messaging product, I investigated delivery issues and how read status gets out of sync
          across devices.
        </p>
        <p>
          I’ve managed Kubernetes workloads on AWS and Alibaba Cloud and helped move manual Docker
          releases to CI/CD. I use metrics and distributed traces to investigate production issues,
          and I work with teammates on code reviews, mentoring, and breaking down tasks.
        </p>
      </div>
      <ol className="timeline">
        <li>
          <p className="when">
            <b aria-hidden="true">2025</b>
            <span>Mar 2025 – Nov 2026</span>
          </p>
          <article>
            <h3>Backend Engineer</h3>
            <p className="company">PT. Citra International Digital</p>
            <ul>
              <li>
                Developed and maintained Go services, including REST APIs, gRPC services, WebSocket
                interfaces, and scheduled jobs.
              </li>
              <li>
                Collaborated on microservice components for asynchronous and event-driven workflows.
                Investigated message delivery, read status, and state synchronization across
                devices.
              </li>
              <li>
                Helped move releases from manual <code>docker run</code> commands to automated
                CI/CD. Managed Kubernetes manifests and troubleshot workloads on AWS and Alibaba
                Cloud. <a href="#deployment-case-study">Read the deployment case study</a>.
              </li>
              <li>
                Implemented monitoring and tracing with Prometheus, Grafana, Jaeger, and
                OpenTelemetry. Supported engineering quality through linting, code reviews,
                mentoring, and task breakdown.
              </li>
            </ul>
          </article>
        </li>
        <li>
          <p className="when">
            <b aria-hidden="true">2021</b>
            <span>Jan 2021 – Jan 2025</span>
          </p>
          <article>
            <h3>Backend Engineer</h3>
            <p className="company">PT. Lunaria Annua Teknologi</p>
            <ul>
              <li>
                Designed and maintained Go services and REST APIs. Built gRPC services for
                integrations and scheduled background jobs for application workflows.
              </li>
              <li>
                Refactored legacy code and database queries to improve service performance and
                maintainability.
              </li>
              <li>
                Implemented CI/CD pipelines, monitored service performance, and diagnosed production
                issues. Reviewed code and helped teammates break down engineering tasks.
              </li>
            </ul>
          </article>
        </li>
        <li>
          <p className="when">
            <b aria-hidden="true">2020</b>
            <span>Jan 2020 – Dec 2020</span>
          </p>
          <article>
            <h3>Backend Engineer</h3>
            <p className="company">PT. Forstok Teknologi Indonesia</p>
            <ul>
              <li>
                Developed REST APIs in Ruby and Go for multi-channel selling features and
                third-party integrations.
              </li>
              <li>
                Built background workers and schedulers to automate application tasks. Supported
                CI/CD, monitoring, and backend troubleshooting.
              </li>
            </ul>
          </article>
        </li>
        <li>
          <p className="when">
            <b aria-hidden="true">2019</b>
            <span>Mar 2019 – Sep 2019</span>
          </p>
          <article>
            <h3>Full Stack Engineer</h3>
            <p className="company">PT. Harmonix Teknologi Peentar</p>
            <ul>
              <li>Contributed to backend and frontend development for web applications.</li>
              <li>Collaborated on Java-based projects for Kimia Farma Indonesia.</li>
            </ul>
          </article>
        </li>
      </ol>
    </section>
  );
}
export function Training() {
  return (
    <>
      <section className="band soft" id="skills" aria-labelledby="skills-heading">
        <div className="wrap two">
          <h2 id="skills-heading">Tech stack</h2>
          <dl className="skills">
            {stack.map(([group, names]) => (
              <div key={group}>
                <dt>{group}</dt>
                {names.map((name) => (
                  <dd key={name}>{name}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap block two" id="certifications" aria-labelledby="training-heading">
        <h2 id="training-heading">Certifications and training</h2>
        <dl className="credentials">
          <div>
            <dt>Certified Practical DevOps Engineer</dt>
            <dd>Studi DevSecOps · 4-month intensive bootcamp</dd>
          </div>
          <div>
            <dt>
              Certificate of Achievement: Final Project of Bootcamp and DevOps Engineer
              Certification
            </dt>
            <dd>Studi DevSecOps · 4-month online program</dd>
          </div>
          <div>
            <dt>Indonesian Scrum Master</dt>
            <dd>Scrum Institute · 2018</dd>
          </div>
          <div>
            <dt>Full Stack Developer Bootcamp</dt>
            <dd>Makers Institute · 2018</dd>
          </div>
          <div>
            <dt>Certified Secure Computer User</dt>
            <dd>EC-Council · 2017</dd>
          </div>
        </dl>
      </section>
    </>
  );
}

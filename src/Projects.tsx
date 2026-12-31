import { useState } from 'react';
import {
  CalendarDays,
  Check,
  ChefHat,
  Clock3,
  LockKeyhole,
  MapPin,
  Salad,
  Smartphone,
  Utensils,
  Wifi,
} from 'lucide-react';
import { architecture, projects, workflows } from './data/portfolio';
import { Header, Button } from './ui';

function Mockup({ book, detail = false }: { book: boolean; detail?: boolean }) {
  return (
    <div aria-hidden className={'mockup ' + (book ? 'cook' : 'focus') + (detail ? ' large' : '')}>
      <div className="phone">
        <div className="phone-top">
          <b>9:41</b>
          <i />
          <Wifi size={13} />
        </div>
        {book ? (
          <>
            <div className="app-logo">
              <ChefHat />
              Book My Cook
            </div>
            <div className="app-title">
              What’s on
              <br />
              the menu?
            </div>
            <small>
              <MapPin /> Tiruchirappalli
            </small>
            <div className="food">
              <Salad />
              <Utensils />
            </div>
            <b>Find a service</b>
            <div className="app-row">
              <ChefHat />
              Home cooking
            </div>
            <div className="app-row">
              <Utensils />
              Event catering
            </div>
          </>
        ) : (
          <>
            <div className="app-logo">
              <LockKeyhole />
              FocusLock
            </div>
            <div className="timer">
              <Clock3 />
              <b>25:00</b>
              <small>Focus time</small>
            </div>
            <div className="app-row">
              <Smartphone />
              App limits
            </div>
            <div className="app-row">
              <Check />
              Allowed apps
            </div>
            <div className="app-action">Start focus</div>
          </>
        )}
      </div>
      {detail && (
        <div className="phone second">
          <div className="phone-top">
            <b>9:41</b>
            <i />
            <Wifi size={13} />
          </div>
          <div className="app-logo">
            {book ? <CalendarDays /> : <LockKeyhole />}
            {book ? 'Your booking' : 'App limits'}
          </div>
          <div className="app-title">{book ? 'Home cooking' : 'Daily limits'}</div>
          {(book
            ? ['Event details', 'Date & time', 'Location', 'Duration']
            : ['Social · 30 min', 'Video · 20 min', 'Games · 15 min', 'Messages · Allowed']
          ).map((s) => (
            <div key={s} className="app-row">
              {s}
            </div>
          ))}
          <div className="app-action">{book ? 'Request booking' : 'Save limits'}</div>
        </div>
      )}
      <span>Concept mockup{detail ? 's' : ''}</span>
    </div>
  );
}
export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="cards">
          {projects.map((p, i) => (
            <a
              key={p.slug}
              href={'/projects/' + p.slug + '/'}
              className="project-card"
              onPointerMove={(e) => {
                if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches)
                  return;
                const el = e.currentTarget,
                  r = el.getBoundingClientRect();
                el.style.setProperty('--tiltX', (0.5 - (e.clientY - r.top) / r.height) * 6 + 'deg');
                el.style.setProperty('--tiltY', ((e.clientX - r.left) / r.width - 0.5) * 7 + 'deg');
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.removeProperty('--tiltX');
                e.currentTarget.style.removeProperty('--tiltY');
              }}
            >
              <Mockup book={!i} />
              <div className="meta">{p.status}</div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <strong>{i ? 'Explore prototype' : 'View case study'}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
function Architecture() {
  const [selected, setSelected] = useState(1);
  return (
    <div className="case-block">
      <h2>Proposed architecture</h2>
      <p>Select a component to see its role in the system.</p>
      <div className="diagram">
        <div className="diagram-map">
          {architecture.map(([title], i) => (
            <button
              key={title}
              className={'module m' + i}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{architecture[selected][0]}</h3>
          <p>{architecture[selected][1]}</p>
        </div>
      </div>
    </div>
  );
}
export function CaseStudy({ index }: { index: number }) {
  const [tab, setTab] = useState(0);
  const p = projects[index],
    book = index === 0;
  return (
    <>
      <Header project />
      <main id="content" className="case wrap">
        <a className="back" href="/#projects">
          All projects
        </a>
        <div className="meta">{p.status}</div>
        <h1>
          {p.title}
          <span>.</span>
        </h1>
        <p className="subtitle">{p.subtitle}</p>
        <Mockup book={book} detail />
        <div className="case-block columns">
          <div>
            <h2>The problem</h2>
            <p>{p.problem}</p>
          </div>
          <div>
            <h2>{book ? 'Proposed solution' : 'The concept'}</h2>
            <p>{p.solution}</p>
          </div>
        </div>
        {book ? (
          <>
            <div className="case-block">
              <div className="section-title">
                <h2>Planned workflows</h2>
                <div className="options">
                  {workflows.map(({ label }, i) => (
                    <button key={label} aria-pressed={i === tab} onClick={() => setTab(i)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <ol aria-live="polite">
                {workflows[tab].steps.map(([title, text]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Architecture />
            <div className="case-block columns">
              <div>
                <h2>Recommendations</h2>
                <p>
                  The proposed Python and Scikit-learn engine would use service preferences and booking
                  history to rank relevant providers. A new customer could start with location and service
                  filters.
                </p>
              </div>
              <div>
                <h2>Expected outcomes</h2>
                <p>
                  The aim is simpler discovery, less manual coordination and clearer communication. A shared
                  booking history could improve transparency and personalized suggestions. Security and
                  scalability are design goals that still need validation.
                </p>
              </div>
            </div>
          </>
        ) : (
          <div className="case-block">
            <h2>Proposed Android workflow</h2>
            <ol>
              {[
                ['Choose limits', 'Set a daily allowance for each distracting app.'],
                [
                  'Allow essentials',
                  'Keep selected apps, such as messages and maps, available during focus time.',
                ],
                [
                  'Manage interruptions',
                  'Show a reminder at the limit and restrict access until the allowance resets.',
                ],
              ].map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <p>
              The prototype would request Android usage access, compare activity with locally stored limits
              and respect the allowed-app list. Enforcement and permission handling still need device
              testing.
            </p>
          </div>
        )}
        {p.screenshots.map((img) => (
          <img key={img.src} {...img} loading="lazy" />
        ))}
        <div className="case-block">
          <h2>{book ? 'Proposed technology stack' : 'Prototype scope'}</h2>
          <ul className="stack">
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p>
            {book
              ? 'This academic project is under development. The workflows and interfaces describe the proposed design. The post-quantum security layer has not been verified or audited.'
              : 'FocusLock is a personal prototype. The mockups illustrate proposed behavior.'}
          </p>
        </div>
        <div className="case-end">
          <Button href="/#projects">All projects</Button>
          <Button primary href={'/projects/' + projects[1 - index].slug + '/'}>
            View {projects[1 - index].title}
          </Button>
        </div>
      </main>
    </>
  );
}

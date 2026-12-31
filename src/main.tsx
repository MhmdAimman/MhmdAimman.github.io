import { createRoot } from 'react-dom/client';
import { useEffect, useState, type FormEvent } from 'react';
import {
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Mail,
  Mouse,
  Copy,
  Check,
  ChevronUp,
} from 'lucide-react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { profile, education, experience, projects } from './data/portfolio';
import { Button, Header, Resume, Socials } from './ui';
import { Skills } from './Skills';
import { Scene, type Quality } from './scene/Scene';
import { CaseStudy, Projects } from './Projects';
import './styles.css';

function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap split">
        <div className="portrait">
          {profile.portrait ? (
            <img
              src={profile.portrait}
              alt={profile.portraitAlt}
              loading="lazy"
              decoding="async"
              width={1321}
              height={1727}
            />
          ) : (
            <div className="placeholder" aria-hidden>
              <img src="/favicon.svg" alt="" />
            </div>
          )}
          <div className="location">
            <MapPin size={16} />
            {profile.location}
          </div>
        </div>
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            Since March 2026, I’ve worked as a Forward Deployed Engineering Intern, turning those questions
            into software prototypes.
          </p>
          <div className="education">
            {education.map((e) => (
              <div key={e.degree}>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
                <small>
                  {e.dates} · CGPA {e.cgpa}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
const work = experience.map((job) => ({ ...job, type: 'Work' as const }));
const degrees = education.map((course) => ({ ...course, type: 'Education' as const }));
// Reverse chronological by completion date, with the ongoing internship first.
const timeline = [...work, ...degrees].sort((a, b) => (b.endYear ?? Infinity) - (a.endYear ?? Infinity));

function Experience() {
  const [filter, setFilter] = useState('All');
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <div className="section-title">
          <h2>
            Experience<span>.</span>
          </h2>
          <div role="group" aria-label="Filter timeline" className="options">
            {['All', 'Work', 'Education'].map((option) => (
              <button
                key={option}
                aria-pressed={filter === option}
                aria-controls="history"
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <ol className="timeline" id="history" aria-label="Experience and education">
          {timeline
            .filter((item) => filter === 'All' || item.type === filter)
            .map((item) => {
              const job = item.type === 'Work';
              const Icon = job ? BriefcaseBusiness : GraduationCap;
              return (
                <li key={job ? item.role : item.degree} className={item.endYear === null ? 'current' : ''}>
                  <div className="period">{item.dates}</div>
                  <div className="milestone" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.65} />
                  </div>
                  <div className="entry">
                    <h3>{job ? item.role : item.degree}</h3>
                    {job ? (
                      <>
                        {item.organization && <strong>{item.organization}</strong>}
                        <p>{item.summary}</p>
                      </>
                    ) : (
                      <>
                        <p>{item.school}</p>
                        <small>CGPA {item.cgpa}</small>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
        </ol>
      </div>
    </section>
  );
}
function Contact({ quality }: { quality: Quality }) {
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState(false);
  const [error, setError] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setError(true);
    }
  }
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = e.currentTarget.querySelector('textarea')!;
    if (!message.value.trim()) {
      message.setCustomValidity('Please enter a message.');
      message.reportValidity();
      return;
    }
    const body = data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email');
    location.href =
      'mailto:' +
      profile.email +
      '?subject=' +
      encodeURIComponent('Portfolio inquiry from ' + data.get('name')) +
      '&body=' +
      encodeURIComponent(body);
    setDraft(true);
  }
  return (
    <section id="contact" className="section contact">
      <Scene quality={quality} small />
      <div className="wrap">
        <div className="columns">
          <div>
            <h2>
              Let’s build something extraordinary<span>.</span>
            </h2>
            <div className="email">
              <a href={'mailto:' + profile.email}>{profile.email}</a>
              <button onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'}>
                {copied ? <Check /> : <Copy />}
              </button>
            </div>
            {error && <p>Select the email address to copy it manually.</p>}
            <Socials labels />
            <Resume />
          </div>
          <form onSubmit={send}>
            <label>
              Name
              <input
                required
                name="name"
                pattern=".*\S.*"
                maxLength={90}
                autoComplete="name"
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                required
                name="email"
                type="email"
                maxLength={160}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            <label>
              Message
              <textarea
                onInput={(e) => e.currentTarget.setCustomValidity('')}
                name="message"
                required
                rows={4}
                maxLength={1200}
                placeholder="Tell me about your idea"
              />
            </label>
            <button className="primary button">
              <Mail size={18} />
              Create email draft
            </button>
            <p role="status">
              {draft
                ? 'Send the draft in your email app. If it didn’t open, email me directly using the address above.'
                : 'Opens your email app for review before sending.'}
            </p>
          </form>
        </div>
        <footer>
          © {new Date().getFullYear()} {profile.name}
          <a href="#home">
            Back to top <ChevronUp size={16} />
          </a>
        </footer>
      </div>
    </section>
  );
}
function Portfolio() {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<Quality | undefined>();
  const quality = choice ?? (reduced ? 'Still' : 'Auto');
  const [first, ...last] = profile.name.split(' ');
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }, []);
  useEffect(() => {
    if (reduced || quality === 'Still') return;
    let disposed = false,
      cleanup: () => void;
    import('./scroll').then(({ start }) => {
      if (!disposed) cleanup = start();
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [quality, reduced]);
  return (
    <>
      <Header />
      <main id="content">
        <section className="hero" id="home">
          <Scene quality={quality} setQuality={setChoice} />
          <div className="hero-copy">
            <h1>
              {first}
              <br />
              {last.join(' ')}
              <span>.</span>
            </h1>
            <div className="roles">
              {profile.role}
              <br />
              {profile.specialty}
            </div>
            <p>{profile.intro}</p>
            <div className="actions">
              <Button primary href="#projects">
                Explore My Work
              </Button>
              <Resume />
            </div>
          </div>
          <Socials />
          <a href="#about" className="scroll-hint">
            <span className="mouse">
              <Mouse size={21} />
            </span>
            Scroll to explore
          </a>
        </section>
        <About />
        <Skills quality={quality} />
        <Projects />
        <Experience />
        <Contact quality={quality} />
      </main>
    </>
  );
}
const project = projects.findIndex((p) => location.pathname.startsWith('/projects/' + p.slug));
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <a className="skip" href="#content">
      Skip to content
    </a>
    {project >= 0 ? <CaseStudy index={project} /> : <Portfolio />}
  </MotionConfig>,
);

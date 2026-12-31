import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { profile, sections } from './data/portfolio';

function Sound() {
  const [on, setOn] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  function toggle() {
    if (!audio.current) {
      const ctx = (audio.current = new AudioContext());
      // Low-pass filtered air, synthesized locally only on request.
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;
      const air = ctx.createBufferSource();
      air.loop = true;
      air.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.frequency.value = 185;
      filter.Q.value = 2.8;
      gain.current = ctx.createGain();
      gain.current.gain.value = 0;
      air.connect(filter).connect(gain.current).connect(ctx.destination);
      air.start();
    }
    void audio.current.resume();
    gain.current!.gain.setTargetAtTime(on ? 0 : 0.29, audio.current.currentTime, 0.19);
    setOn(!on);
  }
  return (
    <button className={'sound ' + (on ? 'playing' : '')} aria-pressed={on} onClick={toggle}>
      <span aria-hidden>
        {[5, 11, 18, 9, 15, 7, 4].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: -i * 0.29 + 's' }} />
        ))}
      </span>
      Sound {on ? 'On' : 'Off'}
    </button>
  );
}
export function Header({ project = false }: { project?: boolean }) {
  const [current, setCurrent] = useState(project ? 'Projects' : 'Home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      setScrolled(scrollY > 50);
      if (!project) {
        const sel = sections.filter(
          (s) =>
            (document.getElementById(s.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <=
            innerHeight * 0.38,
        );
        setCurrent(
          scrollY + innerHeight >= document.documentElement.scrollHeight - 5
            ? 'Contact'
            : sel.at(-1) || 'Home',
        );
      }
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', escape);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', escape);
    };
  }, [open, project]);
  return (
    <header
      className={scrolled || open ? 'solid' : ''}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a className="brand" aria-label="Mohammed Aimman home" href="/#home" onClick={() => setOpen(false)}>
        <img width="66" height="37" alt="" src="/favicon.svg" />
      </a>
      <button
        ref={toggle}
        className="mobile round"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
        {sections.map((s) => (
          <a
            key={s}
            aria-current={current === s ? 'location' : undefined}
            href={'/#' + s.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {s}
          </a>
        ))}
      </nav>
      <Sound />
    </header>
  );
}
export function Socials({ labels = false }: { labels?: boolean }) {
  return (
    <div className={'socials ' + (labels ? 'labels' : '')}>
      <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer">
        <Github />
        {labels && 'GitHub'}
      </a>
      <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer">
        <Linkedin />
        {labels && 'LinkedIn'}
      </a>
      {!labels && (
        <a aria-label="Email" href={'mailto:' + profile.email}>
          <Mail />
        </a>
      )}
    </div>
  );
}
export function Button({
  href,
  children,
  primary = false,
  download = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  download?: boolean;
}) {
  const dx = useMotionValue(0),
    dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 200, damping: 16 }),
    y = useSpring(dy, { stiffness: 200, damping: 16 });
  return (
    <motion.a
      href={href}
      style={{ x, y }}
      download={download || undefined}
      className={'button ' + (primary ? 'primary' : '')}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        dx.set((e.clientX - r.left - r.width / 2) * 0.065);
        dy.set((e.clientY - r.top - r.height / 2) * 0.14);
        e.currentTarget.style.setProperty('--light', e.clientX - r.left + 'px');
      }}
      onPointerLeave={() => {
        dx.set(0);
        dy.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
export function Resume() {
  return (
    <Button href={profile.resume} download>
      <Download size={17} />
      Download Resume
    </Button>
  );
}

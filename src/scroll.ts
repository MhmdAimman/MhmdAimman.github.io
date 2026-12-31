import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';
gsap.registerPlugin(ScrollTrigger);

export function start() {
  const lenis = new Lenis({ autoRaf: true, lerp: 0.135, anchors: true, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const ctx = gsap.context(() => {
    gsap.to('.hero-copy', {
      yPercent: -16,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
    gsap.fromTo(
      '.portrait',
      { yPercent: 6 },
      {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
    // Let native CSS view timelines handle the connectors. Recalculate other
    // scroll triggers when filtering or switching the skills layout moves sections.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.querySelector('main')!);
    for (const el of document.querySelectorAll('.section h2,.project-card')) {
      gsap.from(el, {
        opacity: 0.35,
        y: 30,
        duration: 0.73,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
        clearProps: 'opacity,transform',
      });
    }
    return () => observer.disconnect();
  });
  return () => {
    ctx.revert();
    lenis.destroy();
  };
}

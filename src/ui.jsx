import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades + lifts every [data-rv] child of the returned ref when it scrolls into view. */
export function useReveal(deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || reduced()) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(ref.current.querySelectorAll('[data-rv]'), {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      });
      gsap.set(ref.current.querySelectorAll('[data-rv]'), { opacity: 0 });
      ScrollTrigger.refresh();
    }, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** Counts up from 0 when visible. */
export function Counter({ to, suffix = '', duration = 1.6 }) {
  const el = useRef(null);
  const [v, setV] = useState(reduced() ? to : 0);
  useEffect(() => {
    if (reduced()) return;
    const o = { n: 0 };
    const st = ScrollTrigger.create({
      trigger: el.current, start: 'top 92%', once: true,
      onEnter: () => gsap.to(o, { n: to, duration, ease: 'power3.out', onUpdate: () => setV(Math.round(o.n)) }),
    });
    return () => st.kill();
  }, [to, duration]);
  return <span ref={el}>{v}{suffix}</span>;
}

export function SectionHead({ kicker, title, sub, center }) {
  return (
    <div className={`mb-10 sm:mb-14 ${center ? 'text-center' : ''}`} data-rv>
      <div className="kicker mb-3">// {kicker}</div>
      <h2 className="h2 grad">{title}</h2>
      {sub && <p className={`mt-4 max-w-2xl text-mu sm:text-lg ${center ? 'mx-auto' : ''}`}>{sub}</p>}
    </div>
  );
}

const P = {
  linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 3V21H9z',
  github: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z',
  youtube: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z',
  mail: 'M2 5h20v14H2zm2 2v.5l8 5 8-5V7l-8 5z',
  stackoverflow: 'M17.4 21H5.6v-6.3H3.5V23h16v-8.3h-2.1zM7.6 16.5l9.3 1.9.4-2-9.3-2zm1.2-4.4 8.6 4 .8-1.9-8.6-4zm2.4-4.2 7.3 6.1 1.3-1.6-7.3-6.1zM15.9 3l-1.6 1.2 5.7 7.6 1.6-1.2zM7.4 19h9.5v-2H7.4z',
};
export function Icon({ name, className = 'h-5 w-5' }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d={P[name]} /></svg>;
}

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { PROFILE, STATS, BADGES, SPECIALTIES, FEATURED, EXPERIENCE, RADAR, SKILL_GROUPS, CLIENTS } from './site.js';
import { useReveal, Counter, SectionHead, Icon, gsap, ScrollTrigger, reduced } from './ui.jsx';
import TicTacToe from './TicTacToe.jsx';

const Hero3D = lazy(() => import('./Hero3D.jsx'));

function useTyping(words) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    if (reduced()) { setTxt(words[0]); return; }
    let i = 0, c = 0, del = false, id;
    const tick = () => {
      const w = words[i];
      if (!del) { c++; setTxt(w.slice(0, c)); if (c === w.length) { del = true; id = setTimeout(tick, 1600); return; } }
      else { c--; setTxt(w.slice(0, c)); if (c === 0) { del = false; i = (i + 1) % words.length; } }
      id = setTimeout(tick, del ? 35 : 75);
    };
    tick();
    return () => clearTimeout(id);
  }, [words]);
  return txt;
}

function Hero() {
  const role = useTyping(PROFILE.roles);
  const ref = useRef(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-h]', { y: 40, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1, delay: 0.15 });
      gsap.from('[data-av]', { scale: 0.6, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', delay: 0.3 });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      <Suspense fallback={null}><Hero3D /></Suspense>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] overflow-hidden opacity-60"><div className="grid-floor absolute inset-x-[-50%] top-0 h-[200%]" /></div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_30%,#05040a_85%)]" />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p data-h className="font-mono text-sm text-mu">&gt; <span className="text-gr">player_one</span> has entered the game</p>
          <h1 data-h className="mt-3 font-display text-6xl font-black leading-none sm:text-8xl"><span className="grad" style={{ filter: 'drop-shadow(0 0 24px rgba(139,92,255,.55))' }}>RESHAD</span></h1>
          <p data-h className="mt-4 min-h-[2.2rem] font-display text-xl text-white sm:text-2xl">I'm a <span className="text-ye" style={{ textShadow: '0 0 14px #ffd84d' }}>{role}</span><span className="cursor text-ye" /></p>
          <p data-h className="mx-auto mt-5 max-w-xl leading-relaxed text-[#c8d6e5] sm:text-lg lg:mx-0">
            Technical Director at <b className="text-white">GravitySoft OÜ</b>, leading <b className="text-ye">Tic Tac Toe Glow</b> — <b className="text-white">100M+ downloads</b>. I'm the one teams call for the big, messy, complex problems: code optimization, project architecture, team &amp; project management and recruiting. <b className="text-white">12+ years</b> shipping mobile, PC, WebGL, AR/VR and AI projects.
          </p>
          <div data-h className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#/works" className="btn-main">▶ Explore my work</a>
            <a href={PROFILE.cv} download className="btn-ghost">⬇ Download CV</a>
            <a href="#/contact" className="btn border border-mg/50 text-mg hover:bg-mg hover:text-black">✉ Let's talk</a>
          </div>
          <div data-h className="mt-7 flex justify-center gap-3 lg:justify-start">
            {[['linkedin', PROFILE.links.linkedin, '#00f0ff'], ['github', PROFILE.links.github, '#8b5cff'], ['youtube', PROFILE.links.youtube, '#ff2bd6'], ['stackoverflow', PROFILE.links.stackoverflow, '#ffd84d']].map(([n, h, k]) => (
              <a key={n} href={h} target="_blank" rel="noopener" aria-label={n} style={{ '--k': k }} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-[var(--k)] hover:text-[var(--k)] hover:shadow-[0_0_20px_-4px_var(--k)]"><Icon name={n} /></a>
            ))}
          </div>
        </div>
        <div className="order-1 flex justify-center lg:order-2">
          <div data-av className="floaty relative h-56 w-56 sm:h-72 sm:w-72">
            <div className="ring-spin absolute -inset-3 rounded-full" style={{ background: 'conic-gradient(#00f0ff,#8b5cff,#ff2bd6,#ffd84d,#39ff88,#00f0ff)', filter: 'blur(14px)', opacity: 0.75 }} />
            <div className="ring-spin absolute -inset-1 rounded-full" style={{ background: 'conic-gradient(#00f0ff,#8b5cff,#ff2bd6,#ffd84d,#39ff88,#00f0ff)' }} />
            <img src={PROFILE.avatar} alt={PROFILE.name} className="relative h-full w-full rounded-full border-4 border-ink object-cover" />
            <span className="absolute -left-6 top-8 rounded-full border border-cy/60 bg-black/80 px-3 py-1 text-xs font-bold text-cy shadow-[0_0_18px_-4px_#00f0ff]">⚡ Unity &amp; C#</span>
            <span className="absolute -right-8 top-1/2 rounded-full border border-mg/60 bg-black/80 px-3 py-1 text-xs font-bold text-mg shadow-[0_0_18px_-4px_#ff2bd6]">🎮 100M+ players</span>
            <span className="absolute -left-2 bottom-4 rounded-full border border-ye/60 bg-black/80 px-3 py-1 text-xs font-bold text-ye shadow-[0_0_18px_-4px_#ffd84d]">🥽 AR / VR / XR</span>
          </div>
        </div>
      </div>
      <a href="#/about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[.4em] text-mu">SCROLL ↓</a>
    </section>
  );
}

function Stats() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} className="wrap relative py-16">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} data-rv className="glass p-5 text-center sm:p-7" style={{ boxShadow: `inset 0 0 40px -25px ${s.color}` }}>
            <div className="font-display text-4xl font-black sm:text-5xl" style={{ color: s.color, textShadow: `0 0 22px ${s.color}` }}><Counter to={s.to} suffix={s.suffix} /></div>
            <div className="mt-2 text-[11px] uppercase tracking-[.2em] text-mu">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {BADGES.map((b) => (
          <div key={b.title} data-rv className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
            <span className="text-2xl">{b.icon}</span>
            <div><div className="font-bold">{b.title}</div><div className="text-xs text-mu">{b.sub}</div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Specialties() {
  const ref = useReveal();
  return (
    <section ref={ref} className="wrap py-16 sm:py-24">
      <SectionHead kicker="Special abilities" title="The hard problems are my favourite" sub="I'm usually brought in when a project is big, messy or stuck — then I make it fast, stable and shippable." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SPECIALTIES.map((s) => (
          <div key={s.title} data-rv className="glow-card p-6" style={{ '--k': s.color }}>
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl text-2xl" style={{ background: `${s.color}1a`, boxShadow: `0 0 24px -8px ${s.color}` }}>{s.icon}</div>
            <h3 className="font-display text-lg" style={{ color: s.color }}>{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#c8d6e5]">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  const ref = useReveal();
  const [big, ...rest] = FEATURED;
  return (
    <section ref={ref} className="wrap py-16 sm:py-24">
      <SectionHead kicker="Shipped titles" title="Games millions play" />
      <div data-rv className="glow-card grid overflow-hidden lg:grid-cols-2" style={{ '--k': big.color }}>
        <div className="relative min-h-[220px] overflow-hidden">
          <img src={big.img} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent lg:bg-gradient-to-r" />
        </div>
        <div className="p-6 sm:p-8">
          <div className="text-xs font-bold uppercase tracking-[.2em] text-cy">Flagship · Technical Director</div>
          <h3 className="mt-2 font-display text-3xl font-black">{big.title}</h3>
          <div className="mt-3 flex items-baseline gap-3"><span className="font-display text-4xl font-black text-ye" style={{ textShadow: '0 0 18px #ffd84d' }}>{big.metric}</span><span className="text-sm text-mu">{big.metricLabel}</span></div>
          <p className="mt-4 text-[#c8d6e5]">{big.text}</p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {big.points.map(([h, t]) => <div key={h} className="rounded-xl border border-white/10 bg-black/40 p-3"><div className="text-[10px] font-bold tracking-[.2em] text-cy">{h.toUpperCase()}</div><div className="mt-1 text-sm">{t}</div></div>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">{big.tags.map((t) => <span key={t} className="chip" style={{ '--k': big.color }}>{t}</span>)}</div>
          <a href={big.link} target="_blank" rel="noopener" className="btn-main mt-6">▶ Get it on Google Play</a>
        </div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((g) => (
          <div key={g.title} data-rv className="glow-card flex flex-col" style={{ '--k': g.color }}>
            <div className="relative grid h-32 place-items-center overflow-hidden" style={{ background: `radial-gradient(circle at 30% 20%, ${g.color}55, transparent 60%), #0b0a14` }}>
              {g.img ? <img src={g.img} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /> : <span className="text-5xl" style={{ filter: `drop-shadow(0 0 14px ${g.color})` }}>{g.glyph}</span>}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-bold">{g.title}</h3>
              <div className="mt-1 flex items-baseline gap-2"><span className="font-display text-xl font-black" style={{ color: g.color }}>{g.metric}</span><span className="text-xs text-mu">{g.metricLabel}</span></div>
              <p className="mt-2 flex-1 text-sm text-[#c8d6e5]">{g.text}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{g.tags.map((t) => <span key={t} className="chip !text-[10px]" style={{ '--k': g.color }}>{t}</span>)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-tl]', start: 'top 70%', end: 'bottom 70%', scrub: true } });
      gsap.utils.toArray('[data-step]').forEach((el, i) => {
        gsap.from(el, { x: window.innerWidth < 768 ? 40 : i % 2 ? 80 : -80, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
        gsap.from(el.querySelector('[data-dot]'), { scale: 0, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: el, start: 'top 80%' } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="journey" ref={ref} className="wrap py-16 sm:py-24">
      <SectionHead kicker="Career quest log" title="Levels completed" center />
      <div data-tl className="relative">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" />
        <div data-line className="absolute bottom-0 left-4 top-0 w-[3px] -translate-x-px origin-top bg-gradient-to-b from-cy via-mg to-ye shadow-[0_0_16px_#8b5cff] md:left-1/2" />
        <div className="space-y-8 sm:space-y-12">
          {EXPERIENCE.map((e, i) => (
            <div key={e.role + e.org} data-step className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
              <span data-dot className={`absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink md:left-auto ${i % 2 ? 'md:-left-0 md:translate-x-[-50%]' : 'md:right-0 md:translate-x-1/2'}`} style={{ background: e.color, boxShadow: `0 0 18px ${e.color}` }} />
              <div className="glass p-5 sm:p-6" style={{ boxShadow: `inset 0 0 40px -28px ${e.color}` }}>
                <div className="font-display text-xs tracking-[.15em]" style={{ color: e.color }}>{e.when}</div>
                <h3 className="mt-1 text-lg font-bold">{e.role}</h3>
                <div className="text-sm text-mu">{e.org} · {e.where}</div>
                <p className="mt-3 text-sm leading-relaxed text-[#c8d6e5]">{e.text}</p>
                {e.wins.length > 0 && (
                  <ul className={`mt-3 space-y-1 text-sm ${i % 2 ? '' : 'md:ml-auto'}`}>
                    {e.wins.map((w) => <li key={w} className="text-[#dfe8f2]"><span style={{ color: e.color }}>▸</span> {w}</li>)}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-12 text-center"><a href={PROFILE.cv} download className="btn-main">⬇ Download full CV (PDF)</a></div>
    </section>
  );
}

function Radar() {
  const ref = useRef(null);
  const n = RADAR.length, R = 120, cx = 160, cy = 160;
  const pt = (i, v) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const poly = RADAR.map(([, v], i) => pt(i, v / 100).join(',')).join(' ');
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-poly]', { scale: 0, transformOrigin: '160px 160px', duration: 1.4, ease: 'elastic.out(1,.6)', scrollTrigger: { trigger: ref.current, start: 'top 80%' } });
      gsap.from('[data-pt]', { opacity: 0, scale: 0, transformOrigin: 'center', stagger: 0.06, delay: 0.5, duration: 0.4, scrollTrigger: { trigger: ref.current, start: 'top 80%' } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <svg ref={ref} viewBox="-40 -10 400 340" className="mx-auto w-full max-w-[420px] overflow-visible">
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00f0ff" /><stop offset=".5" stopColor="#8b5cff" /><stop offset="1" stopColor="#ff2bd6" /></linearGradient>
        <filter id="gl"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((s) => <polygon key={s} points={RADAR.map((_, i) => pt(i, s).join(',')).join(' ')} fill="none" stroke="rgba(255,255,255,.1)" />)}
      {RADAR.map((_, i) => { const [x, y] = pt(i, 1); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,255,255,.08)" />; })}
      <polygon data-poly points={poly} fill="url(#rg)" fillOpacity=".28" stroke="url(#rg)" strokeWidth="2.5" filter="url(#gl)" />
      {RADAR.map(([l, v], i) => {
        const [x, y] = pt(i, v / 100); const [lx, ly] = pt(i, 1.2);
        return (
          <g key={l}>
            <circle data-pt cx={x} cy={y} r="4.5" fill="#fff" stroke="#ff2bd6" strokeWidth="2" />
            <text x={lx} y={ly} fill="#c8d6e5" fontSize="11" fontWeight="600" textAnchor={Math.abs(lx - cx) < 10 ? 'middle' : lx > cx ? 'start' : 'end'} dominantBaseline="middle">{l}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" ref={ref} className="wrap py-16 sm:py-24">
      <SectionHead kicker="Loadout" title="Tech arsenal" sub="Where my strengths sit, and the tools I reach for every day." />
      <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div data-rv className="glass px-4 py-10 sm:px-10"><Radar /></div>
        <div className="space-y-4">
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} data-rv className="rounded-2xl border border-white/10 bg-black/40 p-5">
              <div className="mb-3 font-display text-sm tracking-[.15em]" style={{ color: g.color, textShadow: `0 0 10px ${g.color}` }}>{g.title.toUpperCase()}</div>
              <div className="flex flex-wrap gap-2">{g.items.map((t) => <span key={t} className="chip transition hover:-translate-y-0.5" style={{ '--k': g.color }}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Play() {
  const ref = useReveal();
  return (
    <section ref={ref} className="wrap py-16 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div data-rv>
          <div className="kicker mb-3">// Interactive demo</div>
          <h2 className="h2 grad">Can you beat my AI?</h2>
          <p className="mt-4 text-[#c8d6e5] sm:text-lg">A tiny, glowing tribute to <b className="text-ye">Tic Tac Toe Glow</b> — the game I direct for 100M+ players. You're <b className="text-cy">X</b>, my AI is <b className="text-mg">O</b>. It's sharp, but not perfect.</p>
        </div>
        <div data-rv><TicTacToe /></div>
      </div>
    </section>
  );
}

function Clients() {
  const list = [...CLIENTS, ...CLIENTS];
  return (
    <section className="py-14">
      <div className="kicker mb-6 text-center">// Party members · trusted by</div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee flex w-max gap-4">
          {list.map((c, i) => <span key={i} className="whitespace-nowrap rounded-xl border border-white/10 bg-white/[.03] px-5 py-3 font-display text-sm text-[#c8d6e5]">{c}</span>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useReveal();
  const [f, setF] = useState({ name: '', email: '', topic: 'A game project', msg: '' });
  const send = (e) => {
    e.preventDefault();
    const body = `${f.msg}\n\n— ${f.name}${f.email ? ` (${f.email})` : ''}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`${f.topic} — from ${f.name || 'your portfolio'}`)}&body=${encodeURIComponent(body)}`;
  };
  const inp = 'w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm outline-none transition placeholder:text-[#6f8196] focus:border-cy focus:shadow-[0_0_20px_-6px_#00f0ff]';
  return (
    <section id="contact" ref={ref} className="wrap py-16 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-2">
        <div data-rv>
          <div className="kicker mb-3">// Ready player two?</div>
          <h2 className="h2 grad">Let's build something legendary</h2>
          <p className="mt-4 text-[#c8d6e5] sm:text-lg">Scaling a live game, untangling a codebase, building a team or planning an XR activation? Drop a message — I read every one.</p>
          <div className="mt-8 space-y-3">
            {[['mail', 'Email', PROFILE.email, `mailto:${PROFILE.email}`, '#00f0ff'], ['linkedin', 'LinkedIn', 'in/reshadhstu', PROFILE.links.linkedin, '#8b5cff'], ['github', 'GitHub', 'reshadhstu', PROFILE.links.github, '#ff2bd6']].map(([ic, l, v, h, k]) => (
              <a key={l} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener" style={{ '--k': k }} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-4 transition hover:translate-x-1 hover:border-[var(--k)] hover:shadow-[0_0_24px_-8px_var(--k)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${k}1a`, color: k }}><Icon name={ic} /></span>
                <span><span className="block text-[10px] tracking-[.2em] text-mu">{l.toUpperCase()}</span><span className="font-semibold">{v}</span></span>
              </a>
            ))}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ye/10 text-xl">📍</span>
              <span><span className="block text-[10px] tracking-[.2em] text-mu">BASED IN</span><span className="font-semibold">{PROFILE.location} · working worldwide</span></span>
            </div>
          </div>
        </div>
        <form data-rv onSubmit={send} className="glass space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required className={inp} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <input type="email" className={inp} placeholder="Email (optional)" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          </div>
          <div className="flex flex-wrap gap-2">
            {['A game project', 'Technical consulting', 'Team / hiring', 'XR / AI installation', 'Just saying hi'].map((t) => (
              <button type="button" key={t} onClick={() => setF({ ...f, topic: t })} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${f.topic === t ? 'border-mg bg-mg/15 text-mg shadow-[0_0_16px_-4px_#ff2bd6]' : 'border-white/15 text-[#c3d0de] hover:border-white/40'}`}>{t}</button>
            ))}
          </div>
          <textarea required rows={6} className={inp} placeholder="Tell me about it…" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
          <button className="btn-main w-full">✉ Send message</button>
          <p className="text-center text-xs text-mu">Opens your email app with the message ready to send.</p>
        </form>
      </div>
    </section>
  );
}

export default function Home({ target }) {
  useEffect(() => {
    if (!target) { window.scrollTo(0, 0); return; }
    const t = setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }), 60);
    return () => clearTimeout(t);
  }, [target]);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 800); return () => clearTimeout(t); }, []);
  return (
    <>
      <Hero />
      <Stats />
      <Specialties />
      <Featured />
      <Timeline />
      <Skills />
      <Play />
      <Clients />
      <Contact />
    </>
  );
}

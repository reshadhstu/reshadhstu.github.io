import { useEffect, useMemo, useState } from 'react';
import { CATS, PROJECTS } from './projects.js';
import { Counter, gsap, reduced } from './ui.jsx';

const CM = Object.fromEntries(CATS.map((c) => [c[0], c]));
const K2 = { live: '#8b5cff', casual: '#ffd84d', hyper: '#ff2bd6', xr: '#00f0ff', apps: '#00f0ff', interactive: '#ff2bd6', embedded: '#39ff88' };
const thumb = (d, big) => {
  if (d.yt) return `https://i.ytimg.com/vi/${d.yt}/${big ? 'hqdefault' : 'mqdefault'}.jpg`;
  if (d.img) return d.img.includes('googleusercontent') ? `${d.img}=w${big ? 720 : 480}` : `${d.img}/v1/fill/w_${big ? 800 : 480},h_${big ? 400 : 240},al_c,q_80/c.jpg`;
  return '';
};
const count = (c) => PROJECTS.filter((d) => c === 'all' || d.c === c).length;
const PAGE = 12;

function Cover({ d, big, onPlay }) {
  const c = CM[d.c], u = thumb(d, big);
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden" style={{ background: `radial-gradient(circle at 30% 20%, ${c[3]}66, transparent 60%), radial-gradient(circle at 80% 90%, ${K2[d.c] || '#8b5cff'}55, transparent 55%), #0b0a14` }}>
      {u ? <img src={u} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        : <span className={`${big ? 'text-7xl' : 'text-5xl'} transition duration-500 group-hover:-rotate-6 group-hover:scale-110`} style={{ filter: `drop-shadow(0 0 14px ${c[3]})` }}>{d.gl || c[2]}</span>}
      {big && d.yt && <button onClick={onPlay} aria-label="Play video" className="absolute grid h-16 w-16 place-items-center rounded-full border-2 border-white bg-black/60 text-2xl transition hover:scale-110 hover:bg-[var(--k)] hover:text-black" style={{ boxShadow: `0 0 30px ${c[3]}` }}>▶</button>}
      {!big && d.yt && <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold">▶ VIDEO</span>}
    </div>
  );
}

function Modal({ list, idx, setIdx }) {
  const d = list[idx];
  const [play, setPlay] = useState(false);
  useEffect(() => setPlay(false), [idx]);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') setIdx(-1); if (e.key === 'ArrowRight') setIdx((idx + 1) % list.length); if (e.key === 'ArrowLeft') setIdx((idx - 1 + list.length) % list.length); };
    addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [idx, list.length, setIdx]);
  if (!d) return null;
  const c = CM[d.c];
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-3 backdrop-blur-md sm:p-6" onClick={() => setIdx(-1)}>
      <div onClick={(e) => e.stopPropagation()} style={{ '--k': c[3] }} className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[var(--k)]/50 bg-[#07060d] shadow-[0_0_80px_-20px_var(--k)]">
        <button onClick={() => setIdx(-1)} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/70 transition hover:border-mg hover:shadow-[0_0_16px_#ff2bd6]">✕</button>
        <div className="group aspect-video w-full flex-none">
          {play ? <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${d.yt}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen title={d.t} /> : <Cover d={d} big onPlay={() => setPlay(true)} />}
        </div>
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="text-xs font-bold uppercase tracking-[.15em]" style={{ color: c[3], textShadow: `0 0 10px ${c[3]}` }}>{c[2]} {c[1]}</div>
          <h3 className="mt-2 font-display text-2xl font-black">{d.t}</h3>
          <div className="mt-1 text-sm text-mu">for {d.cl}</div>
          <p className="mt-4 leading-relaxed text-[#d6e2ee]">{d.s}</p>
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 rounded-2xl border border-white/10 bg-white/[.03] p-4 text-sm">
            {[['Engine', d.e], ['Platform', d.p], ['Tech', d.tg], ['Client', d.cl]].filter((r) => r[1]).flatMap(([k, v]) => [<dt key={k} className="pt-0.5 text-[11px] uppercase tracking-[.12em] text-mu">{k}</dt>, <dd key={k + 'v'}>{v}</dd>])}
          </dl>
          {d.yt && <a href={`https://www.youtube.com/watch?v=${d.yt}`} target="_blank" rel="noopener" className="mt-5 inline-flex rounded-xl border border-[var(--k)] px-4 py-2.5 text-sm font-bold text-[var(--k)] transition hover:bg-[var(--k)] hover:text-black">▶ Watch on YouTube</a>}
        </div>
        <div className="flex flex-none gap-3 border-t border-white/10 p-4">
          <button className="flex-1 rounded-xl border border-white/15 py-2.5 text-sm font-bold transition hover:border-[var(--k)] hover:text-[var(--k)]" onClick={() => setIdx((idx - 1 + list.length) % list.length)}>← Prev</button>
          <button className="flex-1 rounded-xl border border-white/15 py-2.5 text-sm font-bold transition hover:border-[var(--k)] hover:text-[var(--k)]" onClick={() => setIdx((idx + 1) % list.length)}>Next →</button>
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [idx, setIdx] = useState(-1);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PROJECTS.filter((d) => (cat === 'all' || d.c === cat) && (!s || `${d.t} ${d.cl} ${d.e} ${d.p} ${d.tg} ${d.s}`.toLowerCase().includes(s)));
  }, [cat, q]);
  useEffect(() => setShown(PAGE), [cat, q]);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    if (reduced()) return;
    gsap.fromTo('[data-card]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.035, ease: 'power3.out', overwrite: true });
  }, [cat, q]);
  const games = PROJECTS.filter((d) => /live|casual|hyper/.test(d.c)).length;
  const surprise = () => { setCat('all'); setQ(''); setIdx(Math.floor(Math.random() * PROJECTS.length)); };

  return (
    <div className="wrap pb-16 pt-28 sm:pt-32">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="kicker mb-3">// Game library</div>
          <h1 className="font-display text-4xl font-black leading-tight sm:text-6xl"><span className="grad">Every world I've built</span></h1>
          <p className="mt-4 max-w-xl text-[#c8d6e5] sm:text-lg"><b className="text-white">{PROJECTS.length} projects</b> across mobile games, VR rigs, AR apps, AI booths and real hardware for <b className="text-white">20+ brands</b>. Pick a category, search, or let fate choose.</p>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {[[PROJECTS.length, 'Projects', '#00f0ff'], [games, 'Games', '#ff2bd6'], [count('xr'), 'AR / VR', '#8b5cff'], [count('embedded') + count('interactive'), 'HW & AI', '#39ff88']].map(([n, l, k]) => (
            <div key={l} className="rounded-2xl border px-2 py-3 text-center sm:min-w-[92px] sm:px-4" style={{ borderColor: `${k}66`, background: `${k}0f` }}>
              <div className="font-display text-xl font-black sm:text-2xl" style={{ color: k, textShadow: `0 0 14px ${k}` }}><Counter to={n} /></div>
              <div className="text-[9px] uppercase tracking-[.12em] text-mu sm:text-[10px]">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[230px_1fr]">
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {CATS.map(([id, name, ic, col]) => {
              const k = col === '#ffffff' ? '#00f0ff' : col, on = cat === id;
              return (
                <button key={id} onClick={() => setCat(id)} style={{ '--k': k }}
                  className={`flex flex-none items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition ${on ? 'border-[var(--k)] bg-[var(--k)]/10 text-white shadow-[0_0_22px_-6px_var(--k)]' : 'border-transparent text-[#c3d0de] hover:bg-white/5'}`}>
                  <span>{ic}</span><span className="flex-1 whitespace-nowrap">{name}</span>
                  <span className={`rounded-full px-2 py-0.5 font-display text-[10px] ${on ? 'bg-[var(--k)] text-black' : 'bg-white/5 text-mu'}`}>{count(id)}</span>
                </button>
              );
            })}
            <button onClick={surprise} className="flex-none rounded-xl border border-ye/40 bg-ye/5 px-3 py-2.5 text-sm font-bold text-ye transition hover:bg-ye/15 hover:shadow-[0_0_22px_-4px_#ffd84d] lg:mt-3">🎲 Surprise me</button>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex items-center gap-3">
            <label className="flex flex-1 items-center gap-3 rounded-xl border border-cy/30 bg-cy/[.04] px-4 py-3 transition focus-within:border-cy focus-within:shadow-[0_0_20px_-4px_#00f0ff]">
              <span>🔍</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search games, clients, tech… (Kinect, VR, Robi)" className="w-full bg-transparent text-sm outline-none placeholder:text-[#6f8196]" />
            </label>
            <div className="whitespace-nowrap font-display text-xs text-mu"><b className="text-cy">{list.length}</b> found</div>
          </div>
          {list.length === 0 ? (
            <div className="py-20 text-center text-mu"><b className="mb-2 block font-display text-2xl text-mg">No match. Yet.</b>Try “VR”, “Kinect”, “Unity” or a brand name.</div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {list.slice(0, shown).map((d, i) => {
                const c = CM[d.c];
                return (
                  <button key={d.t} data-card onClick={() => setIdx(i)} style={{ '--k': c[3] }} className="glow-card group text-left">
                    <div className="relative h-28 sm:h-36">
                      <Cover d={d} />
                      <span className="absolute left-2 top-2 hidden rounded-full border border-[var(--k)] bg-black/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--k)] sm:block">{c[1]}</span>
                    </div>
                    <div className="p-3 sm:p-4">
                      <h3 className="truncate text-sm font-bold sm:text-[15px]">{d.t}</h3>
                      <p className="truncate text-xs text-mu">{d.cl}</p>
                      <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
                        {[d.e, d.p].filter(Boolean).map((t) => <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#c3d0de]">{t}</span>)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
          {shown < list.length && (
            <div className="mt-8 text-center">
              <button onClick={() => setShown(shown + PAGE)} className="btn-ghost">Load more · {list.length - shown} left</button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-gradient-to-r from-cy/10 via-vi/10 to-mg/10 p-7 text-center sm:flex-row sm:text-left">
        <div><h3 className="font-display text-xl">Got the next one in mind?</h3><p className="mt-1 text-sm text-[#c8d6e5]">Games, XR activations, AI experiences — let's build it together.</p></div>
        <a href="#/contact" className="btn-main whitespace-nowrap">✉ Start a project</a>
      </div>
      {idx >= 0 && <Modal list={list[idx] ? list : PROJECTS} idx={idx} setIdx={setIdx} />}
    </div>
  );
}

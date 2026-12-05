import { useEffect } from 'react';
import { POSTS } from './posts.js';

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function Block([type, v], i) {
  if (type === 'p') return <p key={i}>{v}</p>;
  if (type === 'h2') return <h2 key={i}>{v}</h2>;
  if (type === 'h3') return <h3 key={i}>{v}</h3>;
  if (type === 'pre') return <pre key={i}><code>{v}</code></pre>;
  if (type === 'ol') return <ol key={i}>{v.map((x) => <li key={x}>{x}</li>)}</ol>;
  if (type === 'ul') return <ul key={i}>{v.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (type === 'cmds') return (
    <div key={i} className="my-4 overflow-hidden rounded-xl border border-white/10">
      {v.map(([c, d]) => (
        <div key={c} className="grid gap-1 border-b border-white/5 px-4 py-2.5 last:border-0 sm:grid-cols-[minmax(0,1.1fr)_1fr] sm:gap-4">
          <code className="!bg-transparent !p-0 break-all">{c}</code><span className="text-sm text-[#c8d6e5]">{d}</span>
        </div>
      ))}
    </div>
  );
  return null;
}

export function BlogList() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="wrap pb-20 pt-28 sm:pt-32">
      <div className="kicker mb-3">// Dev log</div>
      <h1 className="font-display text-4xl font-black sm:text-6xl"><span className="grad">Notes from the build</span></h1>
      <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-gr/30 bg-gr/5 px-4 py-2.5 font-mono text-sm text-[#c9ffe0]"><b className="text-gr">reshad@studio</b>:~$ git log --oneline --lessons<span className="cursor text-gr" /></div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {POSTS.map((p) => (
          <a key={p.slug} href={`#/blog/${p.slug}`} style={{ '--k': '#00f0ff' }} className="glow-card group block">
            <div className="aspect-[16/8] overflow-hidden bg-white"><img src={p.cover} alt="" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" loading="lazy" /></div>
            <div className="p-6">
              <div className="text-xs text-mu">{fmt(p.date)} · {p.read}</div>
              <h2 className="mt-2 font-display text-lg leading-snug sm:text-xl">{p.title}</h2>
              <p className="mt-2 text-sm text-[#c8d6e5]">{p.subtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip" style={{ '--k': '#8b5cff' }}>{t}</span>)}</div>
            </div>
          </a>
        ))}
        <div className="grid place-items-center rounded-2xl border border-dashed border-white/15 p-8 text-center text-mu">
          <div><div className="mb-2 text-3xl">⌛</div>More posts on architecture, optimization and team-building are loading…</div>
        </div>
      </div>
    </div>
  );
}

export function BlogPost({ slug }) {
  const p = POSTS.find((x) => x.slug === slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!p) return <div className="wrap pt-40 text-center"><h1 className="h2 grad">404 · Post not found</h1><a className="btn-ghost mt-8" href="#/blog">← Back to the dev log</a></div>;
  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <a href="#/blog" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-cy hover:text-cy">← All posts</a>
      <div className="mt-8 text-xs text-mu">{fmt(p.date)} · {p.read}</div>
      <h1 className="mt-3 font-display text-3xl font-black leading-tight sm:text-5xl"><span className="grad">{p.title}</span></h1>
      <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip" style={{ '--k': '#8b5cff' }}>{t}</span>)}</div>
      <img src={p.cover} alt="" className="mt-8 w-full rounded-2xl bg-white object-contain" />
      <div className="prose-post mt-6">{p.body.map(Block)}</div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-6">
        <span className="font-semibold">Enjoyed this? Let's talk shop.</span>
        <div className="flex gap-3"><a href="#/blog" className="btn-ghost">← All posts</a><a href="#/contact" className="btn-main">✉ Contact</a></div>
      </div>
    </article>
  );
}

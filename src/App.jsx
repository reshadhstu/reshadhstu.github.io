import { useEffect, useState } from 'react';
import Home from './Home.jsx';
import Works from './Works.jsx';
import { BlogList, BlogPost } from './Blog.jsx';
import { PROFILE } from './site.js';
import { Icon, ScrollTrigger } from './ui.jsx';

// Tiny hash router: #/  #/works  #/blog  #/blog/<slug>  and #/<section> (about, journey, skills, contact) on the home page.
const parse = () => (window.location.hash.replace(/^#\/?/, '') || '').split('/');

const NAV = [['Home', '#/'], ['Work', '#/works'], ['Journey', '#/journey'], ['Skills', '#/skills'], ['Blog', '#/blog'], ['Contact', '#/contact']];

function Nav({ path }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 30);
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  const cur = path[0] || '';
  const active = (h) => { const k = h.replace('#/', ''); return k === cur || (k === 'blog' && cur === 'blog'); };
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition duration-300 ${solid || open ? 'border-b border-vi/20 bg-ink/80 backdrop-blur-xl' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#/" className="font-display text-xl font-black tracking-wider"><span className="grad">RESHAD</span></a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map(([l, h]) => (
            <a key={l} href={h} className={`rounded-lg px-3 py-2 text-sm font-semibold transition hover:text-cy ${active(h) ? 'text-cy [text-shadow:0_0_10px_#00f0ff]' : 'text-[#c8d6e5]'}`}>{l}</a>
          ))}
          <a href={PROFILE.cv} download className="ml-2 rounded-lg border border-ye/50 px-3 py-2 text-sm font-bold text-ye transition hover:bg-ye hover:text-black">CV ⬇</a>
        </nav>
        <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 md:hidden" aria-label="Menu" aria-expanded={open}>
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav className="wrap flex flex-col gap-1 pb-5 md:hidden">
          {NAV.map(([l, h]) => <a key={l} href={h} className={`rounded-xl px-4 py-3 font-semibold ${active(h) ? 'bg-cy/10 text-cy' : 'text-[#dfe8f2]'}`}>{l}</a>)}
          <a href={PROFILE.cv} download className="mt-2 rounded-xl border border-ye/50 px-4 py-3 text-center font-bold text-ye">Download CV ⬇</a>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/5">
      <div className="h-px bg-gradient-to-r from-transparent via-vi to-transparent shadow-[0_0_14px_#8b5cff]" />
      <div className="wrap grid gap-8 py-10 sm:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="font-display text-2xl font-black"><span className="grad">RESHAD</span></div>
          <p className="mt-2 text-sm text-mu">Technical Director · Lead Unity Developer.<br />Building games 100M+ players love.</p>
        </div>
        <div>
          <div className="kicker mb-3 !text-[10px]">Navigate</div>
          <div className="grid grid-cols-2 gap-1 text-sm">{NAV.map(([l, h]) => <a key={l} href={h} className="text-[#c8d6e5] transition hover:text-mg">{l}</a>)}</div>
        </div>
        <div>
          <div className="kicker mb-3 !text-[10px]">Connect</div>
          <div className="flex gap-2">
            {[['linkedin', PROFILE.links.linkedin], ['github', PROFILE.links.github], ['youtube', PROFILE.links.youtube], ['mail', `mailto:${PROFILE.email}`]].map(([n, h]) => (
              <a key={n} href={h} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener" aria-label={n} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-cy hover:text-cy"><Icon name={n} className="h-[18px] w-[18px]" /></a>
            ))}
          </div>
          <p className="mt-3 text-sm text-mu">{PROFILE.email}</p>
        </div>
      </div>
      <div className="wrap flex flex-col items-center justify-between gap-2 border-t border-white/5 py-5 text-xs text-[#56647a] sm:flex-row">
        <span>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</span>
        <span>GAME OVER? Never. · Crafted with <b className="text-ye">Unity energy</b> &amp; neon ⚡</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [path, setPath] = useState(parse);
  useEffect(() => {
    const f = () => setPath(parse());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(t); }, [path]);

  let page;
  if (path[0] === 'works') page = <Works />;
  else if (path[0] === 'blog' && path[1]) page = <BlogPost slug={path[1]} />;
  else if (path[0] === 'blog') page = <BlogList />;
  else page = <Home target={['about', 'journey', 'skills', 'contact'].includes(path[0]) ? path[0] : null} key="home" />;

  return (
    <div className="noise min-h-screen">
      <Nav path={path} />
      <main key={path[0] === 'blog' ? path.join('/') : path[0] === 'works' ? 'works' : 'home'}>{page}</main>
      <Footer />
    </div>
  );
}

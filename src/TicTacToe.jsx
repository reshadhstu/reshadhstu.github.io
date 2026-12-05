import { useState } from 'react';

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winner = (b) => {
  for (const l of LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { w: b[l[0]], line: l };
  return b.every(Boolean) ? { w: 'draw', line: [] } : null;
};
function mm(b, turn) {
  const r = winner(b);
  if (r) return r.w === 'o' ? 10 : r.w === 'x' ? -10 : 0;
  let best = turn === 'o' ? -99 : 99;
  b.forEach((v, i) => {
    if (v) return;
    b[i] = turn;
    const s = mm(b, turn === 'o' ? 'x' : 'o');
    b[i] = '';
    best = turn === 'o' ? Math.max(best, s) : Math.min(best, s);
  });
  return best;
}
// Sharp but beatable: 22% of the time it plays a random move.
function aiMove(b) {
  const free = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  if (Math.random() < 0.22) return free[Math.floor(Math.random() * free.length)];
  let bi = free[0], bs = -99;
  for (const i of free) { b[i] = 'o'; const s = mm(b, 'x'); b[i] = ''; if (s > bs) { bs = s; bi = i; } }
  return bi;
}

export default function TicTacToe() {
  const [b, setB] = useState(Array(9).fill(''));
  const [score, setScore] = useState({ x: 0, d: 0, o: 0 });
  const [busy, setBusy] = useState(false);
  const res = winner(b);
  const msg = !res ? (busy ? 'AI is thinking…' : 'Your move, player one.') : res.w === 'x' ? 'You win! Respect. 🏆' : res.w === 'o' ? 'AI wins. Rematch?' : "It's a draw. Classic.";

  const end = (r) => setScore((s) => ({ ...s, [r.w === 'draw' ? 'd' : r.w]: s[r.w === 'draw' ? 'd' : r.w] + 1 }));
  const play = (i) => {
    if (b[i] || res || busy) return;
    const n = [...b]; n[i] = 'x'; setB(n);
    const r = winner(n);
    if (r) return end(r);
    setBusy(true);
    setTimeout(() => {
      const m = [...n]; m[aiMove([...n])] = 'o'; setB(m); setBusy(false);
      const r2 = winner(m); if (r2) end(r2);
    }, 420);
  };

  return (
    <div className="glass p-5 sm:p-7">
      <div className="mb-5 grid grid-cols-3 gap-2 text-center font-display">
        {[['You', score.x, '#00f0ff'], ['Draw', score.d, '#93a4b8'], ['AI', score.o, '#ff2bd6']].map(([l, v, k]) => (
          <div key={l} className="rounded-xl border border-white/10 bg-black/40 py-2">
            <div className="text-2xl font-black" style={{ color: k, textShadow: `0 0 14px ${k}` }}>{v}</div>
            <div className="text-[10px] tracking-[.2em] text-mu">{l.toUpperCase()}</div>
          </div>
        ))}
      </div>
      <div className="mx-auto grid aspect-square w-full max-w-[300px] grid-cols-3 grid-rows-3 gap-2.5">
        {b.map((v, i) => {
          const hot = res?.line.includes(i);
          return (
            <button key={i} onClick={() => play(i)} aria-label={`Cell ${i + 1}`}
              className={`flex min-h-0 min-w-0 items-center justify-center rounded-2xl border bg-black/50 font-display text-5xl font-black leading-none transition ${hot ? 'border-ye bg-ye/10' : 'border-white/10 hover:border-cy/60'}`}>
              {v === 'x' && <span className="text-cy" style={{ textShadow: '0 0 18px #00f0ff' }}>X</span>}
              {v === 'o' && <span className="text-mg" style={{ textShadow: '0 0 18px #ff2bd6' }}>O</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-5 text-center text-sm font-semibold text-[#c8d6e5]">{msg}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <button className="btn-ghost" onClick={() => { setB(Array(9).fill('')); setBusy(false); }}>↻ New round</button>
        <a className="btn-main" href="https://play.google.com/store/apps/details?id=com.arcsys.tictactoe" target="_blank" rel="noopener">▶ Play the real one</a>
      </div>
    </div>
  );
}

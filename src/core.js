// Shared engine: element helpers, widget kit, chapter routing, quizzes, progress.
const W = {}, redraws = new Set(), NS = 'http://www.w3.org/2000/svg';
function put(e, a, k) { for (const n in a || {}) { const v = a[n]; if (n.startsWith('on')) e.addEventListener(n.slice(2), v); else if (n === 'html') e.innerHTML = v; else if (v != null && v !== false) e.setAttribute(n, v) } e.append(...k.flat(3).filter(x => x != null && x !== false).map(x => x.nodeType ? x : String(x))); return e }
const H = (t, a, ...k) => put(document.createElement(t), a, k);
const G = (t, a, ...k) => put(document.createElementNS(NS, t), a, k);
const T = (s, d = false) => { try { return katex.renderToString(s, { throwOnError: false, displayMode: d }) } catch { return `<code>${s}</code>` } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), fx = (x, d = 2) => (Object.is(x, -0) || Math.abs(x) < .5 * 10 ** -d ? 0 : x).toFixed(d);
const probe = H('span', { hidden: '' }); document.body.append(probe);
const col = n => { probe.style.color = `var(--${n})`; return getComputedStyle(probe).color };
const rgb = n => (col(n).match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function rng(seed) { let s = seed >>> 0; const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }; r.n = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); return r }

function kit(root) {
  const stage = H('div', { class: 'stage' }), ctl = H('div', { class: 'ctl' }), out = H('div', { class: 'out', 'aria-live': 'polite' });
  root.append(stage, ctl, out); let id = 0; const name = root.dataset.w + (root.classList.contains('hw') ? '-hero' : ''), nid = () => `${name}-${++id}`;
  const u = {
    root, stage, ctl, out, say(h) { out.innerHTML = h },
    slider(label, min, max, step, value, fn, fmt = x => x) {
      const b = H('b'), i = H('input', { type: 'range', id: nid(), min, max, step, value }); const o = { get v() { return +i.value }, set v(x) { i.value = x; b.textContent = fmt(+i.value) }, set max(m) { i.max = m; b.textContent = fmt(+i.value) }, el: i };
      b.textContent = fmt(+value); i.addEventListener('input', () => { b.textContent = fmt(+i.value); fn && fn(+i.value) }); ctl.append(H('label', {}, H('span', {}, label + ' ', b), i)); return o
    },
    btn(label, fn, cls) { const b = H('button', { type: 'button', class: cls, onclick: () => fn(b) }, label); ctl.append(b); return b },
    select(label, opts, fn) { const s = H('select', { id: nid(), onchange: () => fn(s.value) }, opts.map(([v, t]) => H('option', { value: v }, t))); ctl.append(H('label', {}, label, s)); return s },
    text(label, value, fn, type = 'text') { const i = H('input', { type, id: nid(), value, autocomplete: 'off', spellcheck: 'false', oninput: () => fn(i.value) }); ctl.append(H('label', { class: type === 'text' ? 't' : '' }, label, i)); return i },
    svg(w, h) { const s = G('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', class: w >= 640 ? 'wide' : '' }); if (root.querySelector('figcaption h3')) s.setAttribute('aria-label', root.querySelector('figcaption h3').textContent); stage.append(s); return s },
    canvas(w, h, draw) {
      const c = H('canvas'); c.style.aspectRatio = w + '/' + h; stage.append(c); const g = c.getContext('2d'); const o = { c, g, w, h };
      o.draw = () => { const cw = c.clientWidth || w, d = Math.min(devicePixelRatio || 1, 2), W2 = Math.round(cw * d); if (c.width !== W2) { c.width = W2; c.height = Math.round(W2 * h / w) } g.setTransform(c.width / w, 0, 0, c.width / w, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h) };
      const ro = new ResizeObserver(() => o.draw()); ro.observe(c); redraws.add(o.draw); return o
    },
    loop(fn) { let on = false, vis = false, raf = 0, last = 0; const tick = t => { raf = 0; if (!on || !vis) return; fn(Math.min(50, t - (last || t)), t); last = t; raf = requestAnimationFrame(tick) }; const kick = () => { if (on && vis && !raf) { last = 0; raf = requestAnimationFrame(tick) } }; new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; kick() }).observe(root); return { get on() { return on }, start() { on = true; kick() }, stop() { on = false } } },
    steps(list, draw, ms = 1000, end = true) { // opens on the finished state; Play restarts from step 1
      let L = list, i = 0, t = 0; const cnt = H('span'), bp = H('button', { type: 'button', class: 'p', onclick: () => t ? stop() : play() }, 'Play'), bb = H('button', { type: 'button', onclick: () => { stop(); go(i - 1) } }, 'Back'), bn = H('button', { type: 'button', onclick: () => { stop(); go(i + 1) } }, 'Next'), br = H('button', { type: 'button', onclick: () => { stop(); go(0) } }, 'Reset');
      const stop = () => { clearInterval(t); t = 0; bp.textContent = 'Play' }, go = k => { i = clamp(k, 0, L.length - 1); draw(L[i], i, L); cnt.textContent = `Step ${i + 1} of ${L.length}`; bb.disabled = !i; bn.disabled = i === L.length - 1 };
      const play = () => { if (i === L.length - 1) go(0); bp.textContent = 'Pause'; t = setInterval(() => { if (!root.offsetParent) return stop(); if (i >= L.length - 1) return stop(); go(i + 1) }, o.ms) };
      const o = { ms, load(l) { stop(); L = l; go(end ? L.length - 1 : 0) }, go, stop, get i() { return i } }; ctl.append(H('div', { class: 'steps' }, bp, bb, bn, br, cnt)); go(end ? L.length - 1 : 0); return o
    },
    // Cartesian plane on an svg
    plane(w, h, [x0, x1], [y0, y1], opt = {}) {
      const s = u.svg(w, h); s.classList.remove('wide'); const X = x => (x - x0) / (x1 - x0) * w, Y = y => h - (y - y0) / (y1 - y0) * h, bg = G('g'), fg = G('g'); s.append(bg, fg);
      if (opt.grid !== false) { const st = opt.step || 1; for (let x = Math.ceil(x0 / st) * st; x <= x1 + 1e-9; x += st) bg.append(G('line', { x1: X(x), x2: X(x), y1: 0, y2: h, stroke: 'var(--line)' })); for (let y = Math.ceil(y0 / st) * st; y <= y1 + 1e-9; y += st) bg.append(G('line', { y1: Y(y), y2: Y(y), x1: 0, x2: w, stroke: 'var(--line)' })) }
      if (opt.axes !== false) bg.append(G('line', { x1: X(0), x2: X(0), y1: 0, y2: h, stroke: 'var(--soft)' }), G('line', { y1: Y(0), y2: Y(0), x1: 0, x2: w, stroke: 'var(--soft)' }));
      const p = { s, X, Y, bg, fg, clear() { fg.replaceChildren() }, add(...e) { fg.append(...e); return e[0] }, path(pts, a) { return p.add(G('path', { fill: 'none', 'stroke-width': 2.5, d: pts.map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(2) + ' ' + Y(q[1]).toFixed(2)).join(''), ...a })) }, fn(f, a, n = 160) { const q = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x); if (isFinite(y)) q.push([x, clamp(y, y0 - 9 * (y1 - y0), y1 + 9 * (y1 - y0))]) } return p.path(q, a) }, dot(x, y, a) { return p.add(G('circle', { cx: X(x), cy: Y(y), r: 5, ...a })) }, text(x, y, t, a) { return p.add(G('text', { x: X(x), y: Y(y), 'font-size': 15, ...a }, t)) }, arrow(a, b, c, wd = 3) { return p.add(arrow(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), c, wd)) }, inv(e) { const r = s.getBoundingClientRect(); return [x0 + (e.clientX - r.left) / r.width * (x1 - x0), y1 - (e.clientY - r.top) / r.height * (y1 - y0)] } }; return p
    }
  }; return u
}
function arrow(x1, y1, x2, y2, c = 'var(--ink)', w = 3) { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return G('g'); const ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(5 + w * 2, L), bx = x2 - ux * k, by = y2 - uy * k, q = k * .45; return G('g', {}, G('line', { x1, y1, x2: bx, y2: by, stroke: c, 'stroke-width': w }), G('path', { d: `M${x2} ${y2}L${bx - uy * q} ${by + ux * q}L${bx + uy * q} ${by - ux * q}Z`, fill: c })) }
function dragOn(el, fn, end) { el.classList.add('drag'); let on = false; el.addEventListener('pointerdown', e => { on = true; el.setPointerCapture(e.pointerId); fn(e, true); e.preventDefault() }); el.addEventListener('pointermove', e => on && fn(e, false)); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { if (on) { on = false; end && end() } }) }
const tbl = (head, rows, on = -1) => `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr class="${i === on ? 'on' : ''}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

function boot(site) {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], key = 'notes-' + site, start = document.getElementById('start'), shell = document.querySelector('.shell'), arts = $$('article.ch');
  let done = {}; try { done = JSON.parse(localStorage.getItem(key)) || {} } catch { }
  const paint = () => { const n = arts.filter(a => done[a.id]).length; document.getElementById('prog').textContent = n ? `${n} of ${arts.length} chapters understood` : `${arts.length} chapters`; $$('a[data-c]').forEach(a => a.classList.toggle('is-done', !!done[a.dataset.c])); $$('.done').forEach(b => { const y = !!done[b.dataset.c]; b.classList.toggle('y', y); b.textContent = y ? 'Understood. Click to undo' : 'Mark chapter as understood' }) };
  const wake = r => { if (r.dataset.ready) return; r.dataset.ready = 1; for (const e of $$('.m,.M', r)) try { katex.render(e.textContent, e, { displayMode: e.className === 'M', throwOnError: false }) } catch { } for (const f of $$('figure.w', r)) if (!f.dataset.on) { f.dataset.on = 1; try { W[f.dataset.w](kit(f)) } catch (e) { console.error('widget ' + f.dataset.w, e) } } };
  const hide = a => { a.hidden = true; if ('onbeforematch' in a) a.setAttribute('hidden', 'until-found') };
  const show = first => {
    const h = decodeURIComponent(location.hash.slice(1)), t = h && document.getElementById(h), ch = t && t.closest('article.ch');
    start.hidden = !!ch; shell.hidden = !ch; if (!ch) { wake(start); if (!first) scrollTo(0, 0); return }
    for (const a of arts) a === ch ? a.removeAttribute('hidden') : hide(a); wake(ch); $$('.side a').forEach(a => { const on = a.dataset.c === ch.id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on && a.closest('.side').scrollWidth > a.closest('.side').clientWidth) a.closest('.side').scrollLeft = a.parentNode.offsetLeft - 60 });
    t === ch ? scrollTo(0, 0) : t.scrollIntoView()
  };
  for (const a of arts) { hide(a); a.addEventListener('beforematch', () => { location.hash = a.id }) }
  addEventListener('hashchange', () => show()); show(true); paint();
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('done')) { done[b.dataset.c] = !done[b.dataset.c]; try { localStorage.setItem(key, JSON.stringify(done)) } catch { } paint() }
    else if (b.classList.contains('copy')) navigator.clipboard.writeText(b.nextElementSibling.textContent).then(() => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1500) }, () => b.textContent = 'Select and copy');
    else if (b.closest('.quiz')) { const y = b.dataset.ok === '1'; b.className = y ? 'y' : 'x'; b.nextElementSibling.hidden = !b.nextElementSibling.textContent }
  });
  const re = () => redraws.forEach(f => f()); new MutationObserver(re).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', re)
}

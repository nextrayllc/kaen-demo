(() => {
  // ---- open / closed from the regular hours (JST). ?t=HH:MM&dow=0-6 for checks ----
  const q = new URLSearchParams(location.search);
  const now = new Date(Date.now() + (540 + new Date().getTimezoneOffset()) * 60000);
  let dow = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  if (q.get('t')) { const [h, mi] = q.get('t').split(':').map(Number); m = h * 60 + mi; }
  if (q.get('dow')) dow = +q.get('dow');
  const L = [690, 840], D = [1020, 1170], fmt = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
  let open = false, msg, fuda = '準備中', sub = '';
  if (dow === 3) { msg = '本日は定休日（水曜）'; fuda = '本日定休'; sub = '水曜日はお休みです'; }
  else if (m < L[0]) { msg = `準備中・${fmt(L[0])}から`; sub = `のれんは${fmt(L[0])}に出ます`; }
  else if (m < L[1]) { open = true; msg = `営業中・ランチは${fmt(L[1])}まで（あと${L[1] - m}分）`; }
  else if (m < D[0]) { msg = `準備中・夜は${fmt(D[0])}から`; sub = `のれんは${fmt(D[0])}に出ます`; }
  else if (m < D[1]) { open = true; msg = `営業中・ラストオーダー${fmt(D[1])}（あと${D[1] - m}分）`; }
  else { const tw = (dow + 1) % 7 === 3; msg = tw ? '本日の営業は終了・明日は定休日' : '本日の営業は終了・明日は11:30から'; fuda = '本日終了'; sub = tw ? '明日（水曜）は定休日です' : '明日は11:30からです'; }
  const root = document.documentElement;
  root.classList.add(open ? 'open' : 'closed');
  const set = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
  set('nowT', msg); set('fudaT', fuda); set('fudaS', sub);
  const ds = document.querySelector('#dockT span'); if (ds) ds.textContent = open ? '営業中' : (dow === 3 ? '本日定休' : '準備中');

  // ---- lunch builder ----
  const b = document.getElementById('builder');
  if (b) {
    const name = document.getElementById('tName'), price = document.getElementById('tPrice'), oo = document.getElementById('oomori');
    const sel = g => b.querySelector(`[data-group="${g}"] [aria-pressed="true"]`);
    const update = () => {
      const mm = sel('men'), d = sel('don');
      price.textContent = (+mm.dataset.p + (oo.checked ? 150 : 0)).toLocaleString('ja-JP');
      name.innerHTML = `<span class="ph">${mm.dataset.v}${oo.checked ? '（大盛）' : ''}</span>＋<span class="ph">${d.dataset.v}</span>`;
      price.classList.remove('pop'); void price.offsetWidth; price.classList.add('pop');
    };
    b.querySelectorAll('.pick').forEach(g => g.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'));
      update();
    }));
    oo.addEventListener('change', update);
  }

  // ---- bowl rim turns a little with the scroll ----
  const ring = document.getElementById('ring');
  if (ring && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let t = 0; addEventListener('scroll', () => { if (t) return; t = requestAnimationFrame(() => { ring.style.transform = `rotate(${scrollY * 0.06}deg)`; t = 0; }); }, { passive: true });
  }
})();

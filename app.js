(() => {
  document.documentElement.classList.add('js');

  // reveal on scroll
  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  // lunch builder
  const b = document.getElementById('builder');
  if (b) {
    const name = document.getElementById('tName'), price = document.getElementById('tPrice'), oo = document.getElementById('oomori');
    const sel = g => b.querySelector(`[data-group="${g}"] [aria-pressed="true"]`);
    const update = () => {
      const m = sel('men'), d = sel('don');
      const p = +m.dataset.p + (oo.checked ? 150 : 0);
      name.innerHTML = `<span class="ph">${m.dataset.v}</span> ＋ <span class="ph">${d.dataset.v}${oo.checked ? '（大盛）' : ''}</span>`;
      price.textContent = p.toLocaleString('ja-JP');
      price.classList.remove('pop'); void price.offsetWidth; price.classList.add('pop');
    };
    b.querySelectorAll('.chips').forEach(g => g.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'));
      update();
    }));
    oo.addEventListener('change', update);
  }

  // menu tabs
  const tabs = document.querySelectorAll('.tabs [role="tab"]');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      document.getElementById(x.dataset.t).hidden = !on;
    });
  }));
})();

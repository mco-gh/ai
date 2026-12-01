// Build an App with AI — course site behaviour: theme switch, copy buttons, saved checklists.
// Everything is stored in this browser only (localStorage), under keys starting "ai:".

const store = {
  get(k, d) { try { const v = localStorage.getItem('ai:' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('ai:' + k, JSON.stringify(v)); } catch {} },
};

// Theme: Light (default) → Dark → System. The <head> script applies it before first paint.
const themes = ['light', 'dark', 'system'];
const themeLabel = { light: '☀️ Light', dark: '🌙 Dark', system: '💻 System' };
const themeBtn = document.querySelector('.theme-btn');
function showTheme(t) {
  document.documentElement.dataset.theme = t;
  if (themeBtn) { themeBtn.textContent = themeLabel[t]; themeBtn.title = 'Appearance: ' + t + ' (click to change)'; }
}
showTheme(store.get('scheme', 'light'));
themeBtn?.addEventListener('click', () => {
  const next = themes[(themes.indexOf(document.documentElement.dataset.theme) + 1) % themes.length];
  store.set('scheme', next);
  showTheme(next);
});

// Mark the current page in the nav.
const here = location.pathname.replace(/index\.html$/, '');
document.querySelectorAll('.nav a').forEach(a => {
  const p = new URL(a.href).pathname;
  if (p === here) a.setAttribute('aria-current', 'page');
});

// Copy buttons on every .prompt block.
document.querySelectorAll('.prompt').forEach(box => {
  const pre = box.querySelector('pre');
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'copy'; btn.textContent = 'Copy';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText.trim());
      btn.textContent = 'Copied ✓';
    } catch {
      const r = document.createRange(); r.selectNodeContents(pre);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = 'Press Ctrl/⌘+C';
    }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });
  box.appendChild(btn);
});

// Checklists: each <ul class="check" data-id="..."> remembers its ticks.
document.querySelectorAll('ul.check[data-id]').forEach(list => {
  const id = 'check:' + list.dataset.id;
  const saved = store.get(id, {});
  const boxes = [...list.querySelectorAll('input[type=checkbox]')];
  const out = document.querySelector(`.progress[data-for="${list.dataset.id}"]`);
  const update = () => { if (out) out.textContent = `${boxes.filter(b => b.checked).length} of ${boxes.length} done`; };
  boxes.forEach((b, i) => {
    const key = b.value || String(i);
    b.checked = !!saved[key];
    b.addEventListener('change', () => { saved[key] = b.checked; store.set(id, saved); update(); });
  });
  update();
});

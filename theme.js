// Local-only theme preference; runs before the stylesheet to prevent a flash.
(() => {
  const root = document.documentElement;
  const key = 'portfolio-theme';
  let current = 'dark';
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'dark' || saved === 'light') current = saved;
  } catch { /* Theme remains usable without browser storage. */ }
  root.dataset.theme = current;

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    if (!button) return;
    function apply(name) {
      current = name;
      root.dataset.theme = name;
      button.setAttribute('aria-pressed', String(name === 'dark'));
      button.title = name === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label',button.title);
    }
    apply(current);
    button.addEventListener('click', () => {
      apply(current === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, current); } catch {}
      // Re-start the pull/swing each time, including on rapid repeat taps.
      button.classList.remove('pulled');
      void button.offsetWidth;
      button.classList.add('pulled');
    });
    button.addEventListener('animationend', () => button.classList.remove('pulled'));
  }, { once: true });
})();



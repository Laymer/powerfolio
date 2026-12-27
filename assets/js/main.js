// Theme: follow the system unless the visitor has chosen one.
// Loaded in the head so the page never flashes the wrong colours.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  try { choice = localStorage.getItem('ik-theme'); } catch { /* Storage is optional. */ }

  const isDark = () => (choice ? choice === 'dark' : system.matches);
  const apply = () => {
    root.dataset.theme = isDark() ? 'dark' : 'light';
    document.getElementById('theme')?.setAttribute('aria-pressed', String(isDark()));
  };

  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    button.hidden = false;
    apply();
    button.addEventListener('click', () => {
      choice = isDark() ? 'light' : 'dark';
      try { localStorage.setItem('ik-theme', choice); } catch { /* Storage is optional. */ }
      apply();
    });
  });
})();

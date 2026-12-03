// The desktop workbench supplies its theme when it opens its dedicated WebView.
(() => {
  const key = 'genesis.workbenchTheme';
  const valid = value => value === 'light' || value === 'dark';
  let theme = new URLSearchParams(location.search).get('genesisTheme');
  if (!valid(theme)) {
    try { theme = sessionStorage.getItem(key); } catch { return; }
  }
  if (!valid(theme)) return;

  const root = document.documentElement;
  function apply(value) {
    theme = value;
    root.dataset.genesisTheme = value;
    root.classList.toggle('dark', value === 'dark');
    try { sessionStorage.setItem(key, value); } catch { /* Session storage is optional. */ }
  }
  apply(theme);
  // The upstream SPA restores its own preference during login and route changes.
  new MutationObserver(() => {
    if (root.classList.contains('dark') !== (theme === 'dark')) apply(theme);
  }).observe(root, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('genesis-theme', event => {
    if (valid(event.detail)) apply(event.detail);
  });
})();

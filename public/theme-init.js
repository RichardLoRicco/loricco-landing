// Runs before first paint (see layout.tsx).
// 1. Marks <html> with .js so scroll-reveal styles only hide content when the
//    script that reveals it is actually running.
// 2. Defaults to paper (light) mode unless the visitor explicitly switched themes.
(function() {
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'dark' || stored === 'light' ? stored : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();

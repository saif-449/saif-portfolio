// Runs before first paint (external file so CSP script-src 'self' allows it).
// Default is dark — Saif's site identity. Only a saved 'light' choice switches.
(function () {
  try {
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();

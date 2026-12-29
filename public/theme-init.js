// Runs before first paint (external file so CSP script-src 'self' allows it).
// Default is light — Saif's choice. Only a saved 'dark' choice switches.
(function () {
  try {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();

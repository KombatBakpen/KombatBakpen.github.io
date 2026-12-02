// Light/dark toggle. Follows the system setting until the visitor picks one; the choice is remembered when storage works.
(function () {
  var root = document.documentElement, key = 'theme';
  try { var saved = localStorage.getItem(key); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function label(btn) { btn.textContent = current() === 'dark' ? '☀' : '☾'; btn.setAttribute('aria-label', 'Switch to ' + (current() === 'dark' ? 'light' : 'dark') + ' theme'); }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme'); if (!btn) return; label(btn);
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', next);
      try { localStorage.setItem(key, next); } catch (e) {} label(btn);
    });
  });
})();

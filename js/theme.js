/* CodeRealities — theme toggle (light / dark) */
(function () {
  var KEY = 'cr-theme';

  function get() {
    return localStorage.getItem(KEY) ||
      ((window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
  }

  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(KEY, theme);
    var icon = document.getElementById('cr-ti');
    if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
  }

  // Inject button styles once
  function injectStyles() {
    if (document.getElementById('cr-theme-css')) return;
    var s = document.createElement('style');
    s.id = 'cr-theme-css';
    s.textContent = [
      '#cr-theme-btn{',
        'position:fixed;bottom:26px;left:22px;',
        'width:38px;height:38px;border-radius:50%;',
        'border:1px solid var(--border,rgba(255,255,255,0.1));',
        'background:var(--surface,#0c0c18);',
        'color:var(--text-muted,#94a3b8);',
        'font-size:15px;line-height:1;cursor:pointer;',
        'z-index:9998;',
        'display:flex;align-items:center;justify-content:center;',
        'box-shadow:0 2px 10px rgba(0,0,0,0.25);',
        'transition:transform 0.2s,box-shadow 0.2s;',
      '}',
      '#cr-theme-btn:hover{',
        'transform:translateY(-2px) scale(1.08);',
        'box-shadow:0 4px 18px rgba(0,0,0,0.3);',
      '}',
    ].join('');
    document.head.appendChild(s);
  }

  function createButton() {
    if (document.getElementById('cr-theme-btn')) return;
    injectStyles();
    var btn = document.createElement('button');
    btn.id = 'cr-theme-btn';
    btn.setAttribute('aria-label', 'Toggle light/dark theme');
    btn.innerHTML = '<span id="cr-ti">' + (get() === 'dark' ? '☀' : '☾') + '</span>';
    btn.onclick = function () {
      apply(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    };
    document.body.appendChild(btn);
  }

  // Apply theme immediately (called from inline anti-FOUC script first,
  // but also here in case this script runs before the inline one)
  apply(get());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createButton);
  } else {
    createButton();
  }
})();
